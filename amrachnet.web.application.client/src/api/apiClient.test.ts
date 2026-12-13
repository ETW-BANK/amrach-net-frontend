import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import axios from "axios";
import MockAdapter from "axios-mock-adapter";
import { apiClient, tokenStore } from "./apiClient";

/**
 * Tests for the refresh-token interceptor in apiClient.ts.
 *
 * These cover the four manual scenarios we verified in the browser:
 *  - Case 1: normal 200, no refresh (implicitly covered — no 401)
 *  - Case 2: single 401 → refresh → retry → 200
 *  - Case 3: refresh fails → tokens cleared, auth:logout dispatched, no retry
 *  - Case 4: concurrent 401s → exactly ONE refresh, all retries succeed
 */

const TOKEN_KEY = "amrach.token";
const REFRESH_KEY = "amrach.refresh";

describe("apiClient refresh interceptor", () => {
  let clientMock: MockAdapter;
  let rawMock: MockAdapter;
  let authLogoutHandler: ReturnType<typeof vi.fn>;
  let authVerifyHandler: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    // Mock the apiClient instance (for /me etc.)
    clientMock = new MockAdapter(apiClient);
    // Mock the raw axios instance (for the POST /refresh-token call
    // inside the interceptor, which uses `axios.post`, not `apiClient`)
    rawMock = new MockAdapter(axios);

    // Capture dispatched events
    authLogoutHandler = vi.fn();
    authVerifyHandler = vi.fn();
    window.addEventListener("auth:logout", authLogoutHandler);
    window.addEventListener("auth:verify", authVerifyHandler);
  });

  afterEach(() => {
    clientMock.restore();
    rawMock.restore();
    window.removeEventListener("auth:logout", authLogoutHandler);
    window.removeEventListener("auth:verify", authVerifyHandler);
  });

  // ---------------------------------------------------------------------
  // Case 2 — single 401, refresh succeeds
  // ---------------------------------------------------------------------
  it("refreshes on 401 and retries with the new token", async () => {
    // Seed corrupt access + valid refresh
    localStorage.setItem(TOKEN_KEY, "corrupt-access");
    localStorage.setItem(REFRESH_KEY, "valid-refresh");

    // First /me → 401, second /me (after refresh) → 200
    let meCallCount = 0;
    clientMock.onGet("/api/Auth/me").reply(() => {
      meCallCount++;
      if (meCallCount === 1) return [401, { message: "expired" }];
      return [200, { id: 1, email: "admin@amrach.net" }];
    });

    // Refresh endpoint returns new tokens
    rawMock.onPost(/\/api\/Auth\/refresh-token$/).reply(200, {
      token: "new-access",
      refreshToken: "new-refresh",
      expiresIn: 7200,
    });

    const res = await apiClient.get("/api/Auth/me");

    // Original call retried and succeeded
    expect(res.status).toBe(200);
    expect(res.data.email).toBe("admin@amrach.net");

    // Endpoint was called twice (original 401 + retry)
    expect(meCallCount).toBe(2);

    // Refresh endpoint called exactly once
    expect(rawMock.history.post.length).toBe(1);

    // Both tokens rotated in storage
    expect(tokenStore.get()).toBe("new-access");
    expect(tokenStore.getRefresh()).toBe("new-refresh");

    // No hard-logout
    expect(authLogoutHandler).not.toHaveBeenCalled();
  });

  // ---------------------------------------------------------------------
  // Case 3 — refresh fails, hard logout
  // ---------------------------------------------------------------------
  it("clears tokens and dispatches auth:logout when refresh fails", async () => {
    localStorage.setItem(TOKEN_KEY, "corrupt-access");
    localStorage.setItem(REFRESH_KEY, "corrupt-refresh");

    clientMock.onGet("/api/Auth/me").reply(401, { message: "expired" });

    // Refresh endpoint also returns 401
    rawMock.onPost(/\/api\/Auth\/refresh-token$/).reply(401, {
      message: "invalid refresh",
    });

    await expect(apiClient.get("/api/Auth/me")).rejects.toMatchObject({
      response: { status: 401 },
    });

    // Tokens cleared
    expect(tokenStore.get()).toBeNull();
    expect(tokenStore.getRefresh()).toBeNull();

    // Hard-logout event fired
    expect(authLogoutHandler).toHaveBeenCalledTimes(1);

    // No retry — /me called once, not twice
    expect(clientMock.history.get.length).toBe(1);

    // Refresh called exactly once
    expect(rawMock.history.post.length).toBe(1);
  });

  // ---------------------------------------------------------------------
  // Case 4 — concurrent 401s, queue deduplication
  // ---------------------------------------------------------------------
  it("queues concurrent 401s so only ONE refresh fires", async () => {
    localStorage.setItem(TOKEN_KEY, "corrupt-access");
    localStorage.setItem(REFRESH_KEY, "valid-refresh");

    // Every endpoint returns 401 until refreshed, then 200
    let refreshed = false;
    clientMock.onGet(/\/api\/(Auth\/me|Users|Products)/).reply(() => {
      if (!refreshed) return [401, { message: "expired" }];
      return [200, { ok: true }];
    });

    // Slow refresh — gives all 5 requests time to enter the queue
    rawMock.onPost(/\/api\/Auth\/refresh-token$/).reply(async () => {
      // Simulate network latency
      await new Promise((r) => setTimeout(r, 50));
      refreshed = true;
      return [200, { token: "new-access", refreshToken: "new-refresh" }];
    });

    // Fire 5 concurrent authenticated requests
    const results = await Promise.all([
      apiClient.get("/api/Auth/me"),
      apiClient.get("/api/Users"),
      apiClient.get("/api/Products"),
      apiClient.get("/api/Auth/me"),
      apiClient.get("/api/Users"),
    ]);

    // All succeeded after retry
    results.forEach((r) => expect(r.status).toBe(200));

    // Refresh called exactly ONCE despite 5 concurrent 401s
    expect(rawMock.history.post.length).toBe(1);

    // Tokens rotated
    expect(tokenStore.get()).toBe("new-access");
    expect(tokenStore.getRefresh()).toBe("new-refresh");

    // No hard-logout
    expect(authLogoutHandler).not.toHaveBeenCalled();
  });

  // ---------------------------------------------------------------------
  // Edge case — no refresh token stored, no refresh attempt
  // ---------------------------------------------------------------------
  it("hard-logs out when no refresh token is stored", async () => {
  localStorage.setItem(TOKEN_KEY, "corrupt-access");
  // NO refresh token stored

  clientMock.onGet("/api/Auth/me").reply(401, { message: "expired" });

  await expect(apiClient.get("/api/Auth/me")).rejects.toMatchObject({
    response: { status: 401 },
  });

  // No refresh attempt — nothing to refresh with
  expect(rawMock.history.post.length).toBe(0);

  // No retry — original request failed once
  expect(clientMock.history.get.length).toBe(1);

  // Tokens cleared (access token removed even though no refresh existed)
  expect(tokenStore.get()).toBeNull();

  // Hard-logout dispatched — this is the correct behavior when there's no
  // refresh token available. There's no "verify" fallback because the
  // session cannot be recovered without a refresh token.
  expect(authLogoutHandler).toHaveBeenCalledTimes(1);

  // auth:verify should NOT fire in this path
  expect(authVerifyHandler).not.toHaveBeenCalled();
});
  // ---------------------------------------------------------------------
  // Edge case — auth endpoints do not trigger refresh
  // ---------------------------------------------------------------------
  it("does not refresh when the 401 comes from an auth endpoint", async () => {
    localStorage.setItem(TOKEN_KEY, "corrupt-access");
    localStorage.setItem(REFRESH_KEY, "valid-refresh");

    clientMock.onPost("/api/Auth/login").reply(401, { message: "invalid" });

    await expect(
      apiClient.post("/api/Auth/login", { email: "x", password: "y" })
    ).rejects.toMatchObject({ response: { status: 401 } });

    // Login failure does not trigger a refresh
    expect(rawMock.history.post.length).toBe(0);
  });
});
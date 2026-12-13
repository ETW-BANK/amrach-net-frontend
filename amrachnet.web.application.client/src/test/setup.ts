import "@testing-library/jest-dom/vitest";
import { afterEach, beforeEach } from "vitest";

// Reset storage between tests so one test's state doesn't leak into the next.
beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

afterEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});
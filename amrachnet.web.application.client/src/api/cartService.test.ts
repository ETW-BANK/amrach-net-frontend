import { describe, it, expect, beforeEach, afterEach } from "vitest";
import MockAdapter from "axios-mock-adapter";
import { apiClient } from "./apiClient";
import { cartService } from "./cartService";

describe("cartService", () => {
  let mock: MockAdapter;

  beforeEach(() => {
    mock = new MockAdapter(apiClient);
  });

  afterEach(() => {
    mock.restore();
  });

  const emptyCart = {
    id: 1,
    userId: 42,
    createdAt: "2026-12-16T00:00:00Z",
    updatedAt: "2026-12-16T00:00:00Z",
    items: [],
    totalItems: 0,
    subtotal: 0,
    discountAmount: null,
    shippingCost: null,
    taxAmount: null,
    total: 0,
    isExpired: false,
  };

  it("getByUser hits GET /api/Cart/user/{userId} and returns CartDto", async () => {
    mock.onGet("/api/Cart/user/42").reply(200, emptyCart);

    const cart = await cartService.getByUser(42);

    expect(mock.history.get.length).toBe(1);
    expect(mock.history.get[0].url).toBe("/api/Cart/user/42");
    expect(cart.id).toBe(1);
    expect(cart.userId).toBe(42);
    expect(cart.totalItems).toBe(0);
  });

  it("getSummary hits GET /api/Cart/user/{userId}/summary and returns CartSummaryDto", async () => {
    mock.onGet("/api/Cart/user/42/summary").reply(200, {
      cartId: 1,
      itemCount: 3,
      subtotal: 250.5,
      hasItems: true,
    });

    const summary = await cartService.getSummary(42);

    expect(mock.history.get.length).toBe(1);
    expect(mock.history.get[0].url).toBe("/api/Cart/user/42/summary");
    expect(summary.itemCount).toBe(3);
    expect(summary.hasItems).toBe(true);
    expect(summary.subtotal).toBe(250.5);
  });

  it("add POSTs to /api/Cart/add with payload and returns updated CartDto", async () => {
    const payload = { userId: 42, productVariantId: 7, quantity: 2 };
    const updatedCart = {
      ...emptyCart,
      items: [
        {
          id: 1,
          cartId: 1,
          productVariantId: 7,
          productName: "Widget",
          variantName: "Standard",
          productImageUrl: "https://example.com/img.jpg",
          quantity: 2,
          unitPrice: 100,
          totalPrice: 200,
          maxAvailableQuantity: 50,
          isInStock: true,
        },
      ],
      totalItems: 2,
      subtotal: 200,
      total: 200,
    };

    mock.onPost("/api/Cart/add").reply((config) => {
      const body = JSON.parse(config.data);
      expect(body).toEqual(payload);
      return [200, updatedCart];
    });

    const cart = await cartService.add(payload);

    expect(mock.history.post.length).toBe(1);
    expect(mock.history.post[0].url).toBe("/api/Cart/add");
    expect(cart.totalItems).toBe(2);
    expect(cart.items?.[0]?.productVariantId).toBe(7);
    expect(cart.items?.[0]?.quantity).toBe(2);
  });

  it("updateItem PUTs to /api/Cart/item with payload and returns updated CartDto", async () => {
    const payload = { cartItemId: 1, quantity: 5 };
    const updatedCart = { ...emptyCart, totalItems: 5, subtotal: 500, total: 500 };

    mock.onPut("/api/Cart/item").reply((config) => {
      const body = JSON.parse(config.data);
      expect(body).toEqual(payload);
      return [200, updatedCart];
    });

    const cart = await cartService.updateItem(payload);

    expect(mock.history.put.length).toBe(1);
    expect(mock.history.put[0].url).toBe("/api/Cart/item");
    expect(cart.totalItems).toBe(5);
  });

  it("removeItem DELETEs /api/Cart/item/{cartItemId} and returns updated CartDto", async () => {
    mock.onDelete("/api/Cart/item/1").reply(200, emptyCart);

    const cart = await cartService.removeItem(1);

    expect(mock.history.delete.length).toBe(1);
    expect(mock.history.delete[0].url).toBe("/api/Cart/item/1");
    expect(cart.totalItems).toBe(0);
    expect(cart.items).toEqual([]);
  });

  it("add surfaces 400 as a rejected promise (for out-of-stock, invalid variant, etc.)", async () => {
    mock.onPost("/api/Cart/add").reply(400, {
      title: "Bad Request",
      detail: "Variant is out of stock",
      status: 400,
    });

    await expect(
      cartService.add({ userId: 42, productVariantId: 999, quantity: 1000 })
    ).rejects.toMatchObject({
      response: { status: 400 },
    });
  });

  it("removeItem surfaces 404 as a rejected promise (item already deleted)", async () => {
    mock.onDelete("/api/Cart/item/999").reply(404, {
      title: "Not Found",
      detail: "Cart item not found",
    });

    await expect(cartService.removeItem(999)).rejects.toMatchObject({
      response: { status: 404 },
    });
  });
});
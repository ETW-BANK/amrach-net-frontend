import { describe, it, expect, beforeEach, afterEach } from "vitest";
import MockAdapter from "axios-mock-adapter";
import { apiClient } from "./apiClient";
import { productService } from "./productService";

describe("productService — buyer-facing methods", () => {
  let mock: MockAdapter;

  beforeEach(() => {
    mock = new MockAdapter(apiClient);
  });

  afterEach(() => {
    mock.restore();
  });

  it("getAllActive hits GET /api/Product and returns array", async () => {
    const payload = [
      { id: 1, name: "Widget", isActive: true, variants: [], images: [] },
      { id: 2, name: "Gadget", isActive: true, variants: [], images: [] },
    ];
    mock.onGet("/api/Product").reply(200, payload);

    const result = await productService.getAllActive();

    expect(mock.history.get.length).toBe(1);
    expect(mock.history.get[0].url).toBe("/api/Product");
    expect(result).toHaveLength(2);
    expect(result[0].name).toBe("Widget");
  });

  it("getPublicById hits GET /api/Product/{id}", async () => {
    mock.onGet("/api/Product/42").reply(200, {
      id: 42,
      name: "Detail Product",
      isActive: true,
      variants: [],
      images: [],
    });

    const result = await productService.getPublicById(42);

    expect(mock.history.get.length).toBe(1);
    expect(mock.history.get[0].url).toBe("/api/Product/42");
    expect(result.id).toBe(42);
    expect(result.name).toBe("Detail Product");
  });

  it("getByCategory hits GET /api/Product/category/{id}", async () => {
    mock.onGet("/api/Product/category/5").reply(200, [
      { id: 10, name: "Cat Product", categoryId: 5, isActive: true, variants: [], images: [] },
    ]);

    const result = await productService.getByCategory(5);

    expect(mock.history.get.length).toBe(1);
    expect(mock.history.get[0].url).toBe("/api/Product/category/5");
    expect(result).toHaveLength(1);
    expect(result[0].categoryId).toBe(5);
  });

it("search POSTs to /api/Product/search with the query body", async () => {
  const query = {
    keyword: "widget",
    categoryId: 3,
    minPrice: 10,
    maxPrice: 100,
    city: "Addis",
    onlyInStock: true,
    page: 1,
    pageSize: 20,
  };
  const response = {
    items: [{ id: 1, name: "Widget", isActive: true, variants: [], images: [] }],
    totalCount: 1,
    page: 1,
    pageSize: 20,
  };
  mock.onPost("/api/Product/search").reply((config) => {
    const body = JSON.parse(config.data);
    expect(body).toEqual(query);
    return [200, response];
  });

  const result = await productService.search(query);

  expect(mock.history.post.length).toBe(1);
  expect(mock.history.post[0].url).toBe("/api/Product/search");
  expect(result.totalCount).toBe(1);
  expect(result.items).toHaveLength(1);
  expect(result.items?.[0].name).toBe("Widget");
});
});
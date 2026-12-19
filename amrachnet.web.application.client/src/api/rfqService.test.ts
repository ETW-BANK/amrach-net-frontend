import { describe, it, expect, beforeEach, afterEach } from "vitest";
import MockAdapter from "axios-mock-adapter";
import { apiClient } from "./apiClient";
import { rfqService, RFQ_STATUS, QUOTE_STATUS } from "./rfqService";

describe("rfqService", () => {
  let mock: MockAdapter;

  beforeEach(() => {
    mock = new MockAdapter(apiClient);
  });

  afterEach(() => {
    mock.restore();
  });

  const sampleRfq = {
    id: 1,
    rfqNumber: "RFQ-2026-001",
    title: "Office supplies",
    description: "Bulk office items",
    status: 6, // Open
    neededByDate: "2026-12-31T00:00:00Z",
    createdAt: "2026-12-19T00:00:00Z",
    buyerId: 42,
    buyerName: "Acme Corp",
    isPublic: true,
  };

  const sampleSummary = {
    id: 1,
    rfqNumber: "RFQ-2026-001",
    title: "Office supplies",
    status: 6,
    neededByDate: "2026-12-31T00:00:00Z",
    createdAt: "2026-12-19T00:00:00Z",
    lineItemCount: 3,
    quoteCount: 2,
    buyerName: "Acme Corp",
    hasQuotes: true,
  };

  // ---------- RFQ lifecycle ----------

  it("create POSTs to /api/RFQ with the payload and returns RFQDto", async () => {
    const payload = {
      title: "Office supplies",
      description: "Bulk office items",
      neededByDate: "2026-12-31T00:00:00Z",
      buyerId: 42,
      targetSupplierIds: null,
      isPublic: true,
      lineItems: [
        {
          productVariantId: 7,
          quantity: 10,
          targetPrice: 100,
          specifications: null,
        },
      ],
    };

    mock.onPost("/api/RFQ").reply((config) => {
      const body = JSON.parse(config.data);
      expect(body).toEqual(payload);
      return [201, sampleRfq];
    });

    const rfq = await rfqService.create(payload);

    expect(mock.history.post.length).toBe(1);
    expect(mock.history.post[0].url).toBe("/api/RFQ");
    expect(rfq.id).toBe(1);
    expect(rfq.rfqNumber).toBe("RFQ-2026-001");
  });

  it("getById GETs /api/RFQ/{id}", async () => {
    mock.onGet("/api/RFQ/1").reply(200, sampleRfq);

    const rfq = await rfqService.getById(1);

    expect(mock.history.get.length).toBe(1);
    expect(mock.history.get[0].url).toBe("/api/RFQ/1");
    expect(rfq.id).toBe(1);
    expect(rfq.title).toBe("Office supplies");
  });

  it("listByBuyer GETs /api/RFQ/buyer/{buyerId} and returns array", async () => {
    mock.onGet("/api/RFQ/buyer/42").reply(200, [sampleSummary]);

    const rfqs = await rfqService.listByBuyer(42);

    expect(mock.history.get.length).toBe(1);
    expect(mock.history.get[0].url).toBe("/api/RFQ/buyer/42");
    expect(rfqs).toHaveLength(1);
    expect(rfqs[0].rfqNumber).toBe("RFQ-2026-001");
    expect(rfqs[0].quoteCount).toBe(2);
  });

  it("listOpen GETs /api/RFQ/open and returns array", async () => {
    mock.onGet("/api/RFQ/open").reply(200, [sampleSummary, { ...sampleSummary, id: 2, rfqNumber: "RFQ-2026-002" }]);

    const rfqs = await rfqService.listOpen();

    expect(mock.history.get.length).toBe(1);
    expect(mock.history.get[0].url).toBe("/api/RFQ/open");
    expect(rfqs).toHaveLength(2);
  });

  it("search POSTs to /api/RFQ/search with filter and returns paged result", async () => {
    const filter = {
      buyerId: 42,
      statuses: [RFQ_STATUS.Open, RFQ_STATUS.Quoted],
      page: 1,
      pageSize: 20,
      sortBy: "createdAt",
      sortDescending: true,
    };
    const response = {
      items: [sampleSummary],
      totalCount: 1,
      page: 1,
      pageSize: 20,
    };

    mock.onPost("/api/RFQ/search").reply((config) => {
      const body = JSON.parse(config.data);
      expect(body).toEqual(filter);
      return [200, response];
    });

    const result = await rfqService.search(filter);

    expect(mock.history.post.length).toBe(1);
    expect(mock.history.post[0].url).toBe("/api/RFQ/search");
    expect(result.totalCount).toBe(1);
    expect(result.items).toHaveLength(1);
  });

  it("update PUTs /api/RFQ/{id} with payload", async () => {
    const payload = {
      title: "Updated title",
      status: RFQ_STATUS.Closed,
    };
    mock.onPut("/api/RFQ/1").reply((config) => {
      const body = JSON.parse(config.data);
      expect(body).toEqual(payload);
      return [200, { ...sampleRfq, title: "Updated title" }];
    });

    const rfq = await rfqService.update(1, payload);

    expect(mock.history.put.length).toBe(1);
    expect(mock.history.put[0].url).toBe("/api/RFQ/1");
    expect(rfq.title).toBe("Updated title");
  });

  it("award POSTs /api/RFQ/{id}/award with RFQAwardDto", async () => {
    const award = { rfqId: 1, quoteId: 5, awardMessage: "Best price" };
    mock.onPost("/api/RFQ/1/award").reply((config) => {
      const body = JSON.parse(config.data);
      expect(body).toEqual(award);
      return [200, { ...sampleRfq, status: RFQ_STATUS.Awarded }];
    });

    const rfq = await rfqService.award(1, award);

    expect(mock.history.post.length).toBe(1);
    expect(mock.history.post[0].url).toBe("/api/RFQ/1/award");
    expect(rfq.status).toBe(RFQ_STATUS.Awarded);
  });

  it("cancel POSTs /api/RFQ/{id}/cancel with a string reason body", async () => {
    mock.onPost("/api/RFQ/1/cancel").reply((config) => {
      // The cancel body is a bare JSON string, not an object
      expect(config.data).toBe('"Customer cancelled"');
      return [200, { ...sampleRfq, status: RFQ_STATUS.Cancelled }];
    });

    const rfq = await rfqService.cancel(1, "Customer cancelled");

    expect(mock.history.post.length).toBe(1);
    expect(mock.history.post[0].url).toBe("/api/RFQ/1/cancel");
    expect(rfq.status).toBe(RFQ_STATUS.Cancelled);
  });

  // ---------- Quotes ----------

  it("listQuotesForRFQ GETs /api/Quotes/rfq/{rfqId}", async () => {
    mock.onGet("/api/Quotes/rfq/1").reply(200, [
      {
        id: 5,
        quoteNumber: "Q-2026-005",
        totalAmount: 1000,
        status: QUOTE_STATUS.Submitted,
        supplierName: "Supplier A",
        createdAt: "2026-12-19T00:00:00Z",
        rfqId: 1,
        rfqNumber: "RFQ-2026-001",
        supplierId: 8,
        supplierRating: 4.5,
        validityDate: "2027-01-19T00:00:00Z",
        termsAndConditions: "Net 30",
        lineItems: [],
      },
    ]);

    const quotes = await rfqService.listQuotesForRFQ(1);

    expect(mock.history.get.length).toBe(1);
    expect(mock.history.get[0].url).toBe("/api/Quotes/rfq/1");
    expect(quotes).toHaveLength(1);
    expect(quotes[0].quoteNumber).toBe("Q-2026-005");
  });

  it("compareQuotes GETs /api/Quotes/compare/{rfqId}", async () => {
    mock.onGet("/api/Quotes/compare/1").reply(200, {
      rfqId: 1,
      rfqNumber: "RFQ-2026-001",
      quotes: [],
      comparisonCriteria: [],
    });

    const result = await rfqService.compareQuotes(1);

    expect(mock.history.get.length).toBe(1);
    expect(mock.history.get[0].url).toBe("/api/Quotes/compare/1");
    expect(result.rfqNumber).toBe("RFQ-2026-001");
  });

  it("createQuote POSTs to /api/Quotes with CreateQuoteDto", async () => {
    const payload = {
      rfqId: 1,
      supplierId: 8,
      termsAndConditions: "Net 30",
      validityDate: "2027-01-19T00:00:00Z",
      lineItems: [
        { productVariantId: 7, quantity: 10, unitPrice: 90 },
      ],
    };
    mock.onPost("/api/Quotes").reply((config) => {
      const body = JSON.parse(config.data);
      expect(body).toEqual(payload);
      return [201, { id: 5, quoteNumber: "Q-2026-005", totalAmount: 900, status: QUOTE_STATUS.Draft }];
    });

    const quote = await rfqService.createQuote(payload);

    expect(mock.history.post.length).toBe(1);
    expect(mock.history.post[0].url).toBe("/api/Quotes");
    expect(quote.id).toBe(5);
  });

  // ---------- Cart → RFQ ----------

  it("convertCartToRFQ POSTs /api/Cart/{cartId}/convert-to-rfq with buyerId query", async () => {
    mock.onPost("/api/Cart/1/convert-to-rfq").reply((config) => {
      expect(config.params).toEqual({ buyerId: 42 });
      return [200, { id: 1, userId: 42, items: [], totalItems: 0, subtotal: 0, total: 0, isExpired: false }];
    });

    const cart = await rfqService.convertCartToRFQ(1, 42);

    expect(mock.history.post.length).toBe(1);
    expect(mock.history.post[0].url).toBe("/api/Cart/1/convert-to-rfq");
    expect(cart.totalItems).toBe(0);
  });
});
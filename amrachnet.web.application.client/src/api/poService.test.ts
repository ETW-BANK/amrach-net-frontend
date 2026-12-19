import { describe, it, expect, beforeEach, afterEach } from "vitest";
import MockAdapter from "axios-mock-adapter";
import { apiClient } from "./apiClient";
import { poService, PO_STATUS } from "./poService";

describe("poService", () => {
  let mock: MockAdapter;

  beforeEach(() => {
    mock = new MockAdapter(apiClient);
  });

  afterEach(() => {
    mock.restore();
  });

  const samplePO = {
    id: 1,
    poNumber: "PO-202612-0001",
    status: PO_STATUS.Pending,
    totalAmount: 1000,
    createdAt: "2026-12-19T00:00:00Z",
    completedAt: null,
    quoteId: 5,
    quoteNumber: "Q-2026-005",
    rfqId: 2,
    rfqNumber: "RFQ-2026-002",
    buyerId: 4,
    buyerName: "Elias Worku",
    buyerCompany: "Elias Worku",
    supplierId: 3,
    supplierName: "Supplier A",
    supplierCompany: "Supplier A Co",
    lineItems: [],
    timeline: [],
    payment: null,
    shipping: null,
  };

  const sampleSummary = {
    id: 1,
    poNumber: "PO-202612-0001",
    status: PO_STATUS.Pending,
    totalAmount: 1000,
    createdAt: "2026-12-19T00:00:00Z",
    completedAt: null,
    quoteId: 5,
    quoteNumber: "Q-2026-005",
    buyerId: 4,
    buyerName: "Elias Worku",
    supplierId: 3,
    supplierName: "Supplier A",
    lineItemCount: 2,
    deliveredPercentage: 0,
    paidPercentage: 0,
  };

  // ---------- Queries ----------

  it("getById GETs /api/PurchaseOrder/{id}", async () => {
    mock.onGet("/api/PurchaseOrder/1").reply(200, samplePO);

    const po = await poService.getById(1);

    expect(mock.history.get.length).toBe(1);
    expect(mock.history.get[0].url).toBe("/api/PurchaseOrder/1");
    expect(po.id).toBe(1);
    expect(po.poNumber).toBe("PO-202612-0001");
  });

  it("getByNumber GETs /api/PurchaseOrder/number/{poNumber}", async () => {
    mock.onGet("/api/PurchaseOrder/number/PO-202612-0001").reply(200, samplePO);

    const po = await poService.getByNumber("PO-202612-0001");

    expect(mock.history.get.length).toBe(1);
    expect(mock.history.get[0].url).toBe("/api/PurchaseOrder/number/PO-202612-0001");
    expect(po.poNumber).toBe("PO-202612-0001");
  });

  it("listByBuyer GETs /api/PurchaseOrder/buyer/{buyerId}", async () => {
    mock.onGet("/api/PurchaseOrder/buyer/4").reply(200, [sampleSummary]);

    const pos = await poService.listByBuyer(4);

    expect(mock.history.get.length).toBe(1);
    expect(mock.history.get[0].url).toBe("/api/PurchaseOrder/buyer/4");
    expect(pos).toHaveLength(1);
    expect(pos[0].poNumber).toBe("PO-202612-0001");
  });

  it("listBySupplier GETs /api/PurchaseOrder/supplier/{supplierId}", async () => {
    mock.onGet("/api/PurchaseOrder/supplier/3").reply(200, [sampleSummary]);

    const pos = await poService.listBySupplier(3);

    expect(mock.history.get.length).toBe(1);
    expect(mock.history.get[0].url).toBe("/api/PurchaseOrder/supplier/3");
    expect(pos).toHaveLength(1);
  });

  it("search POSTs to /api/PurchaseOrder/search with filter", async () => {
    const filter = { buyerId: 4, page: 1, pageSize: 20, sortDescending: true };
    const response = { items: [sampleSummary], totalCount: 1, page: 1, pageSize: 20 };

    mock.onPost("/api/PurchaseOrder/search").reply((config) => {
      const body = JSON.parse(config.data);
      expect(body).toEqual(filter);
      return [200, response];
    });

    const result = await poService.search(filter);

    expect(mock.history.post.length).toBe(1);
    expect(mock.history.post[0].url).toBe("/api/PurchaseOrder/search");
    expect(result.totalCount).toBe(1);
  });

  // ---------- Mutations ----------

  it("createFromQuote POSTs /api/PurchaseOrder/create-from-quote/{quoteId}", async () => {
    const payload = {
      quoteId: 5,
      buyerId: 4,
      notes: "Please deliver ASAP",
      shippingAddress: {
        address: "123 Main St",
        city: "Addis Ababa",
        country: "Ethiopia",
        postalCode: "1000",
      },
      billingAddress: {
        address: "123 Main St",
        city: "Addis Ababa",
        country: "Ethiopia",
        postalCode: "1000",
      },
      paymentTerms: "Net 30",
      requestedDeliveryDate: "2027-01-15T00:00:00Z",
    };

    mock.onPost("/api/PurchaseOrder/create-from-quote/5").reply((config) => {
      const body = JSON.parse(config.data);
      expect(body).toEqual(payload);
      return [201, samplePO];
    });

    const po = await poService.createFromQuote(5, payload);

    expect(mock.history.post.length).toBe(1);
    expect(mock.history.post[0].url).toBe("/api/PurchaseOrder/create-from-quote/5");
    expect(po.id).toBe(1);
  });

  it("updateStatus PATCHes /api/PurchaseOrder/{id}/status", async () => {
    const payload = { newStatus: PO_STATUS.Confirmed, reason: "Approved" };
    mock.onPatch("/api/PurchaseOrder/1/status").reply((config) => {
      const body = JSON.parse(config.data);
      expect(body).toEqual(payload);
      return [200, { ...samplePO, status: PO_STATUS.Confirmed }];
    });

    const po = await poService.updateStatus(1, payload);

    expect(mock.history.patch.length).toBe(1);
    expect(mock.history.patch[0].url).toBe("/api/PurchaseOrder/1/status");
    expect(po.status).toBe(PO_STATUS.Confirmed);
  });

  it("confirmDelivery POSTs /api/PurchaseOrder/{id}/confirm-delivery", async () => {
    mock.onPost("/api/PurchaseOrder/1/confirm-delivery").reply(200, {
      ...samplePO,
      status: PO_STATUS.Delivered,
    });

    const po = await poService.confirmDelivery(1);

    expect(mock.history.post.length).toBe(1);
    expect(mock.history.post[0].url).toBe("/api/PurchaseOrder/1/confirm-delivery");
    expect(po.status).toBe(PO_STATUS.Delivered);
  });

  it("cancel POSTs /api/PurchaseOrder/{id}/cancel with a string reason", async () => {
    mock.onPost("/api/PurchaseOrder/1/cancel").reply((config) => {
      expect(config.data).toBe('"Customer changed mind"');
      return [200, { ...samplePO, status: PO_STATUS.Cancelled }];
    });

    const po = await poService.cancel(1, "Customer changed mind");

    expect(mock.history.post.length).toBe(1);
    expect(mock.history.post[0].url).toBe("/api/PurchaseOrder/1/cancel");
    expect(po.status).toBe(PO_STATUS.Cancelled);
  });
});
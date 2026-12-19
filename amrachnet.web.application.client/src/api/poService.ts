import { apiClient } from "./apiClient";
import type { components } from "@/types/generated";

type PurchaseOrderDto = components["schemas"]["PurchaseOrderDto"];
type PurchaseOrderSummaryDto = components["schemas"]["PurchaseOrderSummaryDto"];
type CreatePurchaseOrderDto = components["schemas"]["CreatePurchaseOrderDto"];
type UpdatePurchaseOrderStatusDto = components["schemas"]["UpdatePurchaseOrderStatusDto"];
type PurchaseOrderFilterDto = components["schemas"]["PurchaseOrderFilterDto"];
type SearchResultOfPurchaseOrderSummaryDto =
  components["schemas"]["SearchResultOfPurchaseOrderSummaryDto"];

/**
 * POStatus enum values from OpenAPI spec.
 * Note: values 11 for both Refunded and PartiallyPaid — backend bug.
 * We use "Refunded" as the display label for 11.
 */
export const PO_STATUS = {
  Pending: 1,
  Confirmed: 2,
  Processing: 3,
  Shipped: 4,
  Delivered: 5,
  Cancelled: 6,
  Disputed: 7,
  PartiallyDelivered: 8,
  Completed: 9,
  Paid: 10,
  Refunded: 11,
  OnHold: 12,
} as const;

export type POStatusValue = (typeof PO_STATUS)[keyof typeof PO_STATUS];

export const PO_STATUS_LABEL: Record<POStatusValue, string> = {
  [PO_STATUS.Pending]: "Pending",
  [PO_STATUS.Confirmed]: "Confirmed",
  [PO_STATUS.Processing]: "Processing",
  [PO_STATUS.Shipped]: "Shipped",
  [PO_STATUS.Delivered]: "Delivered",
  [PO_STATUS.Cancelled]: "Cancelled",
  [PO_STATUS.Disputed]: "Disputed",
  [PO_STATUS.PartiallyDelivered]: "Partially Delivered",
  [PO_STATUS.Completed]: "Completed",
  [PO_STATUS.Paid]: "Paid",
  [PO_STATUS.Refunded]: "Refunded / Partially Paid",
  [PO_STATUS.OnHold]: "On Hold",
};

export const poService = {
  // ---------- Queries ----------

  /** GET /api/PurchaseOrder/{id} — full PO detail. */
  async getById(id: number): Promise<PurchaseOrderDto> {
    const { data } = await apiClient.get<PurchaseOrderDto>(
      `/api/PurchaseOrder/${id}`
    );
    return data;
  },

  /** GET /api/PurchaseOrder/number/{poNumber} — PO by PO number. */
  async getByNumber(poNumber: string): Promise<PurchaseOrderDto> {
    const { data } = await apiClient.get<PurchaseOrderDto>(
      `/api/PurchaseOrder/number/${encodeURIComponent(poNumber)}`
    );
    return data;
  },

  /** GET /api/PurchaseOrder/buyer/{buyerId} — buyer's POs (paged). */
  async listByBuyer(
    buyerId: number,
    params?: Partial<PurchaseOrderFilterDto>
  ): Promise<PurchaseOrderSummaryDto[]> {
    const { data } = await apiClient.get<PurchaseOrderSummaryDto[]>(
      `/api/PurchaseOrder/buyer/${buyerId}`,
      { params }
    );
    return data;
  },

  /** GET /api/PurchaseOrder/supplier/{supplierId} — supplier's POs (paged). */
  async listBySupplier(
    supplierId: number,
    params?: Partial<PurchaseOrderFilterDto>
  ): Promise<PurchaseOrderSummaryDto[]> {
    const { data } = await apiClient.get<PurchaseOrderSummaryDto[]>(
      `/api/PurchaseOrder/supplier/${supplierId}`,
      { params }
    );
    return data;
  },

  /** POST /api/PurchaseOrder/search — paged filtered search. */
  async search(
    filter: PurchaseOrderFilterDto
  ): Promise<SearchResultOfPurchaseOrderSummaryDto> {
    const { data } = await apiClient.post<SearchResultOfPurchaseOrderSummaryDto>(
      "/api/PurchaseOrder/search",
      filter
    );
    return data;
  },

  // ---------- Mutations ----------

  /**
   * POST /api/PurchaseOrder/create-from-quote/{quoteId}
   * Creates a PO from an awarded quote. Requires a CreatePurchaseOrderDto body.
   */
  async createFromQuote(
    quoteId: number,
    payload: CreatePurchaseOrderDto
  ): Promise<PurchaseOrderDto> {
    const { data } = await apiClient.post<PurchaseOrderDto>(
      `/api/PurchaseOrder/create-from-quote/${quoteId}`,
      payload
    );
    return data;
  },

  /** PATCH /api/PurchaseOrder/{id}/status — update PO status. */
  async updateStatus(
    id: number,
    payload: UpdatePurchaseOrderStatusDto
  ): Promise<PurchaseOrderDto> {
    const { data } = await apiClient.patch<PurchaseOrderDto>(
      `/api/PurchaseOrder/${id}/status`,
      payload
    );
    return data;
  },

/** POST /api/PurchaseOrder/{id}/confirm-delivery — mark delivered. */
  async confirmDelivery(id: number): Promise<PurchaseOrderDto> {
    const { data } = await apiClient.post<PurchaseOrderDto>(
      `/api/PurchaseOrder/${id}/confirm-delivery`,
      {}
    );
    return data;
  },
  /** POST /api/PurchaseOrder/{id}/cancel — cancel the PO. */
  async cancel(id: number, reason: string): Promise<PurchaseOrderDto> {
    const { data } = await apiClient.post<PurchaseOrderDto>(
      `/api/PurchaseOrder/${id}/cancel`,
      reason,
      { headers: { "Content-Type": "application/json" } }
    );
    return data;
  },
};
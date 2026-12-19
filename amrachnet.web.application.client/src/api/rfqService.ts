import { apiClient } from "./apiClient";
import type { components } from "@/types/generated";

type RFQDto = components["schemas"]["RFQDto"];
type RFQSummaryDto = components["schemas"]["RFQSummaryDto"];
type CreateRFQDto = components["schemas"]["CreateRFQDto"];
type UpdateRFQDto = components["schemas"]["UpdateRFQDto"];
type RFQAwardDto = components["schemas"]["RFQAwardDto"];
type RFQFilterDto = components["schemas"]["RFQFilterDto"];
type SearchResultOfRFQSummaryDto =
  components["schemas"]["SearchResultOfRFQSummaryDto"];
type QuoteDto = components["schemas"]["QuoteDto"];
type QuoteComparisonDto = components["schemas"]["QuoteComparisonDto"];
type CreateQuoteDto = components["schemas"]["CreateQuoteDto"];

/**
 * RFQStatus enum values from the OpenAPI spec.
 * Backend serializes these as integers (not strings).
 */
export const RFQ_STATUS = {
  Draft: 1,
  Published: 2,
  Closed: 3,
  Cancelled: 4,
  Expired: 5,
  Open: 6,
  Awarded: 7,
  Quoted: 8,
  Completed: 9,
} as const;

export type RFQStatusValue = (typeof RFQ_STATUS)[keyof typeof RFQ_STATUS];

export const RFQ_STATUS_LABEL: Record<RFQStatusValue, string> = {
  [RFQ_STATUS.Draft]: "Draft",
  [RFQ_STATUS.Published]: "Published",
  [RFQ_STATUS.Closed]: "Closed",
  [RFQ_STATUS.Cancelled]: "Cancelled",
  [RFQ_STATUS.Expired]: "Expired",
  [RFQ_STATUS.Open]: "Open",
  [RFQ_STATUS.Awarded]: "Awarded",
  [RFQ_STATUS.Quoted]: "Quoted",
  [RFQ_STATUS.Completed]: "Completed",
};

/**
 * QuoteStatus enum values from the OpenAPI spec.
 */
export const QUOTE_STATUS = {
  Draft: 1,
  Submitted: 2,
  Accepted: 3,
  Rejected: 4,
  Expired: 5,
  Converted: 6,
  Revising: 7,
  Cancelled: 8,
} as const;

export type QuoteStatusValue = (typeof QUOTE_STATUS)[keyof typeof QUOTE_STATUS];

export const QUOTE_STATUS_LABEL: Record<QuoteStatusValue, string> = {
  [QUOTE_STATUS.Draft]: "Draft",
  [QUOTE_STATUS.Submitted]: "Submitted",
  [QUOTE_STATUS.Accepted]: "Accepted",
  [QUOTE_STATUS.Rejected]: "Rejected",
  [QUOTE_STATUS.Expired]: "Expired",
  [QUOTE_STATUS.Converted]: "Converted",
  [QUOTE_STATUS.Revising]: "Revising",
  [QUOTE_STATUS.Cancelled]: "Cancelled",
};

export const rfqService = {
  // ---------- RFQ lifecycle ----------

  /** POST /api/RFQ — create a new RFQ. Returns the created RFQDto. */
  async create(payload: CreateRFQDto): Promise<RFQDto> {
    const { data } = await apiClient.post<RFQDto>("/api/RFQ", payload);
    return data;
  },

  /** GET /api/RFQ/{id} — full RFQ detail. */
  async getById(id: number): Promise<RFQDto> {
    const { data } = await apiClient.get<RFQDto>(`/api/RFQ/${id}`);
    return data;
  },

  /** GET /api/RFQ/buyer/{buyerId} — all RFQs created by a buyer (plain array). */
  async listByBuyer(buyerId: number): Promise<RFQSummaryDto[]> {
    const { data } = await apiClient.get<RFQSummaryDto[]>(
      `/api/RFQ/buyer/${buyerId}`
    );
    return data;
  },

  /** GET /api/RFQ/open — all open RFQs (supplier view, plain array). */
  async listOpen(): Promise<RFQSummaryDto[]> {
    const { data } = await apiClient.get<RFQSummaryDto[]>("/api/RFQ/open");
    return data;
  },

  /** POST /api/RFQ/search — paged, filtered search. */
  async search(filter: RFQFilterDto): Promise<SearchResultOfRFQSummaryDto> {
    const { data } = await apiClient.post<SearchResultOfRFQSummaryDto>(
      "/api/RFQ/search",
      filter
    );
    return data;
  },

  /** PUT /api/RFQ/{id} — update RFQ metadata or line items. */
  async update(id: number, payload: UpdateRFQDto): Promise<RFQDto> {
    const { data } = await apiClient.put<RFQDto>(`/api/RFQ/${id}`, payload);
    return data;
  },

  /**
   * POST /api/RFQ/{id}/award — award the RFQ to a specific quote.
   * Body is RFQAwardDto. Returns updated RFQDto.
   */
  async award(id: number, payload: RFQAwardDto): Promise<RFQDto> {
    const { data } = await apiClient.post<RFQDto>(
      `/api/RFQ/${id}/award`,
      payload
    );
    return data;
  },

  /**
   * POST /api/RFQ/{id}/cancel — cancel with a reason.
   * Body is a bare JSON string (not an object).
   */
  async cancel(id: number, reason: string): Promise<RFQDto> {
    const { data } = await apiClient.post<RFQDto>(
      `/api/RFQ/${id}/cancel`,
      reason,
      { headers: { "Content-Type": "application/json" } }
    );
    return data;
  },

  // ---------- Quotes ----------

  /** GET /api/Quotes/rfq/{rfqId} — all quotes for an RFQ (plain array). */
  async listQuotesForRFQ(rfqId: number): Promise<QuoteDto[]> {
    const { data } = await apiClient.get<QuoteDto[]>(
      `/api/Quotes/rfq/${rfqId}`
    );
    return data;
  },

  /** GET /api/Quotes/compare/{rfqId} — comparison view of all quotes. */
  async compareQuotes(rfqId: number): Promise<QuoteComparisonDto> {
    const { data } = await apiClient.get<QuoteComparisonDto>(
      `/api/Quotes/compare/${rfqId}`
    );
    return data;
  },

  /** POST /api/Quotes — supplier submits a quote for an RFQ. */
  async createQuote(payload: CreateQuoteDto): Promise<QuoteDto> {
    const { data } = await apiClient.post<QuoteDto>("/api/Quotes", payload);
    return data;
  },

  // ---------- Cart → RFQ ----------

  /**
   * POST /api/Cart/{cartId}/convert-to-rfq?buyerId={buyerId}
   * Converts the cart into an RFQ. Returns the updated CartDto.
   */
  async convertCartToRFQ(
    cartId: number,
    buyerId: number
  ): Promise<components["schemas"]["CartDto"]> {
    const { data } = await apiClient.post<components["schemas"]["CartDto"]>(
      `/api/Cart/${cartId}/convert-to-rfq`,
      null,
      { params: { buyerId } }
    );
    return data;
  },
};
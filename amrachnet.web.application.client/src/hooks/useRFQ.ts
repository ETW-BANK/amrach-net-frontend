import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { rfqService } from "@/api/rfqService";
import { extractApiError } from "@/api/apiClient";
import type { components } from "@/types/generated";

type RFQDto = components["schemas"]["RFQDto"];
type RFQSummaryDto = components["schemas"]["RFQSummaryDto"];
type RFQFilterDto = components["schemas"]["RFQFilterDto"];
type CreateRFQDto = components["schemas"]["CreateRFQDto"];
type UpdateRFQDto = components["schemas"]["UpdateRFQDto"];
type RFQAwardDto = components["schemas"]["RFQAwardDto"];
type QuoteDto = components["schemas"]["QuoteDto"];
type QuoteComparisonDto = components["schemas"]["QuoteComparisonDto"];
type CreateQuoteDto = components["schemas"]["CreateQuoteDto"];

// ---------- Queries ----------

/** Full RFQ detail by ID. */
export const useRFQ = (id: number | undefined) =>
  useQuery<RFQDto>({
    queryKey: ["rfq", id],
    queryFn: () => rfqService.getById(id!),
    enabled: !!id && id > 0,
    staleTime: 30_000,
  });

/** Buyer's own RFQs (plain array). */
export const useBuyerRFQs = (buyerId: number | undefined) =>
  useQuery<RFQSummaryDto[]>({
    queryKey: ["rfqs", "buyer", buyerId],
    queryFn: () => rfqService.listByBuyer(buyerId!),
    enabled: !!buyerId && buyerId > 0,
    staleTime: 30_000,
  });

/** Open RFQs (supplier view — plain array). */
export const useOpenRFQs = () =>
  useQuery<RFQSummaryDto[]>({
    queryKey: ["rfqs", "open"],
    queryFn: () => rfqService.listOpen(),
    staleTime: 30_000,
  });

/** Paged/filtered search for RFQs. */
export const useRFQSearch = (filter: RFQFilterDto) =>
  useQuery({
    queryKey: ["rfqs", "search", filter],
    queryFn: () => rfqService.search(filter),
    staleTime: 30_000,
  });

/** Quotes for a specific RFQ (plain array). */
export const useRFQQuotes = (rfqId: number | undefined) =>
  useQuery<QuoteDto[]>({
    queryKey: ["rfq", rfqId, "quotes"],
    queryFn: () => rfqService.listQuotesForRFQ(rfqId!),
    enabled: !!rfqId && rfqId > 0,
    staleTime: 30_000,
  });

/** Comparison view of all quotes for an RFQ. */
export const useQuoteComparison = (rfqId: number | undefined) =>
  useQuery<QuoteComparisonDto>({
    queryKey: ["rfq", rfqId, "compare"],
    queryFn: () => rfqService.compareQuotes(rfqId!),
    enabled: !!rfqId && rfqId > 0,
    staleTime: 30_000,
  });

// ---------- Mutations ----------

/** Create RFQ. Invalidates buyer RFQ list on success. */
export const useCreateRFQ = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateRFQDto) => rfqService.create(payload),
    onSuccess: (rfq, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["rfqs", "buyer", variables.buyerId],
      });
      queryClient.setQueryData(["rfq", rfq.id], rfq);
      toast.success(`RFQ ${rfq.rfqNumber} created`);
    },
    onError: (err) => toast.error(extractApiError(err)),
  });
};

/** Update RFQ. Invalidates detail + list caches. */
export const useUpdateRFQ = (id: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateRFQDto) => rfqService.update(id, payload),
    onSuccess: (rfq) => {
      queryClient.setQueryData(["rfq", id], rfq);
      queryClient.invalidateQueries({ queryKey: ["rfqs"] });
      toast.success("RFQ updated");
    },
    onError: (err) => toast.error(extractApiError(err)),
  });
};

/** Award RFQ to a quote. Updates both the RFQ and any quote-related caches. */
export const useAwardRFQ = (id: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: RFQAwardDto) => rfqService.award(id, payload),
    onSuccess: (rfq) => {
      queryClient.setQueryData(["rfq", id], rfq);
      queryClient.invalidateQueries({ queryKey: ["rfqs"] });
      queryClient.invalidateQueries({ queryKey: ["rfq", id, "quotes"] });
      queryClient.invalidateQueries({ queryKey: ["rfq", id, "compare"] });
      toast.success("RFQ awarded");
    },
    onError: (err) => toast.error(extractApiError(err)),
  });
};

/** Cancel RFQ with a reason. */
export const useCancelRFQ = (id: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (reason: string) => rfqService.cancel(id, reason),
    onSuccess: (rfq) => {
      queryClient.setQueryData(["rfq", id], rfq);
      queryClient.invalidateQueries({ queryKey: ["rfqs"] });
      toast.success("RFQ cancelled");
    },
    onError: (err) => toast.error(extractApiError(err)),
  });
};

/** Supplier submits a quote for an RFQ. */
export const useCreateQuote = (rfqId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateQuoteDto) => rfqService.createQuote(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["rfq", rfqId, "quotes"] });
      queryClient.invalidateQueries({ queryKey: ["rfq", rfqId, "compare"] });
      queryClient.invalidateQueries({ queryKey: ["rfqs", "open"] });
      toast.success("Quote submitted");
    },
    onError: (err) => toast.error(extractApiError(err)),
  });
};

/** Convert a cart into an RFQ. */
export const useConvertCartToRFQ = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ cartId, buyerId }: { cartId: number; buyerId: number }) =>
      rfqService.convertCartToRFQ(cartId, buyerId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["cart", variables.buyerId] });
      queryClient.invalidateQueries({
        queryKey: ["cart-summary", variables.buyerId],
      });
      queryClient.invalidateQueries({
        queryKey: ["rfqs", "buyer", variables.buyerId],
      });
      toast.success("Cart converted to RFQ");
    },
    onError: (err) => toast.error(extractApiError(err)),
  });
};
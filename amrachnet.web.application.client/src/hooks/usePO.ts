import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { poService } from "@/api/poService";
import { extractApiError } from "@/api/apiClient";
import type { components } from "@/types/generated";

type PurchaseOrderDto = components["schemas"]["PurchaseOrderDto"];
type PurchaseOrderSummaryDto = components["schemas"]["PurchaseOrderSummaryDto"];
type CreatePurchaseOrderDto = components["schemas"]["CreatePurchaseOrderDto"];
type UpdatePurchaseOrderStatusDto =
  components["schemas"]["UpdatePurchaseOrderStatusDto"];
type PurchaseOrderFilterDto = components["schemas"]["PurchaseOrderFilterDto"];

// ---------- Queries ----------

/** Full PO detail by ID. */
export const usePO = (id: number | undefined) =>
  useQuery<PurchaseOrderDto>({
    queryKey: ["po", id],
    queryFn: () => poService.getById(id!),
    enabled: !!id && id > 0,
    staleTime: 30_000,
  });

/** PO by PO number. */
export const usePOByNumber = (poNumber: string | undefined) =>
  useQuery<PurchaseOrderDto>({
    queryKey: ["po", "number", poNumber],
    queryFn: () => poService.getByNumber(poNumber!),
    enabled: !!poNumber,
    staleTime: 30_000,
  });

/** Buyer's POs. */
export const useBuyerPOs = (
  buyerId: number | undefined,
  params?: Partial<PurchaseOrderFilterDto>
) =>
  useQuery<PurchaseOrderSummaryDto[]>({
    queryKey: ["pos", "buyer", buyerId, params],
    queryFn: () => poService.listByBuyer(buyerId!, params),
    enabled: !!buyerId && buyerId > 0,
    staleTime: 30_000,
  });

/** Supplier's POs. */
export const useSupplierPOs = (
  supplierId: number | undefined,
  params?: Partial<PurchaseOrderFilterDto>
) =>
  useQuery<PurchaseOrderSummaryDto[]>({
    queryKey: ["pos", "supplier", supplierId, params],
    queryFn: () => poService.listBySupplier(supplierId!, params),
    enabled: !!supplierId && supplierId > 0,
    staleTime: 30_000,
  });

/** Paged/search PO list. */
export const usePOSearch = (filter: PurchaseOrderFilterDto) =>
  useQuery({
    queryKey: ["pos", "search", filter],
    queryFn: () => poService.search(filter),
    staleTime: 30_000,
  });

// ---------- Mutations ----------

/** Create PO from a quote. Invalidates buyer/supplier PO lists. */
export const useCreatePOFromQuote = (quoteId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreatePurchaseOrderDto) =>
      poService.createFromQuote(quoteId, payload),
    onSuccess: (po) => {
      queryClient.invalidateQueries({ queryKey: ["pos"] });
      queryClient.invalidateQueries({ queryKey: ["rfq"] });
      queryClient.setQueryData(["po", po.id], po);
      toast.success(`Purchase Order ${po.poNumber} created`);
    },
    onError: (err) => toast.error(extractApiError(err)),
  });
};

/** Update PO status. */
export const useUpdatePOStatus = (id: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdatePurchaseOrderStatusDto) =>
      poService.updateStatus(id, payload),
    onSuccess: (po) => {
      queryClient.setQueryData(["po", id], po);
      queryClient.invalidateQueries({ queryKey: ["pos"] });
      toast.success(`PO status updated to ${po.status}`);
    },
    onError: (err) => toast.error(extractApiError(err)),
  });
};

/** Confirm delivery on a PO. */
export const useConfirmDelivery = (id: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => poService.confirmDelivery(id),
    onSuccess: (po) => {
      queryClient.setQueryData(["po", id], po);
      queryClient.invalidateQueries({ queryKey: ["pos"] });
      toast.success("Delivery confirmed");
    },
    onError: (err) => toast.error(extractApiError(err)),
  });
};

/** Cancel a PO. */
export const useCancelPO = (id: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (reason: string) => poService.cancel(id, reason),
    onSuccess: (po) => {
      queryClient.setQueryData(["po", id], po);
      queryClient.invalidateQueries({ queryKey: ["pos"] });
      toast.success("Purchase Order cancelled");
    },
    onError: (err) => toast.error(extractApiError(err)),
  });
};
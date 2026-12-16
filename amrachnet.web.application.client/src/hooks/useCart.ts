import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { cartService } from "@/api/cartService";
import { extractApiError } from "@/api/apiClient";
import type { components } from "@/types/generated";

type CartDto = components["schemas"]["CartDto"];
type CartSummaryDto = components["schemas"]["CartSummaryDto"];
type AddToCartDto = components["schemas"]["AddToCartDto"];
type UpdateCartItemDto = components["schemas"]["UpdateCartItemDto"];

/**
 * Full cart query — used on /cart page.
 * Returns the user's cart including items, totals, and expiry flag.
 */
export const useCart = (userId: number | undefined) =>
  useQuery<CartDto>({
    queryKey: ["cart", userId],
    queryFn: () => cartService.getByUser(userId!),
    enabled: !!userId && userId > 0,
    staleTime: 30_000,
  });

/**
 * Lightweight summary — used for the header cart badge.
 * Smaller payload than the full cart; refetches more often.
 */
export const useCartSummary = (userId: number | undefined) =>
  useQuery<CartSummaryDto>({
    queryKey: ["cart-summary", userId],
    queryFn: () => cartService.getSummary(userId!),
    enabled: !!userId && userId > 0,
    staleTime: 15_000,
    refetchOnWindowFocus: true,
  });

/**
 * Add a variant to cart. On success, updates both cache keys from the response.
 */
export const useAddToCart = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: AddToCartDto) => cartService.add(payload),
    onSuccess: (cart, variables) => {
      // Update the full cart cache directly — no refetch needed
      queryClient.setQueryData(["cart", variables.userId], cart);
      // Invalidate the summary so the header badge refreshes
      queryClient.invalidateQueries({
        queryKey: ["cart-summary", variables.userId],
      });
      toast.success("Added to cart");
    },
    onError: (err) => toast.error(extractApiError(err)),
  });
};

/**
 * Update quantity of an existing cart item.
 */
export const useUpdateCartItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateCartItemDto) => cartService.updateItem(payload),
    onSuccess: (cart) => {
      // The response is the updated CartDto — we need the userId to key the cache.
      // Use cart.userId which comes back in the response.
      queryClient.setQueryData(["cart", cart.userId], cart);
      if (cart.userId) {
        queryClient.invalidateQueries({
          queryKey: ["cart-summary", cart.userId],
        });
      }
      toast.success("Cart updated");
    },
    onError: (err) => toast.error(extractApiError(err)),
  });
};

/**
 * Remove a line item from the cart.
 */
export const useRemoveCartItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (cartItemId: number) => cartService.removeItem(cartItemId),
    onSuccess: (cart) => {
      queryClient.setQueryData(["cart", cart.userId], cart);
      if (cart.userId) {
        queryClient.invalidateQueries({
          queryKey: ["cart-summary", cart.userId],
        });
      }
      toast.success("Item removed");
    },
    onError: (err) => toast.error(extractApiError(err)),
  });
};
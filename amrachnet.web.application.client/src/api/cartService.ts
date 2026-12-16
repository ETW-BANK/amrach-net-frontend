import { apiClient } from "./apiClient";
import type { components } from "@/types/generated";

type CartDto = components["schemas"]["CartDto"];
type CartSummaryDto = components["schemas"]["CartSummaryDto"];
type AddToCartDto = components["schemas"]["AddToCartDto"];
type UpdateCartItemDto = components["schemas"]["UpdateCartItemDto"];

export const cartService = {
  /** GET /api/Cart/user/{userId} — returns the user's full cart (creating one if needed). */
  async getByUser(userId: number): Promise<CartDto> {
    const { data } = await apiClient.get<CartDto>(`/api/Cart/user/${userId}`);
    return data;
  },

  /** GET /api/Cart/user/{userId}/summary — lightweight summary for the header badge. */
  async getSummary(userId: number): Promise<CartSummaryDto> {
    const { data } = await apiClient.get<CartSummaryDto>(
      `/api/Cart/user/${userId}/summary`
    );
    return data;
  },

  /** POST /api/Cart/add — add a variant to the user's cart. */
  async add(payload: AddToCartDto): Promise<CartDto> {
    const { data } = await apiClient.post<CartDto>("/api/Cart/add", payload);
    return data;
  },

  /** PUT /api/Cart/item — update quantity of an existing item. */
  async updateItem(payload: UpdateCartItemDto): Promise<CartDto> {
    const { data } = await apiClient.put<CartDto>("/api/Cart/item", payload);
    return data;
  },

  /** DELETE /api/Cart/item/{cartItemId} — remove an item from the cart. */
  async removeItem(cartItemId: number): Promise<CartDto> {
    const { data } = await apiClient.delete<CartDto>(
      `/api/Cart/item/${cartItemId}`
    );
    return data;
  },
};
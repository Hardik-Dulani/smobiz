import { apiFetch } from "./api";

export const createOrder = (data) => {
  return apiFetch("/orders/", {
    method: "POST",
    body: JSON.stringify(data),
  });
};

export const getOrders = () => {
  return apiFetch("/orders");
};
export const updateOrder = (id, payload) => {
  return apiFetch(`/orders/${id}`, {
    method: "PUT",
    body: JSON.stringify({
      payload,
    }),
  });
};

export const deleteOrder = (id) => {
  return apiFetch(`/orders/${id}`, {
    method: "DELETE",
  });
};
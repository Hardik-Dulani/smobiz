import { apiFetch } from "./api";

export const getProducts = () => {
  return apiFetch("/products");
};

export const createProduct = (data) => {
  return apiFetch("/products/", {
    method: "POST",
    body: JSON.stringify({
      
        name: data.name,
        default_price: Number(data.default_price),
        stock: data.stock || 0,
      
    }),
  });
};
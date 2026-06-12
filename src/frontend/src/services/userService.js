import { apiFetch } from "./api";

export const updateTheme = (userId, theme) => {
  return apiFetch(`/users/${userId}/theme`, {
    method: "PUT",
    body: JSON.stringify({
      theme,
    }),
  });
};

export const getTheme = (userId) => {
  return apiFetch(`/users/${userId}/theme`);
};
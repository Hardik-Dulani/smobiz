const BASE_URL = "http://localhost:8000";

export const apiFetch = async (
  url,
  options = {}
) => {
  const token =
    localStorage.getItem(
      "ACCESS_TOKEN"
    );

  const res = await fetch(
    `${BASE_URL}${url}`,
    {
      headers: {
        "Content-Type":
          "application/json",

        ...(token && {
          Authorization:
            `Bearer ${token}`,
        }),
      },

      ...options,
    }
  );

  return res.json();
};
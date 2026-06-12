export const getToken = () => {
  return localStorage.getItem("ACCESS_TOKEN");
};

export const getUserId = () => {
  return localStorage.getItem("USER_ID");
};

export const isAuthenticated = () => {
  return !!getToken();
};

export const logout = () => {
  localStorage.removeItem("ACCESS_TOKEN");
  localStorage.removeItem("USER_ID");
  localStorage.removeItem("USER_THEME");

  window.location.href = "/auth";
};
// Auth utilities for managing session
export const setAdminSession = (token: string) => {
  localStorage.setItem("adminToken", token);
  localStorage.setItem("adminLoginTime", new Date().toISOString());
};

export const getAdminSession = () => {
  return localStorage.getItem("adminToken");
};

export const clearAdminSession = () => {
  localStorage.removeItem("adminToken");
  localStorage.removeItem("adminLoginTime");
};

export const isAdminLoggedIn = () => {
  return !!localStorage.getItem("adminToken");
};

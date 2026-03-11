import api from "../api";

export const loginUser = (data) => api.post("/login", data);

export const logoutUser = () => api.post("/logout");
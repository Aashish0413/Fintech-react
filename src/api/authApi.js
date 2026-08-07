import { axios } from "@/lib/axios";

export const login = async (data) => {
  const res = await axios.post("/api/auth/login", data);
  return res?.data;
};

export const register = async (data) => {
  const res = await axios.post("/api/auth/register", data);
  return res?.data;
};

export const logout = async () => {
  const { data } = await axios.post("/api/auth/logout");
  return data;
};

export const me = async () => {
  const res = await axios.get("/api/auth/me");
  return res?.data;
};

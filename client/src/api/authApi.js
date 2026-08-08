import axios from "axios";


const API = `${import.meta.env.VITE_API_URL}/auth`;

export const signup = async (userData) => {
  const res = await axios.post(`${API}/signup`, userData);
  return res.data;
};

export const login = async (userData) => {
  const res = await axios.post(`${API}/login`, userData);
  return res.data;
};
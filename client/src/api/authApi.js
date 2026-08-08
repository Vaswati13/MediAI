import axios from "axios";


const API = "http://localhost:5000/auth";

export const signup = async (userData) => {
  const res = await axios.post(`${API}/signup`, userData);
  return res.data;
};

export const login = async (userData) => {
  const res = await axios.post(`${API}/login`, userData);
  return res.data;
};
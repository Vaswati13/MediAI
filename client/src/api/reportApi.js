import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const getReports = async (patientId) => {
  const res = await API.get(`/reports/${patientId}`);
  return res.data.data;
};

export const deleteReport = async (reportId) => {
  const res = await API.delete(`/reports/${reportId}`);
  return res.data;
};
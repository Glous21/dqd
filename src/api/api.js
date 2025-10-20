// src/api/api.js
import axios from "axios";

export const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: `${API_BASE}/api`,
  headers: { "Content-Type": "application/json" },
});

const getKd = () => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  return user?.kd_layanan || null;
};

// ===================== HADIAH (ambil dari admin API) =====================
export const getHadiah = () => api.get(`/hadiah?kd_layanan=${getKd()}`);
export const createHadiah = (data) => api.post(`/hadiah`, { ...data, kd_layanan: getKd() });
export const updateHadiah = (id, data) => api.put(`/hadiah/${id}`, { ...data, kd_layanan: getKd() });
export const deleteHadiah = (id) => api.delete(`/hadiah/${id}`);
export const reduceHadiahStock = (id, amount = 1) => api.put(`/hadiah/${id}/reduce`, { amount });

// ===================== PEMENANG / HISTORY =====================
export const getPemenang = () => api.get(`/pemenang?kd_layanan=${getKd()}`);
export const addPemenang = (data) => api.post(`/pemenang`, { ...data, kd_layanan: getKd() });
export const deletePemenang = (id) => api.delete(`/pemenang/${id}`);

export default api;

import axios from "axios";

export const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const getDeviceId = () => {
  let id = localStorage.getItem("ds_device_id");
  if (!id) {
    id = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    localStorage.setItem("ds_device_id", id);
  }
  return id;
};

export const scanUrl = (url) =>
  axios.post(`${API}/scan/url`, { url, device_id: getDeviceId() }).then((r) => r.data);

export const scanScreenshot = (text, filename) =>
  axios.post(`${API}/scan/screenshot`, { text, filename, device_id: getDeviceId() }).then((r) => r.data);

export const getScan = (id) => axios.get(`${API}/scans/${id}`).then((r) => r.data);
export const listScans = () => axios.get(`${API}/scans`, { params: { device_id: getDeviceId() } }).then((r) => r.data);
export const deleteScan = (id) => axios.delete(`${API}/scans/${id}`, { params: { device_id: getDeviceId() } });
export const clearScans = () => axios.delete(`${API}/scans`, { params: { device_id: getDeviceId() } });
export const pdfUrl = (id) => `${API}/scans/${id}/pdf`;

export const errMsg = (e) => {
  const d = e?.response?.data?.detail;
  if (Array.isArray(d)) return d[0]?.msg || "Invalid input.";
  if (d) return d;
  if (!e?.response) return "Can't reach the DarkShield server. If it was asleep, wait 1 minute and try again.";
  return `Server error (${e.response.status}). Please try again.`;
};

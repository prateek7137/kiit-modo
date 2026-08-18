import client from "./client";

export const authApi = {
  register: (data) => client.post("/api/auth/register", data),
  login: (data) => client.post("/api/auth/login", data),
};

export const hostelApi = {
  getAll: () => client.get("/api/hostels"),
};

export const complaintApi = {
  create: (data) => client.post("/api/complaints", data),
  getMine: (page = 0) => client.get(`/api/complaints/my?page=${page}&size=10`),
  getForWarden: (status, page = 0) =>
    client.get(`/api/complaints/warden?page=${page}&size=10${status ? `&status=${status}` : ""}`),
  updateStatus: (id, data) => client.patch(`/api/complaints/${id}/status`, data),
};

export const adminApi = {
  getStats: () => client.get("/api/admin/stats"),
  getAllComplaints: (page = 0) => client.get(`/api/admin/complaints?page=${page}&size=15`),
};

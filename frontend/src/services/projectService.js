import api from "../api/axios";

export const getProjects = async (query = "") => {
  const { data } = await api.get(`/projects${query ? `?search=${encodeURIComponent(query)}` : ""}`);
  return data;
};

export const createProject = async (payload) => {
  const { data } = await api.post("/projects", payload);
  return data;
};

export const updateProject = async (projectId, payload) => {
  const { data } = await api.put(`/projects/${projectId}`, payload);
  return data;
};

export const deleteProject = async (projectId) => {
  const { data } = await api.delete(`/projects/${projectId}`);
  return data;
};

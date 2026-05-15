import api from "../api/axios";

export const getProjectTasks = async (projectId, filters = {}) => {
  const query = new URLSearchParams(filters).toString();
  const { data } = await api.get(`/projects/${projectId}/tasks${query ? `?${query}` : ""}`);
  return data;
};

export const createTask = async (projectId, payload) => {
  const { data } = await api.post(`/projects/${projectId}/tasks`, payload);
  return data;
};

export const updateTask = async (taskId, payload) => {
  const { data } = await api.patch(`/tasks/${taskId}`, payload);
  return data;
};

export const updateTaskStatus = async (taskId, status) => {
  const { data } = await api.patch(`/tasks/${taskId}/status`, { status });
  return data;
};

export const deleteTask = async (taskId) => {
  const { data } = await api.delete(`/tasks/${taskId}`);
  return data;
};

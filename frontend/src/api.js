import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export const getTasks = () => API.get("/tasks/");
export const createTask = (data) => API.post("/tasks/", data);
export const updateTask = (id, data) => API.put(`/tasks/${id}/`, data);
export const toggleTask = (id) => API.patch(`/tasks/${id}/`);
export const deleteTask = (id) => API.delete(`/tasks/${id}/`);

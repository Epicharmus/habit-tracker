import axios from "axios";

const habitAPI = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || ""}/api/habits`,
});

// Add JWT to every request
habitAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Retrieve habits
export const getHabits = async () => {
  const res = await habitAPI.get("/");
  return res.data;
};

// Create habit
export const createHabit = async (name) => {
  const res = await habitAPI.post("/", { name });
  return res.data;
};

// Delete habit
export const deleteHabit = async (id) => {
  const res = await habitAPI.delete(`/${id}`);
  return res.data;
};

// Complete habit
export const completeHabit = async (id, date) => {
  const res = await habitAPI.post(`/${id}/completions`, { date });
  return res.data;
};

// Undo completion
export const undoCompletion = async (id, date) => {
  const res = await habitAPI.delete(`/${id}/completions/${date}`);
  return res.data;
};

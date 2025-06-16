/* eslint-disable @typescript-eslint/no-explicit-any */
const BASE_URL = "http://localhost:3001/api/tasks";

export const getTasks = () => fetch(BASE_URL).then((res) => res.json());
export const getTask = (id: string) =>
  fetch(`${BASE_URL}/${id}`).then((res) => res.json());
export const createTask = (data: any) =>
  fetch(BASE_URL, {
    method: "POST",
    body: JSON.stringify(data),
    headers: { "Content-Type": "application/json" },
  });
export const updateTask = (id: string, data: any) =>
  fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
    headers: { "Content-Type": "application/json" },
  });
export const deleteTask = (id: string) =>
  fetch(`${BASE_URL}/${id}`, { method: "DELETE" });

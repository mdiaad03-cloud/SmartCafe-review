import api from "./api";
// Fetches all drink categories from the backend.
export async function getCategories(signal) {
  const response = await api.get("/api/category/getAllCategories", { signal });
  return response.data;
}
// Fetches all menu items from the backend.
export async function getMenuItems(signal) {
  const response = await api.get("/api/item/getAllCategories", { signal });
  return response.data;
}

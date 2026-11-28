import api from "./api";
export async function getTables() {
  const response = await api.get("/api/tables");
  return response.data;
}
export async function getTableByToken(qrToken) {
  const response = await api.get(`/api/tables/${qrToken}`);
  return response.data;
}
export async function startSession(tableId) {
  const response = await api.post(`/api/session/start/${tableId}`);
  return response.data;
}
export async function getActiveSession(tableId) {
  const response = await api.get(`/api/session/active/${tableId}`);
  return response.data;
}

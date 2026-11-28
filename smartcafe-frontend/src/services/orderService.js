import api from "./api";
export async function createOrder(tableId) {
  const response = await api.post(`/api/orders/create/${tableId}`);
  return response.data;
}
export async function getOrders() {
  const response = await api.get("/api/orders");
  return response.data;
}
export async function getOrderItems(orderId) {
  const response = await api.get(`/api/orders/${orderId}/items`);
  return response.data;
}
export async function updateOrderStatus(orderId, status) {
  const response = await api.put(`/api/orders/${orderId}/status`, null, { params: { status } });
  return response.data;
}
export async function payOrder(orderId, method) {
  const response = await api.post(`/api/orders/${orderId}/pay`, null, { params: { method } });
  return response.data;
}

import api from "./api";
export async function getBookings() {
  const response = await api.get("/api/bookings");
  return response.data;
}
export async function getAvailableTables(date, startTime, endTime, partySize) {
  const response = await api.get("/api/bookings/available-tables", {
    params: { date, startTime, endTime, partySize },
  });
  return response.data;
}
export async function createBooking(tableId, booking) {
  const response = await api.post(`/api/bookings/create/${tableId}`, booking);
  return response.data;
}
export async function cancelBooking(id) {
  const response = await api.put(`/api/bookings/${id}/cancel`);
  return response.data;
}

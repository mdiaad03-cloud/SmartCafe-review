import api from "./api";
// Fetches all bookings from the backend.
export async function getBookings(signal) {
  const response = await api.get("/api/bookings", { signal });
  return response.data;
}
// Finds free tables for a given date, time window, and party size.
export async function getAvailableTables(date, startTime, endTime, partySize, signal) {
  const response = await api.get("/api/bookings/available-tables", {
    params: { date, startTime, endTime, partySize },
    signal,
  });
  return response.data;
}
// Creates a confirmed booking for a selected table.
export async function createBooking(tableId, booking, signal) {
  const response = await api.post(`/api/bookings/create/${tableId}`, booking, { signal });
  return response.data;
}
// Cancels a booking by its id.
export async function cancelBooking(id, signal) {
  const response = await api.put(`/api/bookings/${id}/cancel`, null, { signal });
  return response.data;
}

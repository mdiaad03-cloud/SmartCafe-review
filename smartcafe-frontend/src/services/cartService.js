import api from "./api";
// Fetches all items in a table session's shared cart.
export async function getCart(sessionId, signal) {
  const response = await api.get(`/api/cart/${sessionId}`, { signal });
  return response.data;
}
// Adds a drink item to the shared cart tagged with the customer's name.
export async function addToCart(sessionId, menuItemId, quantity, note, addedBy, signal) {
  const params = { quantity, addedBy };
  if (note) {
    params.note = note;
  }
  const response = await api.post(`/api/cart/add/${sessionId}/${menuItemId}`, null, {
    params,
    signal,
  });
  return response.data;
}
// Removes one item from the shared cart by its id.
export async function removeFromCart(itemId, signal) {
  await api.delete(`/api/cart/remove/${itemId}`, { signal });
}

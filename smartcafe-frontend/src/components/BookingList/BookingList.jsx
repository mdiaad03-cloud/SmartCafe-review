import Badge from "../ui/Badge";
function BookingList({ bookings = [], onCancelBooking }) {
  if (bookings.length === 0) {
    return (
      <div className="rounded-3xl bg-white border border-line p-8 text-center text-sm text-muted">
        No bookings yet.
      </div>
    );
  }
  return (
    <div className="space-y-3">
      {bookings.map((booking) => (
        <div key={booking.id} className="rounded-2xl bg-white border border-line p-4 flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-sm font-bold text-ink">
              {booking.customerName} Â· Table {booking.cafeTable ? booking.cafeTable.number : "-"}
            </p>
            <p className="text-xs text-muted">
              {booking.bookingDate} Â· {booking.startTime}â€“{booking.endTime} Â· {booking.partySize} people
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={booking.status === "CONFIRMED" ? "dark" : "light"}>
              {booking.status}
            </Badge>
            {booking.status === "CONFIRMED" && onCancelBooking && (
              <button type="button" onClick={() => onCancelBooking(booking.id)} className="text-xs font-semibold text-coral cursor-pointer">
                Cancel
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
export default BookingList;

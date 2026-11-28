import { useEffect, useState } from "react";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Section from "../components/ui/Section";
import { cancelBooking, createBooking, getAvailableTables, getBookings } from "../services/bookingService";
// Table reservation page for checking free tables, booking, and cancelling.
function BookingPage() {
  const today = new Date().toISOString().split("T")[0];
  const [status, setStatus] = useState("loading");
  const [date, setDate] = useState(today);
  const [startTime, setStartTime] = useState("18:00");
  const [endTime, setEndTime] = useState("20:00");
  const [partySize, setPartySize] = useState(2);
  const [freeTables, setFreeTables] = useState([]);
  const [selectedTableId, setSelectedTableId] = useState(null);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [bookings, setBookings] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    // Loads existing bookings on mount.
    async function loadBookings() {
      try {
        const data = await getBookings(controller.signal);
        setBookings(data);
        setStatus("success");
      } catch (err) {
        if (err.name === "CanceledError" || err.name === "AbortError") {
          return;
        }
        setErrorMessage("Could not load bookings.");
        setStatus("error");
      }
    }
    loadBookings();
    return () => controller.abort();
  }, []);
  // Searches for available tables matching the selected date, time, and party size.
  async function handleFindTables(event) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    try {
      const data = await getAvailableTables(date, startTime, endTime, Number(partySize));
      setFreeTables(data);
      setSelectedTableId(data.length > 0 ? data[0].id : null);
    } catch {
      setErrorMessage("Could not check available tables.");
    }
  }
  // Submits the confirmed table booking.
  async function handleConfirmBooking(event) {
    event.preventDefault();
    if (!selectedTableId || !customerName.trim() || !phone.trim()) {
      setErrorMessage("Please select a table and enter your name and phone.");
      return;
    }
    setErrorMessage("");
    try {
      const created = await createBooking(selectedTableId, {
        customerName: customerName.trim(),
        phone: phone.trim(),
        bookingDate: date,
        startTime,
        endTime,
        partySize: Number(partySize),
      });
      setBookings((prev) => [created, ...prev]);
      setSuccessMessage(`Table booked for ${created.customerName}.`);
      setCustomerName("");
      setPhone("");
      setFreeTables([]);
      setSelectedTableId(null);
    } catch {
      setErrorMessage("Could not confirm booking.");
    }
  }
  // Cancels a booking by id.
  async function handleCancelBooking(id) {
    try {
      const updated = await cancelBooking(id);
      setBookings((prev) => prev.map((b) => (b.id === id ? updated : b)));
    } catch {
      setErrorMessage("Could not cancel booking.");
    }
  }
  if (status === "loading") {
    return <div className="container py-16 text-sm text-muted">Loading bookings...</div>;
  }
  if (status === "error") {
    return <div className="container py-16 text-sm text-coral">{errorMessage}</div>;
  }
  return (
    <div className="container py-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Section title="Book a table">
        <div className="rounded-[28px] bg-white border border-line p-6 shadow-sm space-y-5">
          <form onSubmit={handleFindTables} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="booking-date" className="block text-xs font-semibold text-ink mb-1">Date</label>
              <input id="booking-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full rounded-2xl border border-line bg-cream px-3 py-2 text-sm" />
            </div>
            <div>
              <label htmlFor="booking-people" className="block text-xs font-semibold text-ink mb-1">People</label>
              <input id="booking-people" type="number" min="1" value={partySize} onChange={(e) => setPartySize(e.target.value)} className="w-full rounded-2xl border border-line bg-cream px-3 py-2 text-sm" />
            </div>
            <div>
              <label htmlFor="booking-start" className="block text-xs font-semibold text-ink mb-1">From</label>
              <input id="booking-start" type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="w-full rounded-2xl border border-line bg-cream px-3 py-2 text-sm" />
            </div>
            <div>
              <label htmlFor="booking-end" className="block text-xs font-semibold text-ink mb-1">To</label>
              <input id="booking-end" type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} className="w-full rounded-2xl border border-line bg-cream px-3 py-2 text-sm" />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" variant="dark" className="w-full py-2.5">
                Find free tables
              </Button>
            </div>
          </form>
          {freeTables.length > 0 && (
            <form onSubmit={handleConfirmBooking} className="space-y-3 pt-4 border-t border-dashed border-line">
              <p className="text-xs font-bold text-ink">Select a free table</p>
              <div className="flex flex-wrap gap-2">
                {freeTables.map((table) => (
                  <button
                    key={table.id}
                    type="button"
                    onClick={() => setSelectedTableId(table.id)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold border cursor-pointer ${selectedTableId === table.id ? "bg-ink text-white border-ink" : "bg-cream text-ink border-line"}`}
                  >
                    Table {table.number} ({table.seats} seats)
                  </button>
                ))}
              </div>
              <input type="text" placeholder="Your name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="w-full rounded-2xl border border-line bg-cream px-4 py-2.5 text-sm" />
              <input type="tel" placeholder="Phone number" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-2xl border border-line bg-cream px-4 py-2.5 text-sm" />
              <Button type="submit" variant="primary" className="w-full">
                Confirm booking
              </Button>
            </form>
          )}
          {errorMessage && <p className="text-xs text-coral">{errorMessage}</p>}
          {successMessage && <p className="text-xs font-semibold text-emerald-700">{successMessage}</p>}
        </div>
      </Section>
      <Section title="Recent bookings">
        {bookings.length === 0 ? (
          <div className="rounded-3xl bg-white border border-line p-8 text-center text-sm text-muted">
            No bookings yet.
          </div>
        ) : (
          <div className="space-y-3">
            {bookings.map((booking) => (
              <div key={booking.id} className="rounded-2xl bg-white border border-line p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-sm font-bold text-ink">
                    {booking.customerName} · Table {booking.cafeTable?.number || "-"}
                  </p>
                  <p className="text-xs text-muted">
                    {booking.bookingDate} · {booking.startTime}–{booking.endTime} · {booking.partySize} people
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={booking.status === "CONFIRMED" ? "dark" : "light"}>
                    {booking.status}
                  </Badge>
                  {booking.status === "CONFIRMED" && (
                    <button type="button" onClick={() => handleCancelBooking(booking.id)} className="text-xs font-semibold text-coral cursor-pointer">
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>
    </div>
  );
}
export default BookingPage;

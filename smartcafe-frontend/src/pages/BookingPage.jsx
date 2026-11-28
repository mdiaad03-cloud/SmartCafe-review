import { useEffect, useState } from "react";
import BookingForm from "../components/BookingForm/BookingForm";
import BookingList from "../components/BookingList/BookingList";
import Section from "../components/ui/Section";
import { cancelBooking, createBooking, getAvailableTables, getBookings } from "../services/bookingService";
function BookingPage() {
  const [status, setStatus] = useState("loading");
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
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
    async function loadBookings() {
      try {
        const data = await getBookings();
        setBookings(data);
        setStatus("success");
      } catch {
        setErrorMessage("Could not load bookings.");
        setStatus("error");
      }
    }
    loadBookings();
  }, []);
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
        <BookingForm
          date={date}
          onDateChange={setDate}
          partySize={partySize}
          onPartySizeChange={setPartySize}
          startTime={startTime}
          onStartTimeChange={setStartTime}
          endTime={endTime}
          onEndTimeChange={setEndTime}
          freeTables={freeTables}
          selectedTableId={selectedTableId}
          onSelectTable={setSelectedTableId}
          customerName={customerName}
          onCustomerNameChange={setCustomerName}
          phone={phone}
          onPhoneChange={setPhone}
          onFindTables={handleFindTables}
          onConfirmBooking={handleConfirmBooking}
          errorMessage={errorMessage}
          successMessage={successMessage}
        />
      </Section>
      <Section title="Recent bookings">
        <BookingList bookings={bookings} onCancelBooking={handleCancelBooking} />
      </Section>
    </div>
  );
}
export default BookingPage;

import Button from "../ui/Button";
function BookingForm({
  date,
  onDateChange,
  partySize,
  onPartySizeChange,
  startTime,
  onStartTimeChange,
  endTime,
  onEndTimeChange,
  freeTables,
  selectedTableId,
  onSelectTable,
  customerName,
  onCustomerNameChange,
  phone,
  onPhoneChange,
  onFindTables,
  onConfirmBooking,
  errorMessage,
  successMessage,
}) {
  return (
    <div className="rounded-[28px] bg-white border border-line p-6 shadow-sm space-y-5">
      <form onSubmit={onFindTables} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="booking-date" className="block text-xs font-semibold text-ink mb-1">Date</label>
          <input id="booking-date" type="date" value={date} onChange={(e) => onDateChange(e.target.value)} className="w-full rounded-2xl border border-line bg-cream px-3 py-2 text-sm" />
        </div>
        <div>
          <label htmlFor="booking-people" className="block text-xs font-semibold text-ink mb-1">People</label>
          <input id="booking-people" type="number" min="1" value={partySize} onChange={(e) => onPartySizeChange(e.target.value)} className="w-full rounded-2xl border border-line bg-cream px-3 py-2 text-sm" />
        </div>
        <div>
          <label htmlFor="booking-start" className="block text-xs font-semibold text-ink mb-1">From</label>
          <input id="booking-start" type="time" value={startTime} onChange={(e) => onStartTimeChange(e.target.value)} className="w-full rounded-2xl border border-line bg-cream px-3 py-2 text-sm" />
        </div>
        <div>
          <label htmlFor="booking-end" className="block text-xs font-semibold text-ink mb-1">To</label>
          <input id="booking-end" type="time" value={endTime} onChange={(e) => onEndTimeChange(e.target.value)} className="w-full rounded-2xl border border-line bg-cream px-3 py-2 text-sm" />
        </div>
        <div className="sm:col-span-2">
          <Button type="submit" variant="dark" className="w-full py-2.5">
            Find free tables
          </Button>
        </div>
      </form>
      {freeTables.length > 0 && (
        <form onSubmit={onConfirmBooking} className="space-y-3 pt-4 border-t border-dashed border-line">
          <p className="text-xs font-bold text-ink">Select a free table</p>
          <div className="flex flex-wrap gap-2">
            {freeTables.map((table) => (
              <button
                key={table.id}
                type="button"
                onClick={() => onSelectTable(table.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold border cursor-pointer ${selectedTableId === table.id ? "bg-ink text-white border-ink" : "bg-cream text-ink border-line"}`}
              >
                Table {table.number} ({table.seats} seats)
              </button>
            ))}
          </div>
          <input type="text" placeholder="Your name" value={customerName} onChange={(e) => onCustomerNameChange(e.target.value)} className="w-full rounded-2xl border border-line bg-cream px-4 py-2.5 text-sm" />
          <input type="tel" placeholder="Phone number" value={phone} onChange={(e) => onPhoneChange(e.target.value)} className="w-full rounded-2xl border border-line bg-cream px-4 py-2.5 text-sm" />
          <Button type="submit" variant="primary" className="w-full">
            Confirm booking
          </Button>
        </form>
      )}
      {errorMessage && <p className="text-xs text-coral">{errorMessage}</p>}
      {successMessage && <p className="text-xs font-semibold text-emerald-700">{successMessage}</p>}
    </div>
  );
}
export default BookingForm;

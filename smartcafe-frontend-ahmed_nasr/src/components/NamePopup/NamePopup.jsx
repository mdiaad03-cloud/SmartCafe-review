import { useState } from "react";
import Button from "../ui/Button";
// Small popup asking the customer for their name before adding to the shared cart.
function NamePopup({ isOpen, onSave, onClose }) {
  const [name, setName] = useState("");
  if (!isOpen) {
    return null;
  }
  // Submits a non-empty customer name.
  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim()) {
      return;
    }
    onSave(name.trim());
    setName("");
  }
  return (
    <div className="fixed inset-0 z-50 bg-ink/40 flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-[28px] bg-white border border-line p-6 shadow-xl">
        <h3 className="font-display text-xl font-extrabold text-ink mb-1">Your name</h3>
        <p className="text-xs text-muted mb-4">So everyone at the table knows whose drink is whose.</p>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Mohamed"
          autoFocus
          className="w-full rounded-2xl border border-line bg-cream px-4 py-2.5 text-sm text-ink outline-none focus:border-ink mb-4"
        />
        <div className="flex items-center justify-end gap-2">
          <button type="button" onClick={onClose} className="text-xs font-medium text-muted px-3 py-2 cursor-pointer">
            Cancel
          </button>
          <Button type="submit" variant="primary" className="px-5 py-2.5 text-xs">
            Save name
          </Button>
        </div>
      </form>
    </div>
  );
}
export default NamePopup;

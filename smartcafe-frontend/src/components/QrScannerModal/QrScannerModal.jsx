import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import jsQR from "jsqr";
import { getTables } from "../../services/tableService";
import Button from "../ui/Button";
function QrScannerModal({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [tables, setTables] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  useEffect(() => {
    if (!isOpen) {
      return;
    }
    async function loadTables() {
      try {
        const data = await getTables();
        setTables(data);
      } catch {
        setErrorMessage("Could not load tables.");
      }
    }
    loadTables();
  }, [isOpen]);
  if (!isOpen) {
    return null;
  }
  function handleFileChange(event) {
    const file = event.target.files ? event.target.files[0] : null;
    if (!file) {
      return;
    }
    setErrorMessage("");
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const decoded = jsQR(imageData.data, imageData.width, imageData.height);
        if (!decoded || !decoded.data) {
          setErrorMessage("Could not read a QR code from that image.");
          return;
        }
        const parts = decoded.data.split("/table/");
        const token = parts.length > 1 ? parts[1].trim() : decoded.data.trim();
        onClose();
        navigate(`/table/${token}`);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }
  function handlePickTable(qrToken) {
    onClose();
    navigate(`/table/${qrToken}`);
  }
  return (
    <div className="fixed inset-0 z-50 bg-ink/40 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-[28px] bg-white border border-line p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-extrabold text-ink">Scan Table QR</h3>
          <button type="button" onClick={onClose} className="text-xs font-semibold text-muted cursor-pointer">
            Close ✕
          </button>
        </div>
        <p className="text-xs text-muted">Take a photo or upload a table QR image, or pick a table directly.</p>
        <label className="block w-full text-center rounded-full bg-coral text-white text-xs font-semibold px-5 py-3 cursor-pointer hover:opacity-95">
          Scan / Upload QR Image
          <input type="file" accept="image/*" capture="environment" onChange={handleFileChange} className="hidden" />
        </label>
        {errorMessage && <p className="text-xs text-coral">{errorMessage}</p>}
        <div className="pt-3 border-t border-dashed border-line">
          <p className="text-xs font-bold text-ink mb-2">Or select a table</p>
          <div className="grid grid-cols-2 gap-2">
            {tables.map((table) => {
              const label = table.number > 0 ? table.number : table.id;
              return (
                <Button key={table.id} variant="dark" onClick={() => handlePickTable(table.qrToken)} className="text-xs py-2">
                  Table {label}
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
export default QrScannerModal;

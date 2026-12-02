import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import jsQR from "jsqr";
import { getTableByToken, getTables } from "../../services/tableService";
import Button from "../ui/Button";
function extractQrToken(rawValue) {
  const trimmed = rawValue.trim();
  const parts = trimmed.split("/table/");
  if (parts.length > 1) {
    return parts[1].split(/[?#]/)[0].trim();
  }
  return trimmed;
}
function QrScannerModal({ isOpen, onClose }) {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [tables, setTables] = useState([]);
  const [cameraStatus, setCameraStatus] = useState("idle");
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
  useEffect(() => {
    if (!isOpen) {
      return;
    }
    let active = true;
    let stream = null;
    let frameId = null;
    async function verifyDecodedToken(rawValue) {
      const token = extractQrToken(rawValue);
      if (!token) {
        setErrorMessage("Invalid QR code.");
        return;
      }
      try {
        await getTableByToken(token);
        onClose();
        navigate(`/table/${token}`);
      } catch {
        setErrorMessage("Invalid QR code: table not found.");
      }
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      Promise.resolve().then(() => {
        if (active) {
          setCameraStatus("unavailable");
          setErrorMessage("Live camera requires HTTPS or localhost. Upload a QR image or pick a table below.");
        }
      });
      return () => {
        active = false;
      };
    }
    function scanFrame() {
      if (!active) {
        return;
      }
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (video && canvas && video.readyState === video.HAVE_ENOUGH_DATA) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const decoded = jsQR(imageData.data, imageData.width, imageData.height);
        if (decoded && decoded.data) {
          active = false;
          if (stream) {
            stream.getTracks().forEach((t) => t.stop());
          }
          verifyDecodedToken(decoded.data);
          return;
        }
      }
      frameId = requestAnimationFrame(scanFrame);
    }
    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: { ideal: "environment" } } })
      .then((mediaStream) => {
        if (!active) {
          mediaStream.getTracks().forEach((t) => t.stop());
          return;
        }
        stream = mediaStream;
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
        setErrorMessage("");
        setCameraStatus("active");
        frameId = requestAnimationFrame(scanFrame);
      })
      .catch((err) => {
        if (!active) {
          return;
        }
        setCameraStatus("error");
        if (err && (err.name === "NotAllowedError" || err.name === "PermissionDeniedError")) {
          setErrorMessage("Camera permission denied. Allow camera access or upload a QR image below.");
          return;
        }
        if (err && (err.name === "NotFoundError" || err.name === "DevicesNotFoundError")) {
          setErrorMessage("No camera found on this device. Upload a QR image or pick a table below.");
          return;
        }
        setErrorMessage("Could not start camera. Upload a QR image or pick a table below.");
      });
    return () => {
      active = false;
      if (frameId) {
        cancelAnimationFrame(frameId);
      }
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
      }
    };
  }, [isOpen, navigate, onClose]);
  if (!isOpen) {
    return null;
  }
  async function handleDecodedToken(rawValue) {
    const token = extractQrToken(rawValue);
    if (!token) {
      setErrorMessage("Invalid QR code.");
      return;
    }
    try {
      await getTableByToken(token);
      onClose();
      navigate(`/table/${token}`);
    } catch {
      setErrorMessage("Invalid QR code: table not found.");
    }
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
        handleDecodedToken(decoded.data);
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
      <div className="w-full max-w-md rounded-[28px] bg-white border border-line p-6 shadow-xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-extrabold text-ink">Scan Table QR</h3>
          <button type="button" onClick={onClose} className="min-h-[44px] px-3 text-xs font-semibold text-muted cursor-pointer">
            Close ✕
          </button>
        </div>
        {(cameraStatus === "starting" || cameraStatus === "active") && (
          <div className="overflow-hidden rounded-2xl bg-ink aspect-square max-h-64 mx-auto">
            <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
          </div>
        )}
        <canvas ref={canvasRef} className="hidden" />
        <p className="text-xs text-muted">Point your camera at a table QR code, upload an image, or pick a table.</p>
        <label className="flex items-center justify-center w-full min-h-[44px] rounded-full bg-coral text-white text-xs font-semibold px-5 cursor-pointer hover:opacity-95">
          Upload QR Image
          <input type="file" accept="image/*" capture="environment" onChange={handleFileChange} className="hidden" />
        </label>
        {errorMessage && <p className="text-xs text-coral font-medium">{errorMessage}</p>}
        <div className="pt-3 border-t border-dashed border-line">
          <p className="text-xs font-bold text-ink mb-2">Or select a table</p>
          <div className="grid grid-cols-2 gap-2">
            {tables.map((table) => {
              const label = table.number > 0 ? table.number : table.id;
              return (
                <Button key={table.id} variant="dark" onClick={() => handlePickTable(table.qrToken)} className="min-h-[44px] text-xs">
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

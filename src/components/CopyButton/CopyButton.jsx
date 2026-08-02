import "./CopyButton.css";
import { useState } from "react";

function CopyButton({ binary }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    if (!binary) return;
    await navigator.clipboard.writeText(binary);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <>
      <button className="copy-button" onClick={handleCopy}>
        📋 Copiar
      </button>
      {copied && (
        <p className="copy-message">✅ Código copiado al portapapeles</p>
      )}
    </>
  );
}

export default CopyButton;

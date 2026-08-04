import "./ModeToggle.css";

function ModeToggle({ mode, onToggle }) {
  return (
    <div className="mode-toggle">
      <h3>
        {mode === "textToBinary"
          ? "Texto / Número → Binario"
          : "Binario → Texto / Número"}
      </h3>

      <button className="toggle-btn" onClick={onToggle}>
        ⇄ Cambiar modo
      </button>
    </div>
  );
}

export default ModeToggle;

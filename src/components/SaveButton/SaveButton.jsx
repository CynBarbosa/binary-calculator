import "./SaveButton.css";

function SaveButton({ onSave, disabled }) {
  return (
    <button className="save-button" onClick={onSave} disabled={disabled}>
      💾 Guardar en historial
    </button>
  );
}

export default SaveButton;

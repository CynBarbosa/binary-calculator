import "./Button.css";

function Button({ onConvert }) {
  return <button onClick={onConvert}>Convertir</button>;
}

export default Button;

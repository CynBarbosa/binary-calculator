import "./InputBox.css";

function InputBox({ text, setText }) {
  return (
    <textarea
      value={text}
      onChange={(e) => setText(e.target.value)}
      placeholder="Escribe aquí..."
    ></textarea>
  );
}

export default InputBox;

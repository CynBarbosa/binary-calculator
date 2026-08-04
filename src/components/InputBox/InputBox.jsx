import "./InputBox.css";

function InputBox({ value, onChange, placeholder }) {
  return (
    <textarea
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    ></textarea>
  );
}

export default InputBox;

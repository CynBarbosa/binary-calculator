import "./app.css";
import { useState } from "react";
import Header from "./components/Header";
import InputBox from "./components/InputBox";
import Button from "./components/Button";
import ModeToggle from "./components/ModeToggle/ModeToggle";
import Result from "./components/Result";
import CopyButton from "./components/CopyButton";
import SaveButton from "./components/SaveButton";
import History from "./components/History";
import Footer from "./components/Footer";
import { textToBinary, binaryToText } from "./utils/binaryConverter";
import { useHistory } from "./hooks/useHistory";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [mode, setMode] = useState("textToBinary");
  const { history, addHistory, removeHistory } = useHistory();

  const handleConvert = () => {
    if (mode === "textToBinary") {
      setResult(textToBinary(text));
    } else {
      setResult(binaryToText(text));
    }
  };

  const handleModeChange = () => {
    setMode((prev) =>
      prev === "textToBinary" ? "binaryToText" : "textToBinary",
    );
    setText("");
    setResult("");
  };

  function handleSaveHistory() {
    if (!text.trim() || !result) return;
    addHistory({
      id: Date.now(),
      text,
      binary,
      date: new Date().toLocaleString(),
    });
  }

  return (
    <div className="app">
      <div className="calculator">
        <Header />
        <ModeToggle mode={mode} onToggle={handleModeChange} />
        <InputBox
          value={text}
          onChange={setText}
          placeholder={
            mode === "textToBinary"
              ? "Ingrese texto o números..."
              : "Ingrese código binario..."
          }
        />
        <Button onConvert={handleConvert} />
        <Result binary={result} />
        <CopyButton binary={result} />
        <SaveButton onSave={handleSaveHistory} disabled={!result} />
        <History history={history} onClear={removeHistory} />
        <Footer />
      </div>
    </div>
  );
}

export default App;

import "./app.css";
import { useState } from "react";
import Header from "./components/Header";
import InputBox from "./components/InputBox";
import Button from "./components/Button";
import Result from "./components/Result";
import Footer from "./components/Footer";
import CopyButton from "./components/CopyButton";
import SaveButton from "./components/SaveButton";
import History from "./components/History";
import { convertToBinary } from "./utils/binaryConverter";
import { useHistory } from "./hooks/useHistory";

function App() {
  const [text, setText] = useState("");
  const [binary, setBinary] = useState("");
  const { history, addHistory, removeHistory } = useHistory();

  function handleConvert() {
    if (!text.trim()) return;

    const result = convertToBinary(text);
    setBinary(result);
  }

  function handleSaveHistory() {
    if (!text.trim() || !binary) return;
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
        <InputBox text={text} setText={setText} />
        <Button onConvert={handleConvert} />
        <Result binary={binary} />
        <CopyButton binary={binary} />
        <SaveButton onSave={handleSaveHistory} disabled={!binary} />
        <History history={history} onClear={removeHistory} />
        <Footer />
      </div>
    </div>
  );
}

export default App;

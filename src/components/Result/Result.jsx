import "./Result.css";

function Result({ binary }) {
  return (
    <section className="result">
      <h2>Resultado</h2>
      <div className="binary-output">
        {binary || "El resultado aparecerá aquí..."}
      </div>
    </section>
  );
}

export default Result;

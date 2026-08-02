import "./History.css";

function History({ history, onClear }) {
  return (
    <section className="history">
      <h2>Historial</h2>
      {history.length === 0 ? (
        <p className="empty">Aún no hay conversiones.</p>
      ) : (
        history.map((item) => (
          <div key={item.id} className="history-card">
            <p>
              {item.text} = {item.binary}
            </p>
            <small>{item.date}</small>
          </div>
        ))
      )}
      {history.length > 0 && (
        <button className="clear-history" onClick={onClear}>
          Limpiar
        </button>
      )}
    </section>
  );
}

export default History;

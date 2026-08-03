import "./Header.css";

function Header() {
  return (
    <header className="header">
      <h1>Binary Calculator</h1>
      <p className="converter-info">
        ⓘ Convierte <span>números enteros</span> a binario matemático o
        <span> texto</span> a binario ASCII.
      </p>
    </header>
  );
}

export default Header;

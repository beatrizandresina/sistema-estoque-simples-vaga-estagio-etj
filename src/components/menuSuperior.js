import { Link } from "react-router-dom";

const menuSuperior = () => {
  return (
    <nav className="navbar navbar-expand-sm navbar-dark sticky-top" style={{ backgroundColor: "#FF8C00" }}>
      <div className="container">
        <Link to="/" className="navbar-brand">Sistema de Estoque</Link>
        <ul className="navbar-nav">
          <li className="nav-item">
            <Link to="/" className="nav-link">Lista</Link>
          </li>
          <li className="nav-item">
            <Link to="/incl" className="nav-link">Inclusão</Link>
          </li>
          <li className="nav-item">
            <Link to="/manut" className="nav-link">Manutenção</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default menuSuperior;
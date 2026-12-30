import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <>
      <div className="row justify-content-center align-items-center">
        <div className="col text-center bg-dark text-light py-3 mb-3 border border-dark rounded">
          <h1>GULF NEWS</h1>
        </div>
      </div>

      <ul className="nav justify-content-center">
        <li className="nav-item">
          <NavLink className="nav-link" to="/" end>
            HOME
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to="/business">
            BUSINESS
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to="/sports">
            SPORTS
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to="/entertainment">
            ENTERTAINMENT
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to="/dubai">
            DUBAI
          </NavLink>
        </li>
        <li className="nav-item">
          <a className="nav-link disabled" aria-disabled="true">
            BREAKING NEWS
          </a>
        </li>
      </ul>
    </>
  );
}

export default Navbar;
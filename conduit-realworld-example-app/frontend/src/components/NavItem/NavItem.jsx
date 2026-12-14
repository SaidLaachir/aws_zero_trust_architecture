import { NavLink } from "react-router-dom";

function NavItem({ icon, text, url, state }) {
  const activeClass = ({ isActive }) =>
    `nav-link d-flex align-items-center gap-1 ${isActive ? "active fw-semibold" : ""}`;

  return (
    <li className="nav-item">
      <NavLink className={activeClass} end to={url} state={state}>
        {icon && <i className={icon}></i>}
        <span>{text}</span>
      </NavLink>
    </li>
  );
}

export default NavItem;
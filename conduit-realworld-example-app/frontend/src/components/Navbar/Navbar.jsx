import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import NavItem from "../NavItem";
import DropdownMenu from "./DropdownMenu";

function Navbar() {
  const { isAuth } = useAuth();

  return (
    <nav className="navbar navbar-light bg-white shadow-sm border-bottom">
      <div className="container">

        <Link
          className="navbar-brand d-flex align-items-center fw-bold"
          to="/"
          style={{ color: "#005A9C", fontSize: "1.6rem" }}
        >
          <i
            className="ion-university"
            style={{ marginRight: "10px", fontSize: "1.8rem" }}
          ></i>

          UMP Scholar
        </Link>

        <ul className="nav navbar-nav pull-xs-right align-items-center">

          <NavItem
            text="Accueil"
            icon="ion-home"
            url="/"
          />

          {isAuth && (
            <>
              <NavItem
                text="Nouvelle publication"
                icon="ion-compose"
                url="/editor"
              />

              <DropdownMenu />
            </>
          )}

          {!isAuth && (
            <>
              <NavItem
                text="Connexion"
                icon="ion-log-in"
                url="/login"
              />

              <NavItem
                text="Créer un compte"
                icon="ion-person-add"
                url="/register"
              />
            </>
          )}

        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="container text-center">

      <Link
        to="/"
        className="logo-font"
        style={{
          color: "#005A9C",
          fontSize: "1.4rem",
          fontWeight: "bold",
        }}
      >
        UMP Scholar
      </Link>

      <br />

      <span className="text-muted">
        Plateforme officielle de partage des publications scientifiques,
        mémoires, PFE et PFA de l'Université Mohammed Premier - Oujda.
      </span>

      <br />

      <small className="text-muted">
        © 2026 Université Mohammed Premier. Tous droits réservés.
      </small>

    </div>
  );
}

export default Footer;
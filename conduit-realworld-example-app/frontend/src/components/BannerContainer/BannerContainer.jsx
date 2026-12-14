import { Link } from "react-router-dom";

function BannerContainer() {
  return (
    <div
      className="banner"
      style={{
        background: "linear-gradient(135deg,#005A9C,#0077CC)",
        padding: "4rem 0",
        color: "#fff",
      }}
    >
      <div className="container text-center">

        <i
          className="ion-university"
          style={{
            fontSize: "70px",
            marginBottom: "20px",
            display: "block",
          }}
        ></i>

        <h1
          className="logo-font"
          style={{
            fontSize: "3.2rem",
            fontWeight: "700",
          }}
        >
          UMP Scholar
        </h1>

        <p
          style={{
            fontSize: "1.25rem",
            marginTop: "15px",
            marginBottom: "30px",
          }}
        >
          Plateforme numérique de publication scientifique de
          l'Université Mohammed Premier d'Oujda
        </p>

        <Link
          className="btn btn-light btn-lg"
          to="/register"
        >
          Rejoindre la plateforme
        </Link>

      </div>
    </div>
  );
}

export default BannerContainer;
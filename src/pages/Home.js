import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">

      {/* HEADER */}
      <header className="header">
        <div className="header-content">
          <img src="/logo1.png" alt="logo" />

          <div className="titulo">
            <h1>EZEQUIEL MONTES</h1>
            <span>Administración 2024 - 2027</span>
          </div>

          <img src="/logo2.png" alt="logo" />
        </div>
      </header>

      {/* NAV FUNCIONAL */}
      <nav className="nav">
        <span>Inicio</span>

        <span
          onClick={() => navigate("/ayuntamiento")}
          style={{ cursor: "pointer" }}
        >
          Ayuntamiento
        </span>

        <span
        onClick={() => navigate("/dependencias")}
        style={{ cursor: "pointer" }}>
        Dependencias</span>

        <span
          onClick={() => navigate("/crear")}
          style={{ cursor: "pointer" }}
        >
          Trámites
        </span>

        <span
          onClick={() => navigate("/login")}
          style={{ cursor: "pointer" }}
        >
          Iniciar sesión
        </span>
      </nav>

      {/* HERO */}
      <section className="hero">

        {/* CAJA IZQUIERDA */}
        <div className="hero-box">
          <h2>Atención Ciudadana</h2>
          <p>Realiza tus solicitudes municipales en línea</p>

          <button onClick={() => navigate("/crear")}>
            Crear solicitud
          </button>
        </div>

        {/* CARRUSEL DERECHO */}
        <div className="carousel">
          <img src="/img1.jpg" alt="slide1" />
          <img src="/img2.jpg" alt="slide2" />
          <img src="/img3.jpg" alt="slide3" />
        </div>

      </section>

      {/* CARDS */}
      <section className="cards">

        <div className="card">
          <h3>📄 Fácil</h3>
          <p>Llena tu solicitud en minutos</p>
        </div>

        <div className="card">
          <h3>⚡ Rápido</h3>
          <p>Se envía automáticamente</p>
        </div>

        <div className="card">
          <h3>🏢 Seguimiento</h3>
          <p>El municipio la gestiona</p>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="footer">
        © 2026 Ayuntamiento de Ezequiel Montes
      </footer>

    </div>
  );
}

export default Home;
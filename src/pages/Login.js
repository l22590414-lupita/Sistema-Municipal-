import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import axios from "axios";

function Login() {

  const navigate = useNavigate();

  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");

  const iniciarSesion = async () => {

    if (!usuario || !password) {
      alert("Completa los campos");
      return;
    }

    try {

      const respuesta = await axios.post(
        "http://34.28.181.147:5000/login",
        { usuario, password }
      );

      console.log(respuesta.data);

      if (respuesta.data.success) {

        alert("Bienvenido");

        // 🔥 GUARDAR USUARIO COMPLETO
        localStorage.setItem(
          "usuario",
          JSON.stringify(respuesta.data.usuario)
        );

        // 🔥 GUARDAR ID DE DEPARTAMENTO (ESTO TE FALTABA)
        localStorage.setItem(
          "departamento_id",
          respuesta.data.usuario.id_departamento
        );

        // 🔥 GUARDAR NOMBRE DE DEPARTAMENTO
        localStorage.setItem(
          "departamento",
          respuesta.data.usuario.departamento
        );

        // 🔁 REDIRECCIÓN SEGÚN ROL
        if (respuesta.data.usuario.rol === "admin") {
          navigate("/admin");
        } else {
          navigate("/panel");
        }

      } else {
        alert("Usuario o contraseña incorrectos");
      }

    } catch (error) {
      console.log(error);
      alert("Error del servidor");
    }

  };

  return (
    <div className="login-container">

      <span
        className="link-regresar"
        onClick={() => navigate("/")}
      >
        ← Volver
      </span>

      <div className="login-box">

        <img src="/logo2.png" alt="logo" className="logo-login" />

        <h2>Sistema Municipal</h2>

        <input
          type="text"
          placeholder="Usuario"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn-login" onClick={iniciarSesion}>
          Entrar
        </button>

      </div>

    </div>
  );
}

export default Login;
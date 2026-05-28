import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";
import axios from "axios";

function Admin() {

  const navigate = useNavigate();
  const [usuarios, setUsuarios] = useState([]);

  const [nuevoUsuario, setNuevoUsuario] = useState("");

  const [nuevoPass, setNuevoPass] = useState("");

  const [nuevoDep, setNuevoDep] = useState(
    "Servicios Municipales"
  );

  const [solicitudes, setSolicitudes] = useState([]);


  useEffect(() => {

    obtenerUsuarios();

    obtenerSolicitudes();

  }, []);



  const obtenerUsuarios = async () => {

    try {

      const respuesta = await axios.get(
        "http://34.28.181.147:5000/usuarios"
      );

      setUsuarios(respuesta.data);

    } catch (error) {

      console.log(error);

    }

  };


  const crearUsuario = async () => {

    if (!nuevoUsuario || !nuevoPass) {

      alert("Completa los campos");

      return;

    }

    try {

      let id_departamento = 1;

      if (nuevoDep === "Servicios Municipales") {
        id_departamento = 1;
      }

      if (nuevoDep === "Desarrollo Urbano") {
        id_departamento = 2;
      }

      if (nuevoDep === "Presidencia") {
        id_departamento = 3;
      }

      if (nuevoDep === "Desarrollo Social") {
        id_departamento = 4;
      }

      await axios.post(
        "http://34.28.181.147:5000/usuarios",
        {
          usuario: nuevoUsuario,
          password: nuevoPass,
          rol: "usuario",
          id_departamento
        }
      );

      alert("Usuario creado");

      setNuevoUsuario("");

      setNuevoPass("");

      obtenerUsuarios();

    } catch (error) {

      console.log(error);

      alert("Error al crear usuario");

    }

  };


  const eliminarUsuario = async (id) => {

    try {

      await axios.delete(
        `http://34.28.181.147:5000/usuarios/${id}`
      );

      obtenerUsuarios();

    } catch (error) {

      console.log(error);

    }

  };


  const obtenerSolicitudes = async () => {

    try {

      const respuesta = await axios.get(
        "http://34.28.181.147:5000/solicitudes"
      );

      setSolicitudes(respuesta.data);

    } catch (error) {

      console.log(error);

    }

  };


  function cerrarSesion() {

    localStorage.removeItem("usuario");

    navigate("/login");

  }

  return (

    <div className="admin-container">

      {/* HEADER */}

      <div className="admin-header">

        <h2>Panel Administrador</h2>

        <div className="header-buttons">

          <button
            className="btn-regresar"
            onClick={() => navigate("/")}
          >
            ⬅ Inicio
          </button>

          <button
            className="btn-logout"
            onClick={cerrarSesion}
          >
            Cerrar sesión
          </button>

        </div>

      </div>

      {/* CONTENIDO */}

      <div className="admin-content">

        {/* CREAR USUARIO */}

        <div className="card">

          <h3>Crear Usuario</h3>

          <input
            placeholder="Usuario"
            value={nuevoUsuario}
            onChange={(e) =>
              setNuevoUsuario(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={nuevoPass}
            onChange={(e) =>
              setNuevoPass(e.target.value)
            }
          />

          <select
            value={nuevoDep}
            onChange={(e) =>
              setNuevoDep(e.target.value)
            }
          >

            <option>
              Desarrollo Social
            </option>

            <option>
              Servicios Municipales
            </option>

            <option>
              Desarrollo Urbano
            </option>

            <option>
              Presidencia
            </option>

          </select>

          <button
            className="btn-crear"
            onClick={crearUsuario}
          >
            Crear Usuario
          </button>

        </div>

        {/* TABLA USUARIOS */}

        <div className="card">

          <h3>Usuarios Registrados</h3>

          <table>

            <thead>

              <tr>
                <th>Usuario</th>
                <th>Departamento</th>
                <th>Acción</th>
              </tr>

            </thead>

            <tbody>

              {usuarios.map((u) => (

                <tr key={u.id_usuario}>

                  <td>{u.usuario}</td>

                  <td>
                    {u.nombre_departamento}
                  </td>

                  <td>

                    <button
                      className="btn-delete"
                      onClick={() =>
                        eliminarUsuario(u.id_usuario)
                      }
                    >
                      Eliminar
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* TABLA SOLICITUDES */}

        <div className="card">

          <h3>Solicitudes</h3>

          <table>

            <thead>

              <tr>
                <th>Folio</th>
                <th>Tipo</th>
                <th>Descripción</th>
                <th>Departamento</th>
                <th>Estado</th>
              </tr>

            </thead>

            <tbody>

              {solicitudes.map((solicitud) => (

                <tr key={solicitud.id_solicitud}>

                  <td>{solicitud.folio}</td>

                  <td>{solicitud.tipo}</td>

                  <td>
                    {solicitud.descripcion}
                  </td>

                  <td>
                    {solicitud.nombre_departamento}
                  </td>

                  <td>{solicitud.estado}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default Admin;
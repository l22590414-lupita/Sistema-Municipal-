import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { generarOficioPDF } from "../pages/generarOficioPDF";
import "./PanelDepartamento.css";

function PanelDepartamento() {

  const navigate = useNavigate();

  const [solicitudes, setSolicitudes] = useState([]);
  const [seleccionada, setSeleccionada] = useState(null);
  const [nuevoEstado, setNuevoEstado] = useState("");

  const departamentoId = localStorage.getItem("departamento_id");
  const departamentoNombre = localStorage.getItem("departamento");

  useEffect(() => {
    cargarSolicitudes();
  }, []);

  function cargarSolicitudes() {
    axios
      .get(`http://34.28.181.147:5000/solicitudes/departamento/${departamentoId}`)
      .then(res => setSolicitudes(res.data))
      .catch(err => console.log(err));
  }

  function cerrarSesion() {
    localStorage.removeItem("usuario");
    localStorage.removeItem("departamento");
    localStorage.removeItem("departamento_id");
    navigate("/login");
  }

  function cambiarEstado() {
    if (!seleccionada || !nuevoEstado) return;

    axios.put(`http://34.28.181.147:5000/solicitudes/estado/${seleccionada.id_solicitud}`, {
      estado: nuevoEstado
    }).then(() => {
      cargarSolicitudes();
      setSeleccionada(null);
      setNuevoEstado("");
    });
  }

  function reasignarDepartamento(nuevoDepId) {
    if (!seleccionada) return;

    axios.put(`http://34.28.181.147:5000/solicitudes/departamento/${seleccionada.id_solicitud}`, {
      id_departamento: nuevoDepId,
      derivadaDe: departamentoId
    }).then(() => {
      cargarSolicitudes();
      setSeleccionada(null);
    });
  }
  function eliminarSolicitud(id) {

    if (!window.confirm("¿Seguro que quieres eliminar esta solicitud?")) return;

    axios.delete(`34.28.181.147:5000/solicitudes/${id}`)
      .then(() => {
        cargarSolicitudes(); // recarga tabla
      })
      .catch(err => console.log(err));

  }
  return (
    <div className="panel-container">

      <div className="panel-header">
        <h3>{departamentoNombre}</h3>

        <div>
          <button onClick={() => navigate("/")}>Inicio</button>
          <button onClick={cerrarSesion}>Cerrar sesión</button>
        </div>
      </div>

      <div className="panel-content">

        <table>
          <thead>
            <tr>
              <th>Folio</th>
              <th>Tipo</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {solicitudes.map(s => (
              <tr key={s.id_solicitud}>
                <td>{s.folio}</td>
                <td>{s.tipo}</td>
                <td>{s.estado}</td>
                <td>
                  <button onClick={() => setSeleccionada(s)}>Ver</button>
                  <button onClick={() => generarOficioPDF(s)}>PDF</button>
                    {/* 🔴 AQUÍ VA EL BOTÓN BORRAR */}
                  <button onClick={() => eliminarSolicitud(s.id_solicitud)}>Eliminar</button>   
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

      {seleccionada && (
        <div className="modal">
          <div className="modal-content">

            <h3>Detalle</h3>
            <p><b>Folio:</b> {seleccionada.folio}</p>
            <p><b>Descripción:</b> {seleccionada.descripcion}</p>
            <p><b>Estado:</b> {seleccionada.estado}</p>

            <h4>Cambiar estado</h4>
            <select onChange={(e) => setNuevoEstado(e.target.value)}>
              <option value="">Seleccionar</option>
              <option value="Pendiente">Pendiente</option>
              <option value="En proceso">En proceso</option>
              <option value="Finalizado">Finalizado</option>
            </select>

            <button onClick={cambiarEstado}>
              Guardar estado
            </button>

            <h4>Reasignar departamento</h4>
            <select onChange={(e) => reasignarDepartamento(e.target.value)}>
              <option value="">Seleccionar</option>
              <option value="2">Servicios Municipales</option>
              <option value="3">Desarrollo Urbano</option>
              <option value="4">Presidencia</option>
            </select>

            <button onClick={() => setSeleccionada(null)}>
              Cerrar
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default PanelDepartamento;
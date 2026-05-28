import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CrearSolicitud.css";
import axios from "axios";
import { generarSolicitudCiudadanoPDF } from "../pages/generarSolicitudCiudadanoPDF";

function CrearSolicitud() {

  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [tipo, setTipo] = useState("");
  const [direccion, setDireccion] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [mensaje, setMensaje] = useState("");

  function generarFolio() {
    const numero = Math.floor(Math.random() * 10000);
    return "SOL-2026-" + String(numero).padStart(4, "0");
  }

  const enviar = async (e) => {
    e.preventDefault();

    const folio = generarFolio();

    try {

      // 🟢 CREAR CIUDADANO
      const ciudadano = await axios.post(
        "http://34.28.181.147:5000/ciudadanos",
        {
          nombre,
          telefono,
          direccion
        }
      );

      const id_ciudadano = ciudadano.data.id_ciudadano;

      // 🟢 CREAR SOLICITUD (SIN id_departamento)
      await axios.post(
        "http://34.28.181.147:5000/solicitudes",
        {
          folio,
          tipo,
          descripcion,
          estado: "Pendiente",
          id_ciudadano
        }
      );

      // 🟢 PDF
      generarSolicitudCiudadanoPDF({
        folio,
        nombre,
        telefono,
        tipo,
        direccion,
        descripcion,
        estado: "Pendiente"
      });

      setMensaje(`Solicitud enviada ✔ Folio: ${folio}`);

      // LIMPIAR
      setNombre("");
      setTelefono("");
      setTipo("");
      setDireccion("");
      setDescripcion("");

    } catch (error) {
      console.log(error);
      alert("Error al guardar la solicitud");
    }
  };

  return (
    <div className="solicitud-container">

      <div className="solicitud-header">
        <button onClick={() => navigate("/")}>Inicio</button>
        <h3>Crear Solicitud</h3>
        <button onClick={() => navigate("/login")}>Login</button>
      </div>

      <div className="form-box">

        <h2>Atención Ciudadana</h2>

        <form onSubmit={enviar}>

          <input
            placeholder="Nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />

          <input
            placeholder="Teléfono"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            required
          />

          <input
            placeholder="Dirección"
            value={direccion}
            onChange={(e) => setDireccion(e.target.value)}
            required
          />

<select value={tipo} onChange={(e) => setTipo(e.target.value)} required>

  <option value="">Tipo de solicitud</option>

  {/* Servicios Municipales */}
  <option value="agua">Agua</option>
  <option value="basura">Basura</option>
  <option value="luz">Luz</option>
  <option value="bache">Bache</option>
  <option value="alcantarillado">Alcantarillado</option>
  <option value="alumbrado">Alumbrado</option>

  {/* Desarrollo Urbano */}
  <option value="construccion">Construcción</option>
  <option value="uso_suelo">Uso de suelo</option>
  <option value="licencia">Licencia</option>
  <option value="obra">Obra</option>
  <option value="permiso">Permiso</option>

  {/* Desarrollo Social */}
  <option value="apoyo">Apoyo</option>
  <option value="beca">Beca</option>
  <option value="ayuda">Ayuda</option>
  <option value="programa_social">Programa social</option>

  {/* Presidencia */}
  <option value="queja">Queja</option>
  <option value="reporte_general">Reporte general</option>
  <option value="audiencia">Audiencia</option>
  <option value="otro">Otro</option>

</select>

          <textarea
            placeholder="Descripción"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            required
          />

          <button type="submit">Enviar</button>

        </form>

        {mensaje && (
          <div className="success">{mensaje}</div>
        )}

      </div>
    </div>
  );
}

export default CrearSolicitud;
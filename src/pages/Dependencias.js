import "./Dependencias.css";

function Dependencias() {

  const dependencias = [
    {
      nombre: "Servicios Municipales",
      descripcion:
        "Atiende servicios públicos como agua potable, recolección de basura, alumbrado público y mantenimiento urbano."
    },
    {
      nombre: "Desarrollo Urbano",
      descripcion:
        "Encargado de obras públicas, infraestructura, pavimentación, construcción y planeación urbana."
    },
    {
      nombre: "Desarrollo Social",
      descripcion:
        "Promueve programas sociales, apoyos comunitarios y atención a grupos vulnerables."
    },
    {
      nombre: "Presidencia Municipal",
      descripcion:
        "Coordina las actividades administrativas y la atención general a la ciudadanía."
    }
  ];

  return (
    <div className="dep-container">

      {/* HEADER */}
      <div className="dep-header">
        <h2>🏢 Dependencias Municipales</h2>
        <p>Organización del Gobierno Municipal de Ezequiel Montes</p>
      </div>

      {/* TARJETAS */}
      <div className="dep-grid">

        {dependencias.map((dep, index) => (
          <div className="dep-card" key={index}>

            <h3>{dep.nombre}</h3>

            <p>{dep.descripcion}</p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Dependencias;
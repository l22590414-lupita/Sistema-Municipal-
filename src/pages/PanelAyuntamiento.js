import "./PanelAyuntamiento.css";

function PanelAyuntamiento() {

  return (
    <div className="ayto-container">

      {/* HEADER */}
      <div className="ayto-header">
        <h2>🏛️ Ayuntamiento de Ezequiel Montes</h2>
        <p>Administración 2024 - 2027</p>
      </div>

      {/* HISTORIA */}
      <div className="ayto-section">

        <h3>📜 Historia del Municipio</h3>

        <p>
          Ezequiel Montes es un municipio del estado de Querétaro, México,
          reconocido por su riqueza cultural, tradiciones y desarrollo turístico.
          Su nombre honra al político liberal Ezequiel Montes Ledesma.
        </p>

        <p>
          A lo largo de los años, el municipio ha destacado por su crecimiento
          en actividades económicas como la vitivinicultura, la ganadería y el turismo,
          especialmente en zonas como Bernal y sus alrededores.
        </p>

      </div>

      {/* IMAGENES */}
      <div className="ayto-gallery">

        <img src="/ayto1.jpg" alt="municipio 1" />
        <img src="/ayto2.jpg" alt="municipio 2" />
        <img src="/ayto3.jpg" alt="municipio 3" />

      </div>

      {/* MISIÓN Y VISIÓN */}
      <div className="ayto-section">

        <h3>🎯 Misión</h3>
        <p>
          Brindar servicios públicos eficientes, transparentes y cercanos a la ciudadanía,
          promoviendo el desarrollo integral del municipio.
        </p>

        <h3>👁️ Visión</h3>
        <p>
          Ser un gobierno moderno, digital y eficiente, que mejore la calidad de vida
          de los habitantes de Ezequiel Montes.
        </p>

      </div>

    </div>
  );
}

export default PanelAyuntamiento;
import { BrowserRouter, Routes, Route } from "react-router-dom";

// IMPORTAR PÁGINAS
import Home from "./pages/Home";
import CrearSolicitud from "./pages/CrearSolicitud";
import Login from "./pages/Login";
import PanelDepartamento from "./pages/PanelDepartamento";
import Admin from "./pages/Admin";
import PanelAyuntamiento from "./pages/PanelAyuntamiento";
import Dependencias from "./pages/Dependencias";
function App() {
  return (
    <BrowserRouter>

      <Routes>
        <Route path="/dependencias" element={<Dependencias />} />

        {/* 🏠 Página principal */}
        <Route path="/" element={<Home />} />

        {/* 🧾 Crear solicitud */}
        <Route path="/crear" element={<CrearSolicitud />} />

        {/* 🔐 Login */}
        <Route path="/login" element={<Login />} />

        {/* 🏢 Panel departamentos */}
        <Route path="/panel" element={<PanelDepartamento />} />

        {/* ⚙️ Administrador */}
        <Route path="/admin" element={<Admin />} />
        <Route path="/ayuntamiento" element={<PanelAyuntamiento />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
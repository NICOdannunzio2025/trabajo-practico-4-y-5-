import { Routes, Route, Link } from "react-router-dom";
import Home from "./componentes/home/HOME.jsx";
import CreatePage from "./componentes/crearTareasPage/CREARTAREASPAGE.jsx"
import TareasPage from "./componentes/tareasPage/TAREAPAGE.jsx";

export default function App() {
  return (
    <div>
      {/* Menú de navegación */}
      <nav>
        <Link to="/">home</Link> |{" "}
        <Link to="/CreatePage">crear</Link> |{" "}
        <Link to="/TareasPage">tareas</Link>
      </nav>

      {/* Definición de rutas */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/CreatePage" element={<CreatePage />} />
        <Route path="/TareasPage" element={<TareasPage />} />
      </Routes>
    </div>
  );
}

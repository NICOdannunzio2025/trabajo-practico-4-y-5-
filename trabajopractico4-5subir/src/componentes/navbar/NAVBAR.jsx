const Navbar = () => {
  return (
    <nav className="bg-gray-800 p-4 text-white shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-xl font-bold">Gestor de Tareas</div>
        <div className="space-x-4">
          <Link to="/" className="hover:text-gray-300 transition-colors duration-200">Inicio</Link>
          <Link to="/tareas" className="hover:text-gray-300 transition-colors duration-200">Ver Tareas</Link>
          <Link to="/crear" className="hover:text-gray-300 transition-colors duration-200">Crear Tarea</Link>
        </div>
      </div>
    </nav>
  );
}; import { Link } from "react-router-dom";
export default Navbar;

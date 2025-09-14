import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  useEffect(() => {
    document.title = "Inicio | Gestor de Tareas";
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-gray-100 min-h-screen">
      <div className="text-center bg-white p-10 rounded-xl shadow-xl max-w-lg w-full">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
          Bienvenido al Gestor de Tareas
        </h1>
        <p className="text-gray-600 mb-6 text-lg">
          Una aplicación simple para organizar tus tareas diarias.
        </p>
        <Link to="/tareas" className="inline-block bg-blue-600 text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:bg-blue-700 transition-transform duration-200 transform hover:scale-105">
          Ver Tareas
        </Link>
      </div>
    </div>
  ); 
};

export default HomePage;
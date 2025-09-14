import React, { useState, useEffect } from 'react';

const TareasPage = ({ tasks }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.title = "Lista de Tareas | Gestor de Tareas";
    // Simulate data loading from an API
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-lg font-medium text-gray-600">Cargando tareas...</div>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Lista de Tareas</h1>
        {tasks.length === 0 ? (
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <p className="text-gray-500 text-lg">No hay tareas. ¡Crea una nueva para empezar!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tasks.map((task, index) => (
              <div key={index} className="p-6 bg-white rounded-xl shadow-lg border-l-4 border-blue-500">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">{task.title}</h2>
                <p className="text-gray-600">{task.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  ); 
};

export default TareasPage;
// src/pages/especialistas/Especialistas.jsx

import { useState } from "react";

export default function Especialistas() {
  // Lista de especialistas (puedes reemplazarla luego con datos reales)
  const [especialistas] = useState([
    { id: 1, nombre: "Dr. Juan Martínez", especialidad: "Medicina General", disponible: true },
    { id: 2, nombre: "Dra. Laura Gómez", especialidad: "Odontología", disponible: false },
    { id: 3, nombre: "Dr. Pedro Ramírez", especialidad: "Pediatría", disponible: true },
    { id: 4, nombre: "Dra. Sofía Herrera", especialidad: "Dermatología", disponible: true },
  ]);

  const [filtro, setFiltro] = useState("");

  const especialistasFiltrados = especialistas.filter((esp) =>
    esp.especialidad.toLowerCase().includes(filtro.toLowerCase()) ||
    esp.nombre.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4 text-blue-600">Especialistas</h2>

      {/* Filtro */}
      <input
        type="text"
        placeholder="Buscar por nombre o especialidad…"
        className="w-full p-2 border rounded mb-4"
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
      />

      {/* Tarjetas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {especialistasFiltrados.map((esp) => (
          <div key={esp.id} className="bg-white shadow rounded-lg p-4 border hover:shadow-md">
            <h3 className="text-lg font-semibold">{esp.nombre}</h3>
            <p className="text-gray-600">{esp.especialidad}</p>

            <span
              className={`mt-2 inline-block px-3 py-1 text-xs rounded-full ${
                esp.disponible ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
              }`}
            >
              {esp.disponible ? "Disponible" : "No disponible"}
            </span>

            <button
              disabled={!esp.disponible}
              className={`w-full mt-4 py-2 rounded text-white font-medium transition ${
                esp.disponible ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              Agendar con este especialista
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

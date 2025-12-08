// src/components/mis-citas/FiltroCitas.jsx
import { useState } from "react";

export default function FiltroCitas({ onFilter }) {
  const [especialista, setEspecialista] = useState("");
  const [fecha, setFecha] = useState("");
  const [estado, setEstado] = useState("");

  const aplicarFiltro = () => {
    onFilter({ especialista, fecha, estado });
  };

  return (
    <div className="bg-white p-4 rounded shadow mb-4">
      <h3 className="text-lg font-bold mb-3">Filtrar Citas</h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* Especialista */}
        <div>
          <label className="block text-sm font-semibold">Especialista</label>
          <input
            type="text"
            value={especialista}
            onChange={(e) => setEspecialista(e.target.value)}
            placeholder="Nombre del especialista"
            className="border p-2 w-full rounded"
          />
        </div>

        {/* Fecha */}
        <div>
          <label className="block text-sm font-semibold">Fecha</label>
          <input
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            className="border p-2 w-full rounded"
          />
        </div>

        {/* Estado */}
        <div>
          <label className="block text-sm font-semibold">Estado</label>
          <select
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            className="border p-2 w-full rounded"
          >
            <option value="">Todos</option>
            <option value="pendiente">Pendiente</option>
            <option value="confirmada">Confirmada</option>
            <option value="cancelada">Cancelada</option>
          </select>
        </div>
      </div>

      <button
        onClick={aplicarFiltro}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Aplicar Filtro
      </button>
    </div>
  );
}

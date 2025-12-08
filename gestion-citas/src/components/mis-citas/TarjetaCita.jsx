// src/components/mis-citas/TarjetaCita.jsx

export default function TarjetaCita({ cita, onCancel }) {
    return (
      <div className="bg-white p-4 rounded shadow mb-3 border">
        <h3 className="text-xl font-bold text-blue-600">{cita.especialista}</h3>
  
        <p><strong>Fecha:</strong> {cita.fecha}</p>
        <p><strong>Hora:</strong> {cita.hora}</p>
        <p><strong>Motivo:</strong> {cita.motivo}</p>
        <p>
          <strong>Estado:</strong>{" "}
          <span
            className={
              cita.estado === "pendiente"
                ? "text-yellow-600"
                : cita.estado === "confirmada"
                ? "text-green-600"
                : "text-red-600"
            }
          >
            {cita.estado}
          </span>
        </p>
  
        <button
          onClick={() => onCancel(cita.id)}
          className="mt-3 bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700"
        >
          Cancelar Cita
        </button>
      </div>
    );
  }
  
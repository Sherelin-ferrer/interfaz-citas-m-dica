import { useState } from "react";
import FiltroCitas from "../../components/mis-citas/FiltroCitas";
import TarjetaCita from "../../components/mis-citas/TarjetaCita";

export default function MisCitas() {
  const [citas, setCitas] = useState([
    {
      id: 1,
      especialista: "Dra. Camila López",
      fecha: "2025-01-10",
      hora: "10:00 AM",
      motivo: "Control general",
      estado: "pendiente",
    },
    {
      id: 2,
      especialista: "Dr. Andrés Morales",
      fecha: "2025-01-12",
      hora: "3:00 PM",
      motivo: "Dolor lumbar",
      estado: "confirmada",
    },
  ]);

  const filtrar = (filtro) => {
    console.log("Filtro aplicado:", filtro);
  };

  const cancelarCita = (id) => {
    setCitas(citas.filter((c) => c.id !== id));
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Mis Citas</h2>

      <FiltroCitas onFilter={filtrar} />

      {citas.map((cita) => (
        <TarjetaCita 
          key={cita.id} 
          cita={cita} 
          onCancel={cancelarCita} 
        />
      ))}
    </div>
  );
}

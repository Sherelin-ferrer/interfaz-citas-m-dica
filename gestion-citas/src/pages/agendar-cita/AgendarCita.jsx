import FormularioCita from "../../components/agendar-cita/FormularioCita";

const AgendarCita = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Agendar Cita</h1>
      <p className="text-gray-600 mb-6">
        Completa los siguientes datos para agendar tu cita.
      </p>

      <FormularioCita />
    </div>
  );
};

export default AgendarCita;

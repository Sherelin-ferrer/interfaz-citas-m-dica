import { useState } from "react";

const especialidades = [
  "Medicina General",
  "Odontología",
  "Nutrición",
  "Pediatría",
  "Ginecología",
];

const doctores = {
  "Medicina General": ["Dr. López", "Dra. Martínez"],
  Odontología: ["Dr. Herrera", "Dra. Pineda"],
  Nutrición: ["Dra. Camacho"],
  Pediatría: ["Dr. Núñez"],
  Ginecología: ["Dra. Salas"],
};

const horas = ["08:00 AM", "09:00 AM", "10:00 AM", "02:00 PM", "04:00 PM"];

const FormularioCita = () => {
  const [form, setForm] = useState({
    especialidad: "",
    doctor: "",
    fecha: "",
    hora: "",
  });

  const onChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const enviar = (e) => {
    e.preventDefault();

    console.log("Cita agendada", form);
    alert("Cita agendada (solo frontend)");
  };

  return (
    <form
      onSubmit={enviar}
      className="bg-white shadow rounded p-6 max-w-xl w-full"
    >
      {/* Especialidad */}
      <label className="font-semibold">Especialidad</label>
      <select
        name="especialidad"
        value={form.especialidad}
        onChange={onChange}
        className="w-full border rounded p-2 mb-4"
      >
        <option value="">Seleccione una</option>
        {especialidades.map((esp) => (
          <option key={esp}>{esp}</option>
        ))}
      </select>

      {/* Doctor */}
      {form.especialidad && (
        <>
          <label className="font-semibold">Doctor</label>
          <select
            name="doctor"
            value={form.doctor}
            onChange={onChange}
            className="w-full border rounded p-2 mb-4"
          >
            <option value="">Seleccione</option>
            {doctores[form.especialidad].map((doc) => (
              <option key={doc}>{doc}</option>
            ))}
          </select>
        </>
      )}

      {/* Fecha */}
      <label className="font-semibold">Fecha</label>
      <input
        type="date"
        name="fecha"
        value={form.fecha}
        onChange={onChange}
        className="w-full border rounded p-2 mb-4"
      />

      {/* Hora */}
      <label className="font-semibold">Hora</label>
      <select
        name="hora"
        value={form.hora}
        onChange={onChange}
        className="w-full border rounded p-2 mb-4"
      >
        <option value="">Seleccione</option>
        {horas.map((h) => (
          <option key={h}>{h}</option>
        ))}
      </select>

      <button className="bg-blue-600 text-white font-semibold w-full py-2 rounded">
        Agendar Cita
      </button>
    </form>
  );
};

export default FormularioCita;

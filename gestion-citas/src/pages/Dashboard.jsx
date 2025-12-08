// Dashboard.jsx
export default function Dashboard() {
    const quickActions = [
      {
        title: "Agendar Cita",
        desc: "Programa una nueva cita médica rápidamente.",
        icon: "📅",
        href: "#",
      },
      {
        title: "Mis Citas",
        desc: "Consulta tus citas pendientes y completadas.",
        icon: "🗂️",
        href: "#",
      },
      {
        title: "Especialistas",
        desc: "Busca médicos disponibles por especialidad.",
        icon: "👩‍⚕️",
        href: "#",
      },
      {
        title: "Perfil Médico",
        desc: "Actualiza tus datos personales y de salud.",
        icon: "🩺",
        href: "#",
      },
      {
        title: "Historial Clínico",
        desc: "Revisa los antecedentes y resultados.",
        icon: "📄",
        href: "#",
      },
      {
        title: "Soporte",
        desc: "¿Necesitas ayuda? Contáctanos.",
        icon: "💬",
        href: "#",
      },
    ];
  
    return (
      <div className="p-6">
        {/* Encabezado */}
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Gestión de Citas Médicas
        </h1>
        <p className="text-gray-600 mb-8">
          Bienvenido, aquí puedes manejar todas tus citas y datos del sistema.
        </p>
  
        {/* Sección de acciones rápidas */}
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Acciones rápidas
        </h2>
  
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {quickActions.map((a, index) => (
            <a
              key={index}
              href={a.href}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg hover:-translate-y-1 transition transform cursor-pointer border border-gray-200"
            >
              <div className="text-4xl mb-3">{a.icon}</div>
  
              <h3 className="text-lg font-bold text-gray-900">{a.title}</h3>
  
              <p className="text-gray-600 mt-1 text-sm">{a.desc}</p>
            </a>
          ))}
        </div>
  
        {/* Información adicional */}
        <div className="mt-10 bg-blue-50 p-6 rounded-xl border border-blue-200">
          <h3 className="text-xl font-semibold text-blue-900">
            ¿Cómo funciona la plataforma?
          </h3>
          <p className="text-blue-800 mt-2">
            Esta interfaz te permite agendar, modificar y cancelar citas
            médicas. También puedes ver tu historial clínico, actualizar tu perfil
            y contactar soporte.
          </p>
        </div>
      </div>
    );
  }
  
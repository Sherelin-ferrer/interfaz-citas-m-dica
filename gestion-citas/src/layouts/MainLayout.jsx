import { useState } from "react";
import { Link } from "react-router-dom";

export default function MainLayout({ children }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-gray-100">
      
      {/* Sidebar */}
      <aside
        className={`${
          open ? "w-72" : "w-20"
        } bg-white shadow-lg transition-all duration-300 flex flex-col border-r`}
      >

        {/* LOGO + NOMBRE CLÍNICA */}
        <div className="flex items-center gap-3 p-4 border-b">
          {/* Imagen del logo → reemplaza /logo.png con tu archivo real */}
          <img
    src="/logo.jpg"
    alt="Logo Clínica Sherelin ferrer"
    className="w-12 h-12 object-contain"
  />

          {/* Nombre completo mostrado solo cuando el menú está abierto */}
          {open && (
            <h2 className="text-xl font-bold text-blue-700 leading-tight">
              Clínica <br /> Sherelin Ferrer
            </h2>
          )}
        </div>

        {/* MENU */}
        <nav className="flex-1 p-3">
          <ul className="space-y-2">

            <li>
              <Link
                to="/dashboard"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 text-gray-800"
              >
                📊 {open && "Dashboard"}
              </Link>
            </li>

            <li>
              <Link
                to="/agendar"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 text-gray-800"
              >
                📅 {open && "Agendar Cita"}
              </Link>
            </li>

            <li>
              <Link
                to="/mis-citas"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 text-gray-800"
              >
                🗂️ {open && "Mis Citas"}
              </Link>
            </li>

            <li>
              <Link
                to="/especialistas"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 text-gray-800"
              >
                👩‍⚕️ {open && "Especialistas"}
              </Link>
            </li>

            <li>
              <Link
                to="/historial"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 text-gray-800"
              >
                📄 {open && "Historial Clínico"}
              </Link>
            </li>

            <li>
              <Link
                to="/perfil"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 text-gray-800"
              >
                🧑‍⚕️ {open && "Mi Perfil"}
              </Link>
            </li>

          </ul>
        </nav>

        {/* Cerrar sesión */}
        <div className="p-4 border-t">
          <Link
            to="/"
            className="text-red-600 font-semibold hover:underline"
          >
            {open ? "Cerrar Sesión" : "⛔"}
          </Link>
        </div>
      </aside>

      {/* AREA PRINCIPAL */}
      <div className="flex-1 flex flex-col">

        {/* TOPBAR */}
        <header className="flex items-center justify-between bg-white shadow px-4 py-3">
          <button
            onClick={() => setOpen(!open)}
            className="text-2xl hover:bg-gray-200 px-3 py-1 rounded"
          >
            {open ? "⬅️" : "➡️"}
          </button>

          <div className="font-semibold text-gray-700">
            Sistema de Gestión de Citas · Clínica Sherelin Ferrer
          </div>
        </header>

        {/* CONTENIDO DINÁMICO */}
        <main className="p-6">
          {children}
        </main>

      </div>
    </div>
  );
}

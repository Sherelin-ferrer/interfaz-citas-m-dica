// Header.jsx - barra superior con navegación completa
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        
        <h1 className="text-lg font-bold text-blue-600">
          Gestión de Citas
        </h1>

        <nav className="space-x-4">

          {/* Login */}
          <Link 
            to="/" 
            className="text-sm text-gray-600 hover:text-blue-600"
          >
            Login
          </Link>

          {/* Registro */}
          <Link 
            to="/registro" 
            className="text-sm text-gray-600 hover:text-blue-600"
          >
            Registro
          </Link>

          {/* Dashboard */}
          <Link 
            to="/dashboard" 
            className="text-sm text-gray-600 hover:text-blue-600"
          >
            Dashboard
          </Link>

          {/* Agendar Cita */}
          <Link 
            to="/agendar" 
            className="text-sm text-gray-600 hover:text-blue-600"
          >
            Agendar Cita
          </Link>

          {/* Mis Citas */}
          <Link 
            to="/mis-citas" 
            className="text-sm text-gray-600 hover:text-blue-600"
          >
            Mis Citas
          </Link>

          {/* Especialistas */}
          <Link 
            to="/especialistas" 
            className="text-sm text-gray-600 hover:text-blue-600"
          >
            Especialistas
          </Link>

        </nav>
      </div>
    </header>
  );
}

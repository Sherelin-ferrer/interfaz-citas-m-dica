// Header.jsx - barra superior sencilla
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <h1 className="text-lg font-bold text-blue-600">Gestión de Citas</h1>
        <nav className="space-x-4">
          <Link to="/" className="text-sm text-gray-600 hover:text-blue-600">Login</Link>
          <Link to="/registro" className="text-sm text-gray-600 hover:text-blue-600">Registro</Link>
          <Link to="/dashboard" className="text-sm text-gray-600 hover:text-blue-600">Dashboard</Link>
        </nav>
      </div>
    </header>
  );
}

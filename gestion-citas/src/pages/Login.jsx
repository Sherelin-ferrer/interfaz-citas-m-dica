// Login.jsx - formulario funcional con navegación
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    // Validación mínima
    if (!email || !password) {
      alert('Todos los campos son obligatorios');
      return;
    }

    // Aquí iría la llamada al backend (auth real)
    alert('Inicio de sesión exitoso');

    // 👉 Navegación hacia el Dashboard
    navigate('/dashboard');
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        className="w-full max-w-md bg-white p-6 rounded-2xl shadow-md"
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Iniciar sesión</h2>

        <label className="block mb-2">
          <span className="text-sm font-semibold">Correo</span>
          <input
            type="email"
            className="mt-1 block w-full border px-3 py-2 rounded outline-none focus:ring-2 focus:ring-blue-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="correo@ejemplo.com"
          />
        </label>

        <label className="block mb-4">
          <span className="text-sm font-semibold">Contraseña</span>
          <input
            type="password"
            className="mt-1 block w-full border px-3 py-2 rounded outline-none focus:ring-2 focus:ring-blue-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="********"
          />
        </label>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Entrar
        </button>

        <p className="text-center mt-4 text-sm">
          ¿No tienes cuenta?{' '}
          <Link to="/registro" className="text-blue-600 hover:underline">
            Crear cuenta
          </Link>
        </p>
      </form>
    </div>
  );
}

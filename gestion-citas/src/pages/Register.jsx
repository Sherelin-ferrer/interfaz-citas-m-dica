// Register.jsx - formulario de registro
import { useState } from 'react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !email || !password || !password2) return alert('Completa todos los campos');
    if (password.length < 6) return alert('La contraseña debe tener al menos 6 caracteres');
    if (password !== password2) return alert('Las contraseñas no coinciden');
    alert('Registro correcto: ' + email);
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form className="w-full max-w-md bg-white p-6 rounded shadow" onSubmit={handleSubmit}>
        <h2 className="text-2xl font-bold mb-4">Registro</h2>

        <label className="block mb-2">
          <span className="text-sm">Nombre completo</span>
          <input className="mt-1 block w-full border px-3 py-2 rounded" value={name} onChange={e=>setName(e.target.value)} />
        </label>

        <label className="block mb-2">
          <span className="text-sm">Correo</span>
          <input type="email" className="mt-1 block w-full border px-3 py-2 rounded" value={email} onChange={e=>setEmail(e.target.value)} />
        </label>

        <label className="block mb-2">
          <span className="text-sm">Contraseña</span>
          <input type="password" className="mt-1 block w-full border px-3 py-2 rounded" value={password} onChange={e=>setPassword(e.target.value)} />
        </label>

        <label className="block mb-4">
          <span className="text-sm">Confirmar contraseña</span>
          <input type="password" className="mt-1 block w-full border px-3 py-2 rounded" value={password2} onChange={e=>setPassword2(e.target.value)} />
        </label>

        <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
          Crear cuenta
        </button>
      </form>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function LoginPage() {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await login({ userId, password });
      navigate('/dashboard');
    } catch {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen grid place-items-center p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">
        <h1 className="font-display text-3xl mb-2">Wedding Album Login</h1>
        <p className="text-zinc-500 mb-6">Admin and client secure access</p>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        <input className="w-full border rounded-xl p-3 mb-3" placeholder="User ID" value={userId} onChange={(e) => setUserId(e.target.value)} />
        <input className="w-full border rounded-xl p-3 mb-4" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="w-full bg-gold text-white py-3 rounded-xl">Login</button>
      </form>
    </div>
  );
}

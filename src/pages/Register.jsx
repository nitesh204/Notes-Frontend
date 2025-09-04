import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState(null);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', { email, password });
      setMsg('Registered successfully — redirecting to login...');
      setTimeout(() => nav('/login'), 1500);
    } catch (e) {
      setMsg(e.response?.data?.detail || 'Error');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[60vh] px-4">
      <form
        onSubmit={submit}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 space-y-6"
      >
        <h2 className="text-2xl font-bold text-gray-800 text-center">Register</h2>

        {msg && (
          <div
            className={`text-center font-medium ${
              msg.includes('Error') ? 'text-red-600' : 'text-green-600'
            }`}
          >
            {msg}
          </div>
        )}

        <div className="space-y-4">
          <div className="flex flex-col">
            <label className="mb-1 font-medium text-gray-700">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-1 font-medium text-gray-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              placeholder="Enter your password"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-2xl transition"
        >
          Register
        </button>

        <p className="text-sm text-gray-500 text-center">
          Already have an account?{' '}
          <span
            className="text-blue-500 hover:underline cursor-pointer"
            onClick={() => nav('/login')}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserType } from '../../types';

interface DoctorLoginScreenProps {
  onLogin: (userType: UserType) => void;
}

const DoctorLoginScreen: React.FC<DoctorLoginScreenProps> = ({ onLogin }) => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(UserType.Doctor);
  };

  return (
    <div className="h-screen w-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4 max-w-md mx-auto">
      <div className="w-full relative">
         <button onClick={() => navigate(-1)} className="absolute -top-16 left-0 text-slate-300 hover:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
        </button>
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-emerald-400">Doctor Login</h1>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-1">
              Professional Email
            </label>
            <input
              type="email"
              id="email"
              defaultValue='doctor@healu.com'
              className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="dr.you@example.com"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-400 mb-1">
              Password
            </label>
            <input
              type="password"
              id="password"
              defaultValue="password"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="••••••••"
            />
          </div>
          <div className="text-right">
            <a href="#" className="text-sm text-emerald-400 hover:underline">
              Forgot password?
            </a>
          </div>
          <button
            type="submit"
            className="w-full bg-emerald-500 text-slate-900 font-bold py-3 rounded-xl hover:bg-emerald-400 transition"
          >
            Sign In
          </button>
        </form>
        <p className="text-center text-sm text-slate-400 mt-6">
          Need a professional account?{' '}
          <Link to="/signup" className="font-semibold text-emerald-400 hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default DoctorLoginScreen;
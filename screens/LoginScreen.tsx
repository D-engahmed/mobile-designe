
import React, { useState } from 'react';
import { UserType } from '../types';

interface LoginScreenProps {
  onLogin: (userType: UserType) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [activeTab, setActiveTab] = useState<UserType>(UserType.Patient);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(activeTab);
  };

  return (
    <div className="h-screen w-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4 max-w-md mx-auto">
      <div className="w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-emerald-400 tracking-wider">HEALU</h1>
          <p className="text-slate-400 mt-2">Your health, simplified.</p>
        </div>

        {/* Tabs */}
        <div className="flex bg-slate-800 p-1 rounded-xl mb-6">
          <button
            onClick={() => setActiveTab(UserType.Patient)}
            className={`w-1/2 py-2.5 rounded-lg text-sm font-semibold transition ${
              activeTab === UserType.Patient ? 'bg-emerald-500 text-slate-900 shadow-md' : 'text-slate-300'
            }`}
          >
            Patient
          </button>
          <button
            onClick={() => setActiveTab(UserType.Doctor)}
            className={`w-1/2 py-2.5 rounded-lg text-sm font-semibold transition ${
              activeTab === UserType.Doctor ? 'bg-emerald-500 text-slate-900 shadow-md' : 'text-slate-300'
            }`}
          >
            Doctor
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-1">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              key={`email-${activeTab}`} // Add key to force re-render on tab change
              defaultValue={activeTab === UserType.Patient ? 'patient@healu.com' : 'doctor@healu.com'}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="you@example.com"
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
            Sign In as {activeTab === UserType.Patient ? 'Patient' : 'Doctor'}
          </button>
        </form>

        <p className="text-center text-sm text-slate-400 mt-6">
          Don't have an account?{' '}
          <a href="#" className="font-semibold text-emerald-400 hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;

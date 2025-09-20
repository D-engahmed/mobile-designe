import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserType } from '../types';

const SignUpScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<UserType>(UserType.Patient);
  const navigate = useNavigate();

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would handle form validation and API calls here.
    alert(`Successfully signed up as a ${activeTab}! You can now log in.`);
    navigate('/'); // Navigate to the welcome screen after sign up
  };

  return (
    <div className="h-screen w-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4 max-w-md mx-auto">
      <div className="w-full relative">
         <button onClick={() => navigate(-1)} className="absolute -top-16 left-0 text-slate-300 hover:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
        </button>
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-emerald-400 tracking-wider">Create Account</h1>
          <p className="text-slate-400 mt-1">Join HealU today.</p>
        </div>

        {/* Tabs */}
        <div className="flex bg-slate-800 p-1 rounded-xl mb-6">
          <button
            onClick={() => setActiveTab(UserType.Patient)}
            className={`w-1/2 py-2.5 rounded-lg text-sm font-semibold transition ${
              activeTab === UserType.Patient ? 'bg-emerald-500 text-slate-900 shadow-md' : 'text-slate-300'
            }`}
          >
            I'm a Patient
          </button>
          <button
            onClick={() => setActiveTab(UserType.Doctor)}
            className={`w-1/2 py-2.5 rounded-lg text-sm font-semibold transition ${
              activeTab === UserType.Doctor ? 'bg-emerald-500 text-slate-900 shadow-md' : 'text-slate-300'
            }`}
          >
            I'm a Doctor
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSignUp} className="space-y-4">
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-slate-400 mb-1">
              Full Name
            </label>
            <input
              type="text"
              id="fullName"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="John Doe"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-1">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-400 mb-1">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="••••••••"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-emerald-500 text-slate-900 font-bold py-3 rounded-xl hover:bg-emerald-400 transition"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-sm text-slate-400 mt-6">
          Already have an account?{' '}
          <Link to="/" className="font-semibold text-emerald-400 hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUpScreen;

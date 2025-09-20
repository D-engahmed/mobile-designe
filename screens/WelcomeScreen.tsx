import React from 'react';
import { Link } from 'react-router-dom';

const WelcomeScreen: React.FC = () => {
  return (
    <div className="h-screen w-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4 max-w-md mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-emerald-400 tracking-wider">HEALU</h1>
        <p className="text-slate-400 mt-2">Your health, simplified.</p>
      </div>
      <div className="w-full space-y-4">
        <Link 
          to="/login/patient"
          className="block w-full text-center bg-emerald-500 text-slate-900 font-bold py-4 rounded-xl text-lg hover:bg-emerald-400 transition"
        >
          I'm a Patient
        </Link>
        <Link 
          to="/login/doctor"
          className="block w-full text-center bg-slate-700 text-white font-bold py-4 rounded-xl text-lg hover:bg-slate-600 transition"
        >
          I'm a Doctor
        </Link>
      </div>
    </div>
  );
};

export default WelcomeScreen;


import React from 'react';
import { useNavigate } from 'react-router-dom';
import Screen from '../../components/Screen';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { patientHealthData } from '../../constants';

const PatientDetailScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Screen title="Patient Health Flow" showBackButton onBack={() => navigate(-1)}>
      <div className="p-4 space-y-6">
        {/* Health Score */}
        <div className="bg-slate-800 p-4 rounded-xl">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400">Health Score</p>
              <p className="text-4xl font-bold text-white mt-1">85</p>
            </div>
            <div className="text-right">
              <p className="text-emerald-400 font-semibold flex items-center">
                <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>
                +10%
              </p>
              <p className="text-sm text-slate-500">Last 6 months</p>
            </div>
          </div>
          <div className="h-48 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={patientHealthData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                <Line type="monotone" dataKey="value" stroke="#34d399" strokeWidth={2} dot={{ r: 4, fill: '#34d399' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Key Metrics */}
        <section>
          <h2 className="text-lg font-semibold text-slate-300 mb-3">Key Metrics</h2>
          <div className="space-y-3">
            <div className="bg-slate-800 p-4 rounded-xl">
              <p className="text-sm text-slate-400">Blood Pressure</p>
              <p className="text-2xl font-bold mt-1">120/80 <span className="text-base font-normal text-slate-500">mmHg</span></p>
            </div>
            <div className="bg-slate-800 p-4 rounded-xl">
              <p className="text-sm text-slate-400">Heart Rate</p>
              <p className="text-2xl font-bold mt-1">72 <span className="text-base font-normal text-slate-500">bpm</span></p>
            </div>
            <div className="bg-slate-800 p-4 rounded-xl">
              <p className="text-sm text-slate-400">Glucose Level</p>
              <p className="text-2xl font-bold mt-1">95 <span className="text-base font-normal text-slate-500">mg/dL</span></p>
            </div>
          </div>
        </section>

        {/* Progress Notes */}
        <section>
          <h2 className="text-lg font-semibold text-slate-300 mb-3">Progress Notes</h2>
          <div className="space-y-3">
            <div className="flex items-start">
              <div className="p-3 bg-slate-700 rounded-full mr-4"><svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg></div>
              <div>
                <p className="font-semibold text-white">Improved Blood Pressure</p>
                <p className="text-sm text-slate-400">May 15, 2024</p>
              </div>
            </div>
             <div className="flex items-start">
              <div className="p-3 bg-slate-700 rounded-full mr-4"><svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg></div>
              <div>
                <p className="font-semibold text-white">Stable Heart Rate</p>
                <p className="text-sm text-slate-400">May 15, 2024</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Screen>
  );
};

export default PatientDetailScreen;


import React from 'react';
import { useNavigate } from 'react-router-dom';
import Screen from '../../components/Screen';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { incomeData } from '../../constants';

const IncomeScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Screen title="Income" showBackButton onBack={() => navigate(-1)}>
      <div className="p-4 space-y-8">
        {/* Total Income */}
        <div className="bg-slate-800 p-4 rounded-xl">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400">Total Income (Last 30 days)</p>
              <p className="text-4xl font-bold text-white mt-1">$12,500</p>
            </div>
            <p className="text-emerald-400 font-semibold flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>
              15%
            </p>
          </div>
          <div className="h-48 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={incomeData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                 <defs>
                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#34d399" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#34d399" stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                <Area type="monotone" dataKey="value" stroke="#34d399" fillOpacity={1} fill="url(#colorIncome)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Total Patients */}
        <div className="bg-slate-800 p-4 rounded-xl">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400">Total Patients (Last 30 days)</p>
              <p className="text-4xl font-bold text-white mt-1">250</p>
            </div>
             <p className="text-emerald-400 font-semibold flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>
              10%
            </p>
          </div>
           <p className="mt-4 text-sm text-slate-400">Monthly breakdown is not available for patient count.</p>
        </div>
      </div>
    </Screen>
  );
};

export default IncomeScreen;

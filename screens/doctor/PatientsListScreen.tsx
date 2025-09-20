
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import Screen from '../../components/Screen';
import { SearchIcon } from '../../constants';
import { mockPatients } from '../../constants';

const PatientsListScreen: React.FC = () => {
    const navigate = useNavigate();

  return (
    <Screen title="Patients" showBackButton onBack={() => navigate(-1)}>
        <div className="p-4 space-y-6">
            {/* Search Bar */}
            <div className="relative">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                    type="text"
                    placeholder="Search patients"
                    className="w-full bg-slate-800 border border-slate-700 rounded-full py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
            </div>

            {/* Filters */}
            <div className="flex space-x-2">
                <button className="px-4 py-2 text-sm bg-emerald-500 text-slate-900 rounded-full font-semibold">All</button>
                <button className="px-4 py-2 text-sm bg-slate-700 text-slate-300 rounded-full font-semibold">Active</button>
                <button className="px-4 py-2 text-sm bg-slate-700 text-slate-300 rounded-full font-semibold">Inactive</button>
                <button className="px-4 py-2 text-sm bg-slate-700 text-slate-300 rounded-full font-semibold">New</button>
            </div>
            
            {/* Patient List */}
            <div className="space-y-3">
                {mockPatients.map(patient => (
                    <Link to={`/patients/${patient.id}`} key={patient.id} className="bg-slate-800 p-3 rounded-lg flex items-center justify-between hover:bg-slate-700 transition">
                        <div className="flex items-center">
                            <img src={patient.avatar} alt={patient.name} className="w-12 h-12 rounded-full" />
                            <div className="ml-4">
                                <p className="font-semibold text-white">{patient.name}</p>
                                <p className="text-sm text-slate-400">Last interaction: {patient.lastInteraction}</p>
                            </div>
                        </div>
                        <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                    </Link>
                ))}
            </div>
        </div>
    </Screen>
  );
};

export default PatientsListScreen;

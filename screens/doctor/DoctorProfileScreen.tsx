
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Screen from '../../components/Screen';
import { AppContext } from '../../App';
import { AppContextType } from '../../types';

const DoctorProfileScreen: React.FC = () => {
    const navigate = useNavigate();
    const { logout } = useContext(AppContext) as AppContextType;

    return (
        <Screen title="Profile" showBackButton onBack={() => navigate(-1)}>
            <div className="p-4 flex flex-col items-center">
                <img src="https://picsum.photos/id/1005/100/100" alt="Dr. Ethan Carter" className="w-24 h-24 rounded-full border-4 border-emerald-500" />
                <h2 className="text-2xl font-bold mt-4">Dr. Ethan Carter</h2>
                <p className="text-slate-400">Cardiologist | St. Luke's Hospital</p>
                <button className="mt-4 bg-emerald-500 text-slate-900 font-bold py-2 px-6 rounded-full hover:bg-emerald-400 transition">
                    Edit Profile
                </button>
            </div>

            <div className="px-4 mt-6 space-y-4">
                <div className="bg-slate-800 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-3">Personal Information</h3>
                    <div className="space-y-3">
                        <div className="flex items-center">
                            <svg className="w-5 h-5 text-emerald-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                            <span className="text-slate-300">ethan.carter@email.com</span>
                        </div>
                        <div className="flex items-center">
                            <svg className="w-5 h-5 text-emerald-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                            <span className="text-slate-300">+1 (555) 123-4567</span>
                        </div>
                    </div>
                </div>

                <div className="bg-slate-800 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-3">Professional Details</h3>
                    <div className="space-y-3">
                        <div className="flex items-center">
                            <svg className="w-5 h-5 text-emerald-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                            <span className="text-slate-300">St. Luke's Hospital</span>
                        </div>
                         <div className="flex items-center">
                            <svg className="w-5 h-5 text-emerald-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 14l9-5-9-5-9 5 9 5z"></path><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222 4 2.222V20M1 12v-6a2 2 0 012-2h18a2 2 0 012 2v6"></path></svg>
                            <span className="text-slate-300">Cardiology</span>
                        </div>
                    </div>
                </div>

                <div className="pt-4">
                    <button
                        onClick={logout}
                        className="w-full text-center text-red-400 font-semibold py-3 bg-slate-800 rounded-lg hover:bg-slate-700"
                    >
                        Log Out
                    </button>
                </div>
            </div>
        </Screen>
    );
};

export default DoctorProfileScreen;

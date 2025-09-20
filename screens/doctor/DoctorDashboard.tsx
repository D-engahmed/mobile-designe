
import React from 'react';
import { Link } from 'react-router-dom';
import Screen from '../../components/Screen';
import { BellIcon } from '../../constants';

const DoctorDashboard: React.FC = () => {
  return (
    <Screen
      title="Dashboard"
      headerRight={
        <button className="relative text-slate-400 hover:text-white">
          <BellIcon className="h-6 w-6" />
          <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-slate-900"></span>
        </button>
      }
    >
      <div className="p-4 space-y-8">
        {/* Today's Appointments */}
        <section>
          <h2 className="text-lg font-semibold text-slate-300 mb-4">Today's Appointments</h2>
          <div className="space-y-3">
            <div className="bg-slate-800 p-4 rounded-lg flex items-center justify-between">
              <div className="flex items-center">
                <img src="https://picsum.photos/id/1011/48/48" alt="Patient" className="w-12 h-12 rounded-full" />
                <div className="ml-4">
                  <p className="font-semibold text-white">Patient Consultation</p>
                  <p className="text-sm text-slate-400">10:00 AM - 11:00 AM</p>
                </div>
              </div>
              <button className="text-emerald-400 font-bold text-sm">Join Call</button>
            </div>
            <div className="bg-slate-800 p-4 rounded-lg flex items-center justify-between">
              <div className="flex items-center">
                <img src="https://picsum.photos/id/1005/48/48" alt="Patient" className="w-12 h-12 rounded-full" />
                <div className="ml-4">
                  <p className="font-semibold text-white">Follow-up Appointment</p>
                  <p className="text-sm text-slate-400">11:30 AM - 12:30 PM</p>
                </div>
              </div>
              <span className="text-slate-500 font-medium text-sm">Completed</span>
            </div>
          </div>
        </section>

        {/* New Requests */}
        <section>
          <h2 className="text-lg font-semibold text-slate-300 mb-4">New Requests</h2>
          <Link to="/patients" className="bg-slate-800 p-4 rounded-lg flex items-center justify-between hover:bg-slate-700">
            <div className="flex items-center">
              <div className="p-3 bg-emerald-500/20 rounded-full">
                <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.28-1.254-.743-1.674M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 0c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path></svg>
              </div>
              <div className="ml-4">
                <p className="font-semibold text-white">Patient Requests</p>
                <p className="text-sm text-emerald-400">You have 2 new requests</p>
              </div>
            </div>
            <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
          </Link>
        </section>

        {/* Quick Actions */}
        <section>
          <h2 className="text-lg font-semibold text-slate-300 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <Link to="/patients" className="bg-slate-800 p-4 rounded-xl flex flex-col items-center justify-center text-center hover:bg-slate-700">
              <div className="p-3 bg-slate-700 rounded-full mb-3">
                <svg className="w-8 h-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.28-1.254-.743-1.674M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 0c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path></svg>
              </div>
              <p className="font-semibold text-white">Manage Patients</p>
            </Link>
            <Link to="/income" className="bg-slate-800 p-4 rounded-xl flex flex-col items-center justify-center text-center hover:bg-slate-700">
              <div className="p-3 bg-slate-700 rounded-full mb-3">
                <svg className="w-8 h-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V7a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2z"></path></svg>
              </div>
              <p className="font-semibold text-white">Income Analytics</p>
            </Link>
          </div>
        </section>
      </div>
    </Screen>
  );
};

export default DoctorDashboard;

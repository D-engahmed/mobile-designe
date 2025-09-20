
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Screen from '../../components/Screen';
import { mockAppointments } from '../../constants';

const AppointmentsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('upcoming');

  const upcomingAppointments = mockAppointments.filter(a => a.status === 'upcoming');
  const pastAppointments = mockAppointments.filter(a => a.status === 'completed');

  const appointmentsToShow = activeTab === 'upcoming' ? upcomingAppointments : pastAppointments;
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'long',
      day: 'numeric',
    });
  }

  const AppointmentCard: React.FC<{ appointment: typeof mockAppointments[0] }> = ({ appointment }) => (
    <div className="bg-slate-800 p-4 rounded-xl space-y-4">
      <div className="flex items-center space-x-4">
        <img src={appointment.doctor.avatar} alt={appointment.doctor.name} className="w-16 h-16 rounded-full" />
        <div className="flex-grow">
          <h3 className="text-lg font-bold text-white">{appointment.doctor.name}</h3>
          <p className="text-slate-400 text-sm">{appointment.doctor.specialty}</p>
          <p className="text-emerald-400 font-semibold mt-1">{formatDate(appointment.date)} at {appointment.time}</p>
        </div>
      </div>
      <div className="flex space-x-2 pt-3 border-t border-slate-700">
        {appointment.status === 'upcoming' ? (
            <>
                <button className="w-full text-center bg-slate-700 text-white font-bold py-2 rounded-lg hover:bg-slate-600 transition text-sm">Cancel</button>
                <button className="w-full text-center bg-emerald-500 text-slate-900 font-bold py-2 rounded-lg hover:bg-emerald-400 transition text-sm">Reschedule</button>
            </>
        ) : (
             <Link to={`/chat/doctor/${appointment.doctor.id}`} className="w-full text-center bg-slate-700 text-white font-bold py-2 rounded-lg hover:bg-slate-600 transition text-sm">
                Chat with Doctor
            </Link>
        )}
      </div>
    </div>
  );

  return (
    <Screen title="My Appointments" showBackButton onBack={() => navigate(-1)}>
      <div className="p-4 flex flex-col h-full">
        {/* Tabs */}
        <div className="flex-shrink-0 bg-slate-800 p-1 rounded-lg flex mb-4">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`w-1/2 py-2 rounded-md text-sm font-semibold transition ${
              activeTab === 'upcoming'
                ? 'bg-emerald-500 text-slate-900 shadow-md'
                : 'text-slate-300 hover:bg-slate-700/50'
            }`}
          >
            Upcoming
          </button>
          <button
            onClick={() => setActiveTab('past')}
            className={`w-1/2 py-2 rounded-md text-sm font-semibold transition ${
              activeTab === 'past'
                ? 'bg-emerald-500 text-slate-900 shadow-md'
                : 'text-slate-300 hover:bg-slate-700/50'
            }`}
          >
            Past
          </button>
        </div>

        {/* Appointment List */}
        {appointmentsToShow.length > 0 ? (
          <div className="flex-grow overflow-y-auto space-y-4 -mx-4 px-4 pb-2">
            {appointmentsToShow.map(app => <AppointmentCard key={app.id} appointment={app} />)}
          </div>
        ) : (
          <div className="flex-grow flex flex-col items-center justify-center text-center">
            <svg className="w-16 h-16 text-slate-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            <h3 className="text-xl font-bold text-white">No {activeTab} appointments</h3>
            <p className="text-slate-400 mt-1">Your scheduled appointments will appear here.</p>
          </div>
        )}

        {/* Floating Action Button */}
        <div className="flex-shrink-0 pt-4">
            <Link to="/find-doctor" className="w-full text-center block bg-emerald-500 text-slate-900 font-bold py-3 rounded-xl hover:bg-emerald-400 transition">
                Book New Appointment
            </Link>
        </div>
      </div>
    </Screen>
  );
};

export default AppointmentsScreen;

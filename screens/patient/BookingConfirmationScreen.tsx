import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Screen from '../../components/Screen';

const BookingConfirmationScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { doctor, date, time } = location.state || {};
  
  if(!doctor) {
     return (
        <Screen title="Confirmation">
             <div className="p-4 h-full flex flex-col justify-center items-center text-center">
                 <h2 className="text-2xl font-bold text-white mb-2">Booking Failed</h2>
                 <p className="text-slate-400 mb-8">Something went wrong. Please try again.</p>
                 <button
                    onClick={() => navigate('/home')}
                    className="w-full max-w-xs bg-emerald-500 text-slate-900 font-bold py-3 rounded-xl hover:bg-emerald-400 transition"
                >
                    Back to Home
                </button>
             </div>
        </Screen>
     )
  }

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Screen title="Confirmation">
      <div className="p-4 h-full flex flex-col justify-center items-center text-center">
        <div className="bg-emerald-500/20 p-4 rounded-full mb-6">
          <svg className="w-16 h-16 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Appointment Confirmed!</h2>
        <p className="text-slate-400 mb-8">
            Your appointment with {doctor.name} has been successfully booked.
        </p>

        <div className="bg-slate-800 w-full max-w-sm text-left p-4 rounded-lg space-y-3 mb-8">
            <div>
                <p className="text-sm text-slate-500">Doctor</p>
                <p className="font-semibold text-white">{doctor.name}</p>
            </div>
            <div>
                <p className="text-sm text-slate-500">Date</p>
                <p className="font-semibold text-white">{formattedDate}</p>
            </div>
            <div>
                <p className="text-sm text-slate-500">Time</p>
                <p className="font-semibold text-white">{time}</p>
            </div>
        </div>

        <button
          onClick={() => navigate('/home')}
          className="w-full max-w-sm bg-emerald-500 text-slate-900 font-bold py-3 rounded-xl hover:bg-emerald-400 transition"
        >
          Done
        </button>
      </div>
    </Screen>
  );
};

export default BookingConfirmationScreen;
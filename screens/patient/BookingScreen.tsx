
import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import Screen from '../../components/Screen';
import { mockDoctors } from '../../constants';
import { Doctor } from '../../types';

const availableTimeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM',
];

const BookingScreen: React.FC = () => {
  const navigate = useNavigate();
  const { doctorId } = useParams<{ doctorId: string }>();
  const doctor = mockDoctors.find(d => d.id === parseInt(doctorId || ''));

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  if (!doctor) {
    return (
      <Screen title="Error" showBackButton onBack={() => navigate(-1)}>
        <div className="p-4 text-center">
          <p>Doctor not found.</p>
          <Link to="/find-doctor" className="mt-4 inline-block text-emerald-400">
            Go back to find a doctor
          </Link>
        </div>
      </Screen>
    );
  }
  
  const isDoctorAvailable = doctor.availability === 'Available';

  const handleProceedToPayment = () => {
    if (selectedTime && isDoctorAvailable) {
      // In a real app, this would create a pending appointment
      // For now, we navigate to a mock checkout screen
      const appointmentDetails = {
          type: 'appointment',
          doctor,
          date: selectedDate.toISOString(),
          time: selectedTime,
          price: 75.00 // Example price
      };
      navigate('/checkout', { state: { order: appointmentDetails } });
    } else {
      alert("Please select a time slot.");
    }
  };

  return (
    <Screen title="Book Appointment" showBackButton onBack={() => navigate(-1)}>
      <div className="p-4 space-y-6">
        {/* Doctor Info */}
        <div className="bg-slate-800 p-4 rounded-xl flex items-center space-x-4">
          <img src={doctor.avatar} alt={doctor.name} className="w-16 h-16 rounded-full" />
          <div>
            <h3 className="text-lg font-bold text-white">{doctor.name}</h3>
            <p className="text-slate-400">{doctor.specialty}</p>
             <span className={`mt-1 inline-block px-2 py-0.5 text-xs font-semibold rounded-full ${isDoctorAvailable ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-600 text-slate-300'}`}>
                {doctor.availability}
            </span>
          </div>
        </div>

        {!isDoctorAvailable && (
            <div className="bg-yellow-500/20 text-yellow-300 text-sm p-3 rounded-lg text-center">
                This doctor is currently on leave and cannot be booked.
            </div>
        )}

        {/* Date Selection */}
        <div>
          <h3 className="text-lg font-semibold text-slate-300 mb-3">Select a Date</h3>
          <div className="bg-slate-800 p-4 rounded-lg">
             <input
                type="date"
                className="w-full bg-slate-700 text-white p-2 rounded-md border border-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 calendar-picker-indicator-white"
                style={{colorScheme: 'dark'}}
                value={selectedDate.toISOString().split('T')[0]}
                onChange={(e) => setSelectedDate(new Date(e.target.value))}
                min={new Date().toISOString().split('T')[0]}
                disabled={!isDoctorAvailable}
             />
          </div>
        </div>


        {/* Time Slot Selection */}
        <div>
          <h3 className="text-lg font-semibold text-slate-300 mb-3">Select a Time</h3>
          <div className="grid grid-cols-3 gap-3">
            {availableTimeSlots.map(time => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                disabled={!isDoctorAvailable}
                className={`p-3 rounded-lg text-sm font-semibold transition ${
                  selectedTime === time
                    ? 'bg-emerald-500 text-slate-900'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                } disabled:bg-slate-700/50 disabled:text-slate-500 disabled:cursor-not-allowed`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
        
        {/* Confirmation Button */}
        <div className="pt-4">
          <button
            onClick={handleProceedToPayment}
            disabled={!selectedTime || !isDoctorAvailable}
            className="w-full bg-emerald-500 text-slate-900 font-bold py-4 rounded-xl hover:bg-emerald-400 transition disabled:bg-slate-600 disabled:cursor-not-allowed"
          >
            Proceed to Payment
          </button>
        </div>
      </div>
    </Screen>
  );
};

export default BookingScreen;

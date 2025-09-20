import React, { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BellIcon, SearchIcon, CartIcon } from '../../constants';
import { CartContext } from '../../context/CartContext';
import { CartContextType, Reminder } from '../../types';

const PatientDashboard: React.FC = () => {
  const { cart } = useContext(CartContext) as CartContextType;
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const [reminders, setReminders] = useState<Reminder[]>(() => {
    try {
        const savedReminders = localStorage.getItem('healthReminders');
        return savedReminders ? JSON.parse(savedReminders) : [];
    } catch (error) {
        console.error("Could not load reminders from localStorage", error);
        return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('healthReminders', JSON.stringify(reminders));
  }, [reminders]);
  
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [newReminderText, setNewReminderText] = useState('');
  const [newReminderTime, setNewReminderTime] = useState('');

  const handleAddReminder = () => {
      if (newReminderText && newReminderTime) {
          const newReminder: Reminder = {
              id: Date.now().toString(),
              description: newReminderText,
              time: newReminderTime,
          };
          const updatedReminders = [...reminders, newReminder].sort((a, b) => a.time.localeCompare(b.time));
          setReminders(updatedReminders);
          setShowReminderModal(false);
          setNewReminderText('');
          setNewReminderTime('');
      }
  };
  
  const handleDeleteReminder = (id: string) => {
    setReminders(reminders.filter(r => r.id !== id));
  }
  
  const formatTime = (time: string) => {
    const [hour, minute] = time.split(':');
    const hourNum = parseInt(hour);
    const ampm = hourNum >= 12 ? 'PM' : 'AM';
    const formattedHour = hourNum % 12 || 12;
    return `${formattedHour}:${minute} ${ampm}`;
  }
  
  return (
    <div className="h-full overflow-y-auto bg-slate-900 text-white">
      {/* Header */}
      <header className="p-4 sticky top-0 bg-slate-900/80 backdrop-blur-sm z-10">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <img src="https://picsum.photos/id/1011/40/40" alt="Sarah" className="w-10 h-10 rounded-full" />
            <div className="ml-3">
              <h1 className="text-xl font-bold">Hi, Sarah</h1>
            </div>
          </div>
          <div className="flex items-center space-x-4">
             <Link to="/cart" className="relative text-slate-400 hover:text-white">
                <CartIcon className="h-6 w-6" />
                {cartItemCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-white">{cartItemCount}</span>
                )}
            </Link>
            <button className="relative text-slate-400 hover:text-white">
              <BellIcon className="h-6 w-6" />
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-slate-900"></span>
            </button>
          </div>
        </div>
        <div className="mt-6 relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search"
            className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </header>

      {/* Health Reminders */}
      <section className="px-4 mt-6">
        <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold text-slate-300">Health Reminders</h2>
            <button onClick={() => setShowReminderModal(true)} className="text-sm font-medium text-emerald-400 hover:text-emerald-300">+ Add New</button>
        </div>
        <div className="space-y-3">
          {reminders.length > 0 ? reminders.map(reminder => (
            <div key={reminder.id} className="bg-slate-800 p-3 rounded-lg flex items-center justify-between">
              <div className="flex items-center">
                <BellIcon className="h-5 w-5 text-emerald-400 mr-3" />
                <p>{reminder.description}</p>
              </div>
              <div className="flex items-center space-x-2">
                 <span className="text-sm font-semibold text-slate-300">{formatTime(reminder.time)}</span>
                 <button onClick={() => handleDeleteReminder(reminder.id)} className="text-slate-500 hover:text-red-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                 </button>
              </div>
            </div>
          )) : (
            <div className="text-center text-slate-500 py-4">No reminders set.</div>
          )}
        </div>
      </section>

      {/* My Health Journey */}
      <section className="px-4 mt-6">
        <h2 className="text-lg font-semibold text-slate-300 mb-3">My Health Journey</h2>
        <div className="bg-slate-800 p-4 rounded-xl flex items-center justify-around">
            <Link to="/chat" className="flex flex-col items-center text-center text-slate-300 hover:text-emerald-400">
                <div className="p-3 bg-emerald-500/20 rounded-full mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                </div>
                <span className="text-sm font-semibold">AI Follow-up</span>
            </Link>
             <Link to="/appointments" className="flex flex-col items-center text-center text-slate-300 hover:text-emerald-400">
                <div className="p-3 bg-emerald-500/20 rounded-full mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                </div>
                <span className="text-sm font-semibold">Appointments</span>
            </Link>
        </div>
      </section>

      {/* Recent Chats */}
      <section className="px-4 mt-6">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-semibold text-slate-300">Recent Chats</h2>
          <Link to="/chat" className="text-sm font-medium text-emerald-400 hover:text-emerald-300">See all</Link>
        </div>
        <div className="space-y-3">
          <div className="bg-slate-800 p-3 rounded-lg flex items-center">
            <img src="https://picsum.photos/id/1011/48/48" alt="Dr. Emily Carter" className="w-12 h-12 rounded-full" />
            <div className="ml-3 flex-grow">
              <p className="font-semibold">Dr. Olivia Bennett</p>
              <p className="text-sm text-slate-400 truncate">You: "Thanks for the advice, doctor!"</p>
            </div>
            <span className="text-xs text-slate-500">2h ago</span>
          </div>
          <div className="bg-slate-800 p-3 rounded-lg flex items-center">
            <img src="https://picsum.photos/id/10/48/48" alt="AI Assistant" className="w-12 h-12 rounded-full" />
            <div className="ml-3 flex-grow">
              <p className="font-semibold">AI Assistant</p>
              <p className="text-sm text-slate-400 truncate">AI: "Remember to stay hydrated."</p>
            </div>
            <span className="text-xs text-slate-500">1d ago</span>
          </div>
        </div>
      </section>

      {/* Health Summary */}
      <Link to="/health-summary" className="px-4 mt-6 pb-4 block">
        <h2 className="text-lg font-semibold text-slate-300 mb-3">Health Summary</h2>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-slate-800 p-4 rounded-xl">
            <p className="text-sm text-slate-400">Blood Pressure</p>
            <p className="text-2xl font-bold mt-1">120/80</p>
            <p className="text-xs text-slate-500">mmHg</p>
          </div>
          <div className="bg-slate-800 p-4 rounded-xl">
            <p className="text-sm text-slate-400">Heart Rate</p>
            <p className="text-2xl font-bold mt-1">72</p>
            <p className="text-xs text-slate-500">bpm</p>
          </div>
          <div className="bg-slate-800 p-4 rounded-xl">
            <p className="text-sm text-slate-400">Glucose</p>
            <p className="text-2xl font-bold mt-1">95</p>
            <p className="text-xs text-slate-500">mg/dL</p>
          </div>
        </div>
      </Link>
      
      {/* Add Reminder Modal */}
      {showReminderModal && (
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-50">
            <div className="bg-slate-800 p-6 rounded-lg text-left max-w-sm mx-4 w-full">
                <h3 className="text-lg font-bold mb-4">Add Reminder</h3>
                <div className="space-y-4">
                    <input
                        type="text"
                        placeholder="Reminder description (e.g., Take medicine)"
                        value={newReminderText}
                        onChange={(e) => setNewReminderText(e.target.value)}
                        className="w-full bg-slate-700 p-2 rounded text-white"
                    />
                    <input
                        type="time"
                        value={newReminderTime}
                        onChange={(e) => setNewReminderTime(e.target.value)}
                        className="w-full bg-slate-700 p-2 rounded text-white"
                        style={{colorScheme: 'dark'}}
                    />
                </div>
                <div className="flex justify-end space-x-4 mt-6">
                    <button onClick={() => setShowReminderModal(false)} className="px-4 py-2 bg-slate-600 rounded-lg hover:bg-slate-500">Cancel</button>
                    <button onClick={handleAddReminder} className="px-4 py-2 bg-emerald-500 text-slate-900 font-bold rounded-lg hover:bg-emerald-400">Save</button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default PatientDashboard;
import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Screen from '../../components/Screen';
import { SearchIcon } from '../../constants';
import { mockDoctors } from '../../constants';

const FindDoctorScreen: React.FC = () => {
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState<'default' | 'rating'>('default');

  const sortedDoctors = useMemo(() => {
    const doctors = [...mockDoctors];
    if (sortBy === 'rating') {
      doctors.sort((a, b) => b.rating - a.rating);
    }
    return doctors;
  }, [sortBy]);

  return (
    <Screen title="Find a Doctor" showBackButton onBack={() => navigate(-1)}>
      <div className="p-4 space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, specialty..."
            className="w-full bg-slate-800 border border-slate-700 rounded-full py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        {/* Filters */}
        <div className="flex justify-between items-center">
            <div className="flex space-x-2 overflow-x-auto pb-2">
                <button className="px-4 py-2 text-sm bg-emerald-500 text-slate-900 rounded-full font-semibold flex-shrink-0">All</button>
                <button className="px-4 py-2 text-sm bg-slate-700 text-slate-300 rounded-full font-semibold flex-shrink-0">Specialization</button>
            </div>
            <button 
                onClick={() => setSortBy(sortBy === 'rating' ? 'default' : 'rating')}
                className={`px-4 py-2 text-sm rounded-full font-semibold flex-shrink-0 transition-colors ${sortBy === 'rating' ? 'bg-emerald-500/30 text-emerald-300' : 'bg-slate-700 text-slate-300'}`}
            >
                Sort by Rating
            </button>
        </div>
        
        {/* Doctor List */}
        <div className="space-y-4">
          {sortedDoctors.map(doctor => (
            <div key={doctor.id} className="bg-slate-800 p-4 rounded-xl flex flex-col space-y-4">
                <div className="flex items-center space-x-4">
                    <img src={doctor.avatar} alt={doctor.name} className="w-16 h-16 rounded-full" />
                    <div className="flex-grow">
                        <div className="flex justify-between items-start">
                           <div>
                             <h3 className="text-lg font-bold text-white">{doctor.name}</h3>
                             <p className="text-slate-400">{doctor.specialty}</p>
                           </div>
                           <span className={`mt-1 inline-block px-2 py-0.5 text-xs font-semibold rounded-full ${doctor.availability === 'Available' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-600 text-slate-300'}`}>
                                {doctor.availability}
                           </span>
                        </div>
                        <div className="flex items-center mt-1">
                            <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                            <span className="text-slate-300 font-semibold">{doctor.rating}</span>
                            <span className="text-slate-400 ml-1">({doctor.reviews} reviews)</span>
                        </div>
                    </div>
                </div>
                 <Link 
                    to={doctor.availability === 'Available' ? `/book/${doctor.id}` : '#'} 
                    className={`w-full text-center font-bold py-3 rounded-lg transition ${doctor.availability === 'Available' ? 'bg-emerald-500 text-slate-900 hover:bg-emerald-400' : 'bg-slate-700 text-slate-500 cursor-not-allowed'}`}
                    onClick={(e) => doctor.availability !== 'Available' && e.preventDefault()}
                >
                    Book Appointment
                </Link>
            </div>
          ))}
        </div>
      </div>
    </Screen>
  );
};

export default FindDoctorScreen;
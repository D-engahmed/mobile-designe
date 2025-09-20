
import React, { useContext, useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Screen from '../../components/Screen';
import { AppContext } from '../../App';
import { AppContextType } from '../../types';
import { StarIcon } from '../../constants';

const StarRating: React.FC<{ rating: number; setRating: (rating: number) => void }> = ({ rating, setRating }) => {
    return (
        <div className="flex space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} onClick={() => setRating(star)}>
                    <StarIcon
                        className="w-8 h-8"
                        fill={star <= rating ? 'currentColor' : 'none'}
                        stroke="currentColor"
                        strokeWidth={star <= rating ? 0 : 1.5}
                    />
                </button>
            ))}
        </div>
    );
};

const ProfileScreen: React.FC = () => {
    const navigate = useNavigate();
    const { logout } = useContext(AppContext) as AppContextType;
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
    
    useEffect(() => {
        const savedFeedback = localStorage.getItem('appFeedback');
        if (savedFeedback) {
            const { rating: savedRating, comment: savedComment } = JSON.parse(savedFeedback);
            setRating(savedRating);
            setComment(savedComment);
            setFeedbackSubmitted(true);
        }
    }, []);

    const handleFeedbackSubmit = () => {
        if(rating === 0) {
            alert("Please provide a rating.");
            return;
        }
        localStorage.setItem('appFeedback', JSON.stringify({ rating, comment }));
        setFeedbackSubmitted(true);
    };

    return (
        <Screen title="Profile" showBackButton onBack={() => navigate(-1)}>
            <div className="p-4 flex flex-col items-center">
                <img src="https://picsum.photos/id/1005/100/100" alt="User" className="w-24 h-24 rounded-full border-4 border-emerald-500" />
                <h2 className="text-2xl font-bold mt-4">Ethan Carter</h2>
                <p className="text-slate-400">St. Luke's Hospital</p>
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
                    <h3 className="text-lg font-semibold mb-3">App Settings</h3>
                     <div className="divide-y divide-slate-700">
                        <div className="flex items-center justify-between py-3">
                             <div className="flex items-center">
                                <svg className="w-5 h-5 text-slate-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                                <span className="text-slate-300">Notifications</span>
                            </div>
                            <button className="w-12 h-6 rounded-full bg-slate-600 flex items-center transition-colors focus:outline-none">
                                <span className="w-5 h-5 bg-white rounded-full shadow-md transform transition-transform translate-x-1"></span>
                            </button>
                        </div>
                        <Link to="/subscription" className="flex items-center justify-between py-3">
                            <div className="flex items-center">
                                <svg className="w-5 h-5 text-slate-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
                                <span className="text-slate-300">Subscription</span>
                            </div>
                            <svg className="w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                        </Link>
                    </div>
                </div>

                <div className="bg-slate-800 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-3">Submit Feedback</h3>
                    {feedbackSubmitted ? (
                        <div className="text-center py-4 text-emerald-400">
                            <p>Thank you for your feedback!</p>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center space-y-4">
                            <StarRating rating={rating} setRating={setRating} />
                            <textarea
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                placeholder="Tell us what you think..."
                                className="w-full h-24 bg-slate-700 p-2 rounded text-white resize-none"
                            />
                            <button
                                onClick={handleFeedbackSubmit}
                                className="w-full bg-emerald-500 text-slate-900 font-bold py-2 rounded-lg hover:bg-emerald-400"
                            >
                                Submit
                            </button>
                        </div>
                    )}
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

export default ProfileScreen;
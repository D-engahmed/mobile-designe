
import React, { useContext, useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Screen from '../../components/Screen';
import { SearchIcon, CartIcon } from '../../constants';
import { mockMedications } from '../../constants';
import { CartContext } from '../../context/CartContext';
import { CartContextType } from '../../types';

const PharmacyScreen: React.FC = () => {
    const navigate = useNavigate();
    const { cart } = useContext(CartContext) as CartContextType;
    const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredMedications = useMemo(() => {
        if (!searchQuery) {
            return mockMedications;
        }
        return mockMedications.filter(med =>
            med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            med.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

    const cartIconHeader = (
        <Link to="/cart" className="relative text-slate-400 hover:text-white">
            <CartIcon className="h-6 w-6" />
            {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-white">{cartItemCount}</span>
            )}
        </Link>
    );

  return (
    <Screen title="Pharmacy" showBackButton onBack={() => navigate(-1)} headerRight={cartIconHeader}>
        <div className="p-4 space-y-6">
            {/* Search Bar */}
            <div className="relative">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                    type="text"
                    placeholder="Search for medications..."
                    className="w-full bg-slate-800 border border-slate-700 rounded-full py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Popular Medications */}
            <div>
                <h2 className="text-xl font-bold text-white mb-4">Popular Medications</h2>
                <div className="flex space-x-4 overflow-x-auto pb-4 -mx-4 px-4">
                    {mockMedications.slice(0, 3).map(med => (
                        <Link to={`/pharmacy/${med.id}`} key={med.id} className="flex-shrink-0 w-36">
                            <img src={med.image} alt={med.name} className="w-full h-36 object-cover rounded-lg" />
                            <h3 className="font-semibold mt-2 text-white">{med.name}</h3>
                            <p className="text-sm text-slate-400">{med.description}</p>
                        </Link>
                    ))}
                </div>
            </div>

            {/* All Medications */}
            <div>
                <h2 className="text-xl font-bold text-white mb-4">All Medications</h2>
                <div className="space-y-3">
                    {filteredMedications.length > 0 ? (
                        filteredMedications.map(med => (
                            <Link to={`/pharmacy/${med.id}`} key={med.id} className="bg-slate-800 p-3 rounded-lg flex items-center hover:bg-slate-700 transition">
                                <img src={med.image} alt={med.name} className="w-16 h-16 object-cover rounded-md" />
                                <div className="ml-4 flex-grow">
                                    <h3 className="font-semibold text-white">{med.name}</h3>
                                    <p className="text-sm text-slate-400">{med.description}</p>
                                </div>
                                <span className="font-bold text-emerald-400">${med.price.toFixed(2)}</span>
                            </Link>
                        ))
                    ) : (
                        <div className="text-center text-slate-500 py-8">
                            <p>No medications found for "{searchQuery}".</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    </Screen>
  );
};

export default PharmacyScreen;

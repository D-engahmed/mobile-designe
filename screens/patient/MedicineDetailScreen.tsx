
import React, { useContext, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Screen from '../../components/Screen';
import { mockMedications } from '../../constants';
import { CartContext } from '../../context/CartContext';
import { CartContextType } from '../../types';
import { CartIcon } from '../../constants';

const MedicineDetailScreen: React.FC = () => {
    const navigate = useNavigate();
    const { medicineId } = useParams<{ medicineId: string }>();
    const medicine = mockMedications.find(m => m.id === parseInt(medicineId || ''));
    const { cart, addToCart } = useContext(CartContext) as CartContextType;
    const [isAdded, setIsAdded] = useState(false);

    const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    const cartIconHeader = (
        <Link to="/cart" className="relative text-slate-400 hover:text-white">
            <CartIcon className="h-6 w-6" />
            {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-white">{cartItemCount}</span>
            )}
        </Link>
    );

    if (!medicine) {
        return (
            <Screen title="Error" showBackButton onBack={() => navigate(-1)}>
                <div className="p-4 text-center">
                    <p>Medication not found.</p>
                    <Link to="/pharmacy" className="mt-4 inline-block text-emerald-400">
                        Back to Pharmacy
                    </Link>
                </div>
            </Screen>
        );
    }
    
    const handleAddToCart = () => {
        addToCart(medicine);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000); // Reset after 2 seconds
    };

    return (
        <Screen title={medicine.name} showBackButton onBack={() => navigate(-1)} headerRight={cartIconHeader}>
            <div className="p-4 space-y-6">
                <div className="bg-slate-800 p-4 rounded-xl flex flex-col items-center text-center">
                    <img src={medicine.image} alt={medicine.name} className="w-48 h-48 object-cover rounded-lg mb-4" />
                    <h2 className="text-2xl font-bold text-white">{medicine.name}</h2>
                    <p className="text-slate-400">{medicine.description}</p>
                    <p className="text-3xl font-bold text-emerald-400 mt-2">${medicine.price.toFixed(2)}</p>
                </div>

                <div className="space-y-4">
                    <div className="bg-slate-800 p-4 rounded-lg">
                        <h3 className="text-lg font-semibold text-white mb-2">Dosage</h3>
                        <p className="text-slate-300">{medicine.dosage}</p>
                    </div>

                    <div className="bg-slate-800 p-4 rounded-lg">
                        <h3 className="text-lg font-semibold text-white mb-2">Possible Side Effects</h3>
                        <ul className="list-disc list-inside text-slate-300 space-y-1">
                            {medicine.sideEffects.map((effect, index) => (
                                <li key={index}>{effect}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="bg-slate-800 p-4 rounded-lg">
                        <h3 className="text-lg font-semibold text-white mb-2">Precautions</h3>
                        <p className="text-slate-300">{medicine.precautions}</p>
                    </div>
                </div>

                <div className="pt-4">
                    <button 
                        onClick={handleAddToCart}
                        className={`w-full font-bold py-4 rounded-xl transition ${isAdded ? 'bg-green-600 text-white' : 'bg-emerald-500 text-slate-900 hover:bg-emerald-400'}`}
                    >
                        {isAdded ? 'Added to Cart!' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        </Screen>
    );
};

export default MedicineDetailScreen;

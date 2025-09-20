
import React, { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Screen from '../../components/Screen';
import { CartContext } from '../../context/CartContext';
import { CartContextType } from '../../types';

const CartScreen: React.FC = () => {
    const navigate = useNavigate();
    const { cart, removeFromCart, clearCart, getCartTotal } = useContext(CartContext) as CartContextType;
    const [showConfirm, setShowConfirm] = useState(false);
    const total = getCartTotal();

    const handleCheckout = () => {
        const pharmacyOrder = {
            type: 'pharmacy',
            items: cart,
            total,
        };
        navigate('/checkout', { state: { order: pharmacyOrder } });
    }

    const handleConfirmClear = () => {
        clearCart();
        setShowConfirm(false);
    }

    return (
        <Screen title="My Cart" showBackButton onBack={() => navigate(-1)}>
            <div className="p-4 flex flex-col h-full">
                {cart.length === 0 ? (
                    <div className="flex-grow flex flex-col items-center justify-center text-center">
                        <svg className="w-16 h-16 text-slate-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                        <h3 className="text-xl font-bold text-white">Your cart is empty</h3>
                        <p className="text-slate-400 mt-1">Add items from the pharmacy to get started.</p>
                        <Link to="/pharmacy" className="mt-6 bg-emerald-500 text-slate-900 font-bold py-2 px-6 rounded-full hover:bg-emerald-400 transition">
                            Go to Pharmacy
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="flex justify-end mb-2">
                             <button onClick={() => setShowConfirm(true)} className="text-sm text-red-400 hover:text-red-300">Clear Cart</button>
                        </div>
                        <div className="flex-grow overflow-y-auto space-y-3 -mx-4 px-4 pb-2">
                            {cart.map(item => (
                                <div key={item.medication.id} className="bg-slate-800 p-3 rounded-lg flex items-center">
                                    <img src={item.medication.image} alt={item.medication.name} className="w-16 h-16 object-cover rounded-md" />
                                    <div className="ml-4 flex-grow">
                                        <h3 className="font-semibold text-white">{item.medication.name}</h3>
                                        <p className="text-sm text-slate-400">Quantity: {item.quantity}</p>
                                        <p className="font-semibold text-emerald-400">${(item.medication.price * item.quantity).toFixed(2)}</p>
                                    </div>
                                    <button onClick={() => removeFromCart(item.medication.id)} className="text-slate-500 hover:text-red-400 p-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                    </button>
                                </div>
                            ))}
                        </div>
                        <div className="flex-shrink-0 pt-4 border-t border-slate-700">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-lg text-slate-300">Total</span>
                                <span className="text-2xl font-bold text-white">${total.toFixed(2)}</span>
                            </div>
                            <button 
                                onClick={handleCheckout}
                                className="w-full text-center block bg-emerald-500 text-slate-900 font-bold py-3 rounded-xl hover:bg-emerald-400 transition">
                                Proceed to Checkout
                            </button>
                        </div>
                    </>
                )}
            </div>
            
            {showConfirm && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-50">
                    <div className="bg-slate-800 p-6 rounded-lg text-center max-w-sm mx-4">
                        <h3 className="text-lg font-bold">Clear Cart</h3>
                        <p className="text-slate-400 my-2">Are you sure you want to clear your cart?</p>
                        <div className="flex justify-center space-x-4 mt-4">
                            <button onClick={() => setShowConfirm(false)} className="px-6 py-2 bg-slate-600 rounded-lg hover:bg-slate-500">No</button>
                            <button onClick={handleConfirmClear} className="px-6 py-2 bg-red-500 text-white font-bold rounded-lg hover:bg-red-400">Yes</button>
                        </div>
                    </div>
                </div>
            )}
        </Screen>
    );
};

export default CartScreen;
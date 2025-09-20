
import React, { useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Screen from '../../components/Screen';
import { CartContext } from '../../context/CartContext';
import { CartContextType } from '../../types';

const CheckoutScreen: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { clearCart } = useContext(CartContext) as CartContextType;
    const { order } = location.state || {};
    
    if (!order) {
        return (
            // FIX: The `showBackButton` prop should be a boolean, and the navigation function should be passed to `onBack`.
            <Screen title="Error" showBackButton onBack={() => navigate(-1)}>
                <p className="p-4 text-center">No order details found. Please try again.</p>
            </Screen>
        );
    }

    const handlePayment = () => {
        // Mock payment processing
        if(order.type === 'pharmacy'){
            clearCart();
            // In a real app, you would navigate to an order summary page.
            // For now, we go to a generic confirmation.
            const confirmationState = {
                title: "Order Placed!",
                message: "Your medication is on its way."
            };
             navigate('/booking-confirmation', { state: confirmationState });
        } else if (order.type === 'appointment') {
             const confirmationState = {
                title: "Appointment Confirmed!",
                message: `Your appointment with ${order.doctor.name} has been successfully booked.`,
                doctor: order.doctor,
                date: order.date,
                time: order.time
            };
            navigate('/booking-confirmation', { state: confirmationState });
        }
    };
    
    const renderOrderSummary = () => {
        if(order.type === 'pharmacy'){
            return (
                <div className="space-y-2">
                    {order.items.map(item => (
                        <div key={item.medication.id} className="flex justify-between">
                            <span>{item.medication.name} x{item.quantity}</span>
                            <span>${(item.medication.price * item.quantity).toFixed(2)}</span>
                        </div>
                    ))}
                </div>
            )
        }
        if(order.type === 'appointment'){
             return (
                <div className="space-y-2">
                    <div className="flex justify-between">
                        <span>Consultation with {order.doctor.name}</span>
                        <span>${order.price.toFixed(2)}</span>
                    </div>
                </div>
             )
        }
        return null;
    }
    
    const getTotal = () => {
        return order.type === 'pharmacy' ? order.total : order.price;
    }

    return (
        // FIX: The `showBackButton` prop should be a boolean, and the navigation function should be passed to `onBack`.
        <Screen title="Checkout" showBackButton onBack={() => navigate(-1)}>
            <div className="p-4 space-y-6">
                <div className="bg-slate-800 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-3 border-b border-slate-700 pb-2">Order Summary</h3>
                    <div className="text-slate-300">
                        {renderOrderSummary()}
                    </div>
                    <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-700">
                        <span className="text-lg font-bold">Total</span>
                        <span className="text-xl font-bold text-emerald-400">${getTotal().toFixed(2)}</span>
                    </div>
                </div>

                <div className="bg-slate-800 p-4 rounded-lg">
                     <h3 className="text-lg font-semibold mb-3">Payment Details (Mock)</h3>
                     <div className="space-y-3">
                        <input type="text" placeholder="Card Number" className="w-full bg-slate-700 p-2 rounded" />
                        <div className="flex space-x-3">
                            <input type="text" placeholder="MM/YY" className="w-1/2 bg-slate-700 p-2 rounded" />
                            <input type="text" placeholder="CVC" className="w-1/2 bg-slate-700 p-2 rounded" />
                        </div>
                     </div>
                </div>

                <div className="pt-4">
                     <button
                        onClick={handlePayment}
                        className="w-full bg-emerald-500 text-slate-900 font-bold py-4 rounded-xl hover:bg-emerald-400 transition"
                    >
                        Pay ${getTotal().toFixed(2)}
                    </button>
                </div>
            </div>
        </Screen>
    );
};

export default CheckoutScreen;
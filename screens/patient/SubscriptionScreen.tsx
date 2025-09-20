
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Screen from '../../components/Screen';
import { subscriptionPlans } from '../../constants';
import { SubscriptionPlan } from '../../types';


const SubscriptionScreen: React.FC = () => {
    const navigate = useNavigate();

    const handleChoosePlan = (plan: SubscriptionPlan) => {
        // Navigate to a generic checkout for subscription
        const subscriptionOrder = {
            type: 'subscription',
            planName: plan.name,
            price: parseFloat(plan.price.replace(/[^0-9.-]+/g, "")), // Extract price
        };
        if(isNaN(subscriptionOrder.price)){ // Handle free plan
            alert("You've selected the Basic plan!");
            return;
        }
        navigate('/checkout', { state: { order: subscriptionOrder } });
    };

    return (
        <Screen title="Subscription Plans" showBackButton onBack={() => navigate(-1)}>
            <div className="p-4 space-y-6">
                <div className="text-center">
                    <h2 className="text-2xl font-bold">Choose Your Plan</h2>
                    <p className="text-slate-400 mt-1">Unlock more features with HealU Plus or Family.</p>
                </div>

                <div className="space-y-4">
                    {subscriptionPlans.map(plan => (
                        <div key={plan.id} className={`bg-slate-800 p-5 rounded-xl border-2 ${plan.isPopular ? 'border-emerald-500' : 'border-slate-700'}`}>
                            {plan.isPopular && <span className="bg-emerald-500 text-slate-900 text-xs font-bold px-2 py-1 rounded-full absolute -mt-8 ml-4">POPULAR</span>}
                            <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                            <p className="text-3xl font-extrabold my-3">
                                {plan.price.includes('/') ? (
                                    <>
                                        <span className="text-white">{plan.price.split('/')[0]}</span>
                                        <span className="text-slate-400 text-base font-normal">/{plan.price.split('/')[1]}</span>
                                    </>
                                ) : (
                                    <span className="text-white">{plan.price}</span>
                                )}
                            </p>
                            <ul className="space-y-2 mb-6">
                                {plan.features.map(feature => (
                                    <li key={feature} className="flex items-center text-slate-300">
                                        <svg className="w-4 h-4 text-emerald-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <button
                                onClick={() => handleChoosePlan(plan)}
                                className={`w-full font-bold py-3 rounded-lg transition ${plan.isPopular ? 'bg-emerald-500 text-slate-900 hover:bg-emerald-400' : 'bg-slate-700 text-white hover:bg-slate-600'}`}
                            >
                                {plan.id === 'basic' ? 'Current Plan' : 'Choose Plan'}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </Screen>
    );
};

export default SubscriptionScreen;

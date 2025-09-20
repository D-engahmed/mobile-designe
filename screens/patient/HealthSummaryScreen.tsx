import React from 'react';
import { useNavigate } from 'react-router-dom';
import Screen from '../../components/Screen';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, Area } from 'recharts';
import { healthSummaryData } from '../../constants';

const HealthSummaryScreen: React.FC = () => {
    const navigate = useNavigate();

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-slate-700/80 backdrop-blur-sm p-3 rounded-lg border border-slate-600 shadow-lg">
                    <p className="label text-sm text-slate-300">{`${label}`}</p>
                    <p className="intro text-xs" style={{ color: '#82ca9d' }}>{`Heart Rate: ${payload[0].value}`}</p>
                    <p className="intro text-xs" style={{ color: '#8884d8' }}>{`Glucose: ${payload[1].value}`}</p>
                     <p className="intro text-xs text-amber-400">{`Blood Pressure: ${payload[2].payload.bp_systolic}/${payload[2].payload.bp_diastolic}`}</p>
                </div>
            );
        }
        return null;
    };


    return (
        <Screen title="Health Summary" showBackButton onBack={() => navigate(-1)}>
            <div className="p-4 space-y-6">
                {/* Health Trends Chart */}
                <div className="bg-slate-800 p-4 rounded-xl">
                    <h3 className="text-lg font-semibold text-slate-200 mb-1">Health Trends</h3>
                    <p className="text-sm text-slate-400 mb-4">Last 30 Days</p>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                             <ComposedChart data={healthSummaryData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" />
                                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tick={{ transform: 'translate(0, 5)' }} />
                                <YAxis yAxisId="left" stroke="#82ca9d" fontSize={10} orientation="left" />
                                <YAxis yAxisId="right" stroke="#8884d8" fontSize={10} orientation="right" />
                                <Tooltip content={<CustomTooltip />} />
                                <Line yAxisId="left" type="monotone" dataKey="heart_rate" stroke="#82ca9d" strokeWidth={2} dot={false} name="Heart Rate" />
                                <Line yAxisId="right" type="monotone" dataKey="glucose" stroke="#8884d8" strokeWidth={2} dot={false} name="Glucose" />
                                <Area yAxisId="left" type="monotone" dataKey="bp_systolic" fill="#facc15" stroke="#facc15" fillOpacity={0.1} name="Systolic BP" />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* AI Health Insights */}
                <div className="bg-slate-800 p-4 rounded-xl">
                     <h3 className="text-lg font-semibold text-slate-200 mb-3 flex items-center">
                        <svg className="w-5 h-5 text-emerald-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                        AI Health Insights
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                        Your heart rate has been consistently in the healthy range this month. Glucose levels show good stability, suggesting effective diet management. Your blood pressure is optimal. Keep up the great work with your daily walks!
                    </p>
                </div>
                
                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-800 p-4 rounded-xl">
                        <p className="text-sm text-slate-400">Medication Adherence</p>
                        <p className="text-3xl font-bold mt-1 text-emerald-400">98%</p>
                    </div>
                     <div className="bg-slate-800 p-4 rounded-xl">
                        <p className="text-sm text-slate-400">Avg. Heart Rate</p>
                        <p className="text-3xl font-bold mt-1 text-white">71 <span className="text-base font-normal text-slate-500">bpm</span></p>
                    </div>
                </div>

                {/* Recent Doctor's Notes */}
                <div className="bg-slate-800 p-4 rounded-xl">
                    <h3 className="text-lg font-semibold text-slate-200 mb-3">Recent Doctor's Notes</h3>
                    <div className="border-l-2 border-emerald-500 pl-3">
                        <p className="text-sm text-slate-300 italic">"Patient is responding well to the new medication. Continue monitoring blood pressure twice daily. Follow-up in 3 weeks."</p>
                        <p className="text-xs text-slate-500 mt-2">- Dr. Olivia Bennett, May 20, 2024</p>
                    </div>
                </div>
            </div>
        </Screen>
    );
};

export default HealthSummaryScreen;
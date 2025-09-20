import React from 'react';
import { Medication, Doctor, SubscriptionPlan } from './types';

// Icons
export const SummaryIcon = (props: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
);

export const CartIcon = (props: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

export const ChatIcon = (props: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);

export const CalendarIcon = (props: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

export const PharmacyIcon = (props: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
);

export const ProfileIcon = (props: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

export const DashboardIcon = (props: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
);

export const PatientsIcon = (props: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.28-1.254-.743-1.674M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 0c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
    </svg>
);

export const IncomeIcon = (props: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 6v-1m0-1V4m0 2.01V5M12 20v-1m0-1v-1m0-1v-1m0-1v-1m0-1v-1m0-1v-1m0 0v-1m0 0V9m-3 6h6" />
    </svg>
);

export const BellIcon = (props: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);

export const SearchIcon = (props: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

export const PaperClipIcon = (props: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
    </svg>
);

// FIX: Add stroke and strokeWidth props to StarIcon to allow for outlined stars.
export const StarIcon = (props: { className?: string; fill?: string; stroke?: string; strokeWidth?: number | string; }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={props.className} viewBox="0 0 20 20" fill={props.fill || 'currentColor'} stroke={props.stroke} strokeWidth={props.strokeWidth}>
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

// Mock Data
export const mockDoctors: Doctor[] = [
    { id: 1, name: 'Dr. Ethan Carter', specialty: 'Cardiology', rating: 4.9, reviews: 124, avatar: 'https://picsum.photos/id/1005/100/100', availability: 'Available' },
    { id: 2, name: 'Dr. Olivia Bennett', specialty: 'Dermatology', rating: 4.8, reviews: 98, avatar: 'https://picsum.photos/id/1011/100/100', availability: 'Available' },
    { id: 3, name: 'Dr. Noah Thompson', specialty: 'Neurology', rating: 4.7, reviews: 150, avatar: 'https://picsum.photos/id/1012/100/100', availability: 'On Leave' },
];

export const mockMedications: Medication[] = [
    { 
        id: 1, name: 'Ibuprofen', description: 'Pain reliever', image: 'https://picsum.photos/seed/ibuprofen/200/200', price: 9.99,
        dosage: 'Take 1-2 tablets every 4-6 hours as needed for pain. Do not exceed 6 tablets in 24 hours.',
        sideEffects: ['Upset stomach', 'Nausea', 'Dizziness', 'Heartburn', 'Rash'],
        precautions: 'Do not use if you have a history of stomach ulcers or kidney problems. Consult a doctor if you are pregnant or breastfeeding.'
    },
    { 
        id: 2, name: 'Acetaminophen', description: 'Fever reducer', image: 'https://picsum.photos/seed/acetaminophen/200/200', price: 7.49,
        dosage: 'Take 2 caplets every 6 hours while symptoms last. Do not take more than 6 caplets in 24 hours.',
        sideEffects: ['Nausea', 'Stomach pain', 'Loss of appetite', 'Itching', 'Rash'],
        precautions: 'Severe liver damage may occur if you take more than the recommended dose. Avoid alcohol.'
    },
    { 
        id: 3, name: 'Amoxicillin', description: 'Antibiotic', image: 'https://picsum.photos/seed/amoxicillin/200/200', price: 12.50,
        dosage: 'Take as prescribed by your doctor, usually every 8 or 12 hours. Complete the full course of treatment.',
        sideEffects: ['Nausea', 'Vomiting', 'Diarrhea', 'Headache'],
        precautions: 'Prescription only. Inform your doctor of any penicillin allergies before taking.'
    },
    { 
        id: 4, name: 'Cetirizine', description: 'Allergy relief', image: 'https://picsum.photos/seed/cetirizine/200/200', price: 5.99,
        dosage: 'Take one 10 mg tablet once daily. Do not take more than one tablet in 24 hours.',
        sideEffects: ['Drowsiness', 'Tiredness', 'Dry mouth', 'Stomach pain'],
        precautions: 'Use caution when driving or operating heavy machinery. Alcohol may increase drowsiness.'
    },
    { 
        id: 5, name: 'Dextromethorphan', description: 'Cough suppressant', image: 'https://picsum.photos/seed/dextro/200/200', price: 6.75,
        dosage: 'Take 10 mL every 4-6 hours. Do not exceed 60 mL in 24 hours.',
        sideEffects: ['Dizziness', 'Lightheadedness', 'Nausea', 'Vomiting'],
        precautions: 'Do not use if you are now taking a prescription monoamine oxidase inhibitor (MAOI).'
    },
];

export const mockPatients = [
    { id: 1, name: 'Ethan Harper', lastInteraction: '2024-01-15', avatar: 'https://picsum.photos/id/237/100/100' },
    { id: 2, name: 'Olivia Bennett', lastInteraction: '2024-02-20', avatar: 'https://picsum.photos/id/238/100/100' },
    { id: 3, name: 'Noah Carter', lastInteraction: '2024-03-05', avatar: 'https://picsum.photos/id/239/100/100' },
    { id: 4, name: 'Ava Mitchell', lastInteraction: '2024-03-10', avatar: 'https://picsum.photos/id/240/100/100' },
    { id: 5, name: 'Liam Foster', lastInteraction: '2024-03-12', avatar: 'https://picsum.photos/id/241/100/100' },
];

const getFutureDate = (days: number) => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
};

export const mockAppointments = [
    { id: 1, doctor: mockDoctors[0], date: getFutureDate(5), time: '10:30 AM', status: 'upcoming' },
    { id: 2, doctor: mockDoctors[2], date: getFutureDate(12), time: '02:00 PM', status: 'upcoming' },
    { id: 3, doctor: mockDoctors[1], date: '2024-05-20', time: '11:00 AM', status: 'completed' },
    { id: 4, doctor: mockDoctors[0], date: '2024-04-15', time: '09:00 AM', status: 'completed' },
];


export const incomeData = [
    { name: 'Jan', value: 3000 },
    { name: 'Feb', value: 4500 },
    { name: 'Mar', value: 4000 },
    { name: 'Apr', value: 2500 },
    { name: 'May', value: 6000 },
    { name: 'Jun', value: 5500 },
];

export const patientHealthData = [
  { name: 'Jan', value: 65 },
  { name: 'Feb', value: 68 },
  { name: 'Mar', value: 75 },
  { name: 'Apr', value: 70 },
  { name: 'May', value: 60 },
  { name: 'Jun', value: 85 },
];

export const subscriptionPlans: SubscriptionPlan[] = [
    {
        id: 'basic',
        name: 'HealU Basic',
        price: 'Free',
        features: ['AI Medical Chat', 'Doctor Search & Booking', 'Basic Health Summary'],
    },
    {
        id: 'plus',
        name: 'HealU Plus',
        price: '$9.99/month',
        features: ['All Basic features', 'Unlimited Doctor Chats', 'Advanced Health Analytics', 'Pharmacy Discounts'],
        isPopular: true,
    },
    {
        id: 'family',
        name: 'HealU Family',
        price: '$19.99/month',
        features: ['All Plus features', 'Add up to 4 family members', 'Shared pharmacy cart', 'Family health dashboard'],
    }
];

export const healthSummaryData = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    const day = date.getDate();
    return {
        name: `${date.toLocaleString('default', { month: 'short' })} ${day}`,
        bp_systolic: 115 + Math.floor(Math.random() * 10),
        bp_diastolic: 75 + Math.floor(Math.random() * 8),
        heart_rate: 68 + Math.floor(Math.random() * 10) - 5,
        glucose: 90 + Math.floor(Math.random() * 12) - 6,
    };
});
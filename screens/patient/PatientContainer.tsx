import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { UserType } from '../../types';
import BottomNavBar from '../../components/BottomNavBar';
import PatientDashboard from './PatientDashboard';
import ChatScreen from './ChatScreen';
import FindDoctorScreen from './FindDoctorScreen';
import PharmacyScreen from './PharmacyScreen';
import PatientProfileScreen from './PatientProfileScreen';
import BookingScreen from './BookingScreen';
import BookingConfirmationScreen from './BookingConfirmationScreen';
import AppointmentsScreen from './AppointmentsScreen';
import MedicineDetailScreen from './MedicineDetailScreen';
import CartScreen from './CartScreen';
import CheckoutScreen from './CheckoutScreen';
import SubscriptionScreen from './SubscriptionScreen';
import DoctorChatScreen from './DoctorChatScreen';
import HealthSummaryScreen from './HealthSummaryScreen';

const PatientContainer: React.FC = () => {
  return (
    <>
      <main className="flex-grow overflow-hidden">
        <Routes>
          <Route path="/health-summary" element={<HealthSummaryScreen />} />
          <Route path="/dashboard" element={<PatientDashboard />} />
          <Route path="/chat" element={<ChatScreen />} />
          <Route path="/chat/doctor/:doctorId" element={<DoctorChatScreen />} />
          <Route path="/appointments" element={<AppointmentsScreen />} />
          <Route path="/find-doctor" element={<FindDoctorScreen />} />
          <Route path="/pharmacy" element={<PharmacyScreen />} />
          <Route path="/pharmacy/:medicineId" element={<MedicineDetailScreen />} />
          <Route path="/profile" element={<PatientProfileScreen />} />
          <Route path="/book/:doctorId" element={<BookingScreen />} />
          <Route path="/booking-confirmation" element={<BookingConfirmationScreen />} />
          <Route path="/cart" element={<CartScreen />} />
          <Route path="/checkout" element={<CheckoutScreen />} />
          <Route path="/subscription" element={<SubscriptionScreen />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
      <BottomNavBar userType={UserType.Patient} />
    </>
  );
};

export default PatientContainer;
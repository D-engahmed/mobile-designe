
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { UserType } from '../../types';
import BottomNavBar from '../../components/BottomNavBar';
import DoctorDashboard from './DoctorDashboard';
import PatientsListScreen from './PatientsListScreen';
import PatientDetailScreen from './PatientDetailScreen';
import IncomeScreen from './IncomeScreen';
import DoctorProfileScreen from './DoctorProfileScreen';

const DoctorContainer: React.FC = () => {
  return (
    <>
      <main className="flex-grow overflow-hidden">
        <Routes>
          <Route path="/dashboard" element={<DoctorDashboard />} />
          <Route path="/patients" element={<PatientsListScreen />} />
          <Route path="/patients/:id" element={<PatientDetailScreen />} />
          <Route path="/schedule" element={<DoctorDashboard />} /> {/* Placeholder */}
          <Route path="/income" element={<IncomeScreen />} />
          <Route path="/profile" element={<DoctorProfileScreen />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
      <BottomNavBar userType={UserType.Doctor} />
    </>
  );
};

export default DoctorContainer;

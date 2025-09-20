import React, { useState, createContext } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { UserType, AppContextType } from './types';
import PatientContainer from './screens/patient/PatientContainer';
import DoctorContainer from './screens/doctor/DoctorContainer';
import { CartProvider } from './context/CartContext';
import WelcomeScreen from './screens/WelcomeScreen';
import PatientLoginScreen from './screens/patient/PatientLoginScreen';
import DoctorLoginScreen from './screens/doctor/DoctorLoginScreen';
import SignUpScreen from './screens/SignUpScreen';

export const AppContext = createContext<AppContextType | null>(null);

const App: React.FC = () => {
  const [userType, setUserType] = useState<UserType | null>(null);
  const navigate = useNavigate();

  const login = (type: UserType) => {
    setUserType(type);
    navigate('/'); // Redirect to the authenticated app's root
  };

  const logout = () => {
    setUserType(null);
    navigate('/'); // Redirect to the welcome screen
  };

  return (
    <AppContext.Provider value={{ userType, logout }}>
      <CartProvider>
        <Routes>
          {userType === null ? (
            // Unauthenticated Routes
            <>
              <Route path="/login/patient" element={<PatientLoginScreen onLogin={login} />} />
              <Route path="/login/doctor" element={<DoctorLoginScreen onLogin={login} />} />
              <Route path="/signup" element={<SignUpScreen />} />
              <Route path="*" element={<WelcomeScreen />} />
            </>
          ) : (
            // Authenticated Routes
            <Route
              path="/*"
              element={
                <div className="h-screen w-screen max-w-md mx-auto bg-slate-900 flex flex-col">
                  {userType === UserType.Patient ? <PatientContainer /> : <DoctorContainer />}
                </div>
              }
            />
          )}
        </Routes>
      </CartProvider>
    </AppContext.Provider>
  );
};

export default App;
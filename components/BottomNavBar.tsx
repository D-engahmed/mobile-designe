import React from 'react';
import { NavLink } from 'react-router-dom';
import { UserType } from '../types';
import { ChatIcon, CalendarIcon, PharmacyIcon, ProfileIcon, DashboardIcon, PatientsIcon, IncomeIcon } from '../constants';

interface BottomNavBarProps {
  userType: UserType;
}

const NavItem: React.FC<{ to: string; icon: React.ElementType; label: string }> = ({ to, icon: Icon, label }) => {
  const activeClass = 'text-emerald-400';
  const inactiveClass = 'text-slate-400';

  return (
    <NavLink
      to={to}
      className={({ isActive }) => `${isActive ? activeClass : inactiveClass} flex flex-col items-center justify-center w-full pt-2 pb-1 hover:text-emerald-300 transition-colors`}
    >
      <Icon className="h-6 w-6 mb-1" />
      <span className="text-xs">{label}</span>
    </NavLink>
  );
};

const BottomNavBar: React.FC<BottomNavBarProps> = ({ userType }) => {
  const patientNavItems = [
    { to: '/dashboard', icon: DashboardIcon, label: 'Home' },
    { to: '/chat', icon: ChatIcon, label: 'Chat' },
    { to: '/appointments', icon: CalendarIcon, label: 'Appointments' },
    { to: '/pharmacy', icon: PharmacyIcon, label: 'Pharmacy' },
    { to: '/profile', icon: ProfileIcon, label: 'Profile' },
  ];

  const doctorNavItems = [
    { to: '/dashboard', icon: DashboardIcon, label: 'Dashboard' },
    { to: '/patients', icon: PatientsIcon, label: 'Patients' },
    { to: '/schedule', icon: CalendarIcon, label: 'Calendar' },
    { to: '/income', icon: IncomeIcon, label: 'Income' },
    { to: '/profile', icon: ProfileIcon, label: 'Profile' },
  ];

  const navItems = userType === UserType.Patient ? patientNavItems : doctorNavItems;

  return (
    <nav className="flex-shrink-0 bg-slate-800 border-t border-slate-700">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => (
          <NavItem key={item.to} {...item} />
        ))}
      </div>
    </nav>
  );
};

export default BottomNavBar;
// src/components/Dashboard/DashboardLayout.jsx

import React from 'react';
import { Outlet } from 'react-router-dom'; 
import Sidebar from './Sidebar';
// You need to import useAuth for the HeaderBar component
import { useAuth } from '../../context/AuthContext'; 
import './dashboard-layout.css';

// ------------------------------------------------------------------
// ⭐ 1. HEADER BAR COMPONENT DEFINITION ⭐
// We define it here since it's small and uses the local useAuth hook.
const HeaderBar = () => {
    // Assuming your AuthContext provides the user and logout function
    const { user, logout } = useAuth(); 
    
    return (
        <div className="header-bar">
            <span className="user-info">
                Welcome, {user?.name || 'Hospital Admin'}
            </span>
            <button onClick={logout} className="logout-btn">
                Logout
            </button>
        </div>
    );
};
// ------------------------------------------------------------------


export default function DashboardLayout() {
    return (
        <div className="dashboard-container">
            {/* 1. Sidebar */}
            <Sidebar />

            {/* 2. Main Content Area */}
            <div className="main-content">
                
                {/* 2a. Header Bar - Now defined and ready to use */}
                <HeaderBar /> 

                {/* 2b. Dynamic Content Area */}
                <div className="content-wrapper">
                    {/* Renders the content of the matching nested route (e.g., DoctorManagementPage) */}
                    <Outlet /> 
                </div>
            </div>
        </div>
    );
}
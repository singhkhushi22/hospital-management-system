// src/components/Dashboard/Sidebar.jsx

import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext'; 
import './dashboard-layout.css';

// ⭐ FIXED: All paths converted to RELATIVE for nested routing ⭐
const navItems = [
    { name: 'Dashboard', path: '.', icon: '🏠' },
    { name: 'Doctor Management', path: 'doctors', icon: '🧑‍⚕️' },
    { name: 'Pharmacy/Inventory', path: 'pharmacy', icon: '💊' },
    { name: 'Settings', path: 'settings', icon: '⚙️' },
];

export default function Sidebar() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout(); 
        navigate('/auth'); 
        console.log("Logged out.");
    };

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <h2>HMS Admin</h2>
            </div>

            <ul className="nav-menu">
                {navItems.map((item) => (
                    <li key={item.name} className="nav-item">
                        <NavLink 
                            to={item.path}
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                            end={item.path === '.'}  // prevents multiple highlights
                        >
                            <span className="nav-icon">{item.icon}</span>
                            {item.name}
                        </NavLink>
                    </li>
                ))}

                <li className="nav-item">
                    <button 
                        onClick={handleLogout} 
                        className="nav-link" 
                        style={{ width: '100%', border: 'none', background: 'none' }}
                    >
                        <span className="nav-icon">🚪</span>
                        Logout
                    </button>
                </li>
            </ul>
        </div>
    );
}

import React from 'react';
import { useAuth } from '../../context/AuthContext';

const Dashboard = () => {
    const { logout, user } = useAuth();
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-elan-alabaster">
            <h1 className="font-serif text-2xl md:text-3xl tracking-widest uppercase text-elan-noir mb-2">
                STYLE PORTAL
            </h1>
            <p className="text-sm tracking-wide text-elan-muted mb-6">
                Welcome back, {user?.name || 'Stylist Member'}.
            </p>
            <button 
                onClick={logout} 
                className="px-6 py-3 text-xs uppercase tracking-widest font-semibold border border-elan-noir hover:bg-elan-noir hover:text-white transition-all duration-300"
            >
                Sign Out
            </button>
        </div>
    );
};

export default Dashboard;
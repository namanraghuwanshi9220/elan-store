import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import AppRoutes from './routes/AppRoutes';

/* Only import the active, consolidated stylesheets */
import './styles/variables.css';
import './styles/globals.css';

const App = () => {
    return (
        /* Configured basename to /app for secure isolated routing */
        <Router basename="/app"> 
            <AuthProvider>
                <div className="min-h-screen bg-elan-alabaster selection:bg-elan-gold selection:text-elan-white">
                    <AppRoutes />
                </div>
            </AuthProvider>
        </Router>
    );
};

export default App;
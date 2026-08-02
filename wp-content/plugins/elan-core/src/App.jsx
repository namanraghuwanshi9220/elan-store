import React, { useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import AppRoutes from './routes/AppRoutes';

/* Only import the active, consolidated stylesheets */
import './styles/variables.css';
import './styles/globals.css';

const App = () => {
    useEffect(() => {
        // Find the standard WordPress header rendered by get_header()
        const header = document.querySelector(".site-header") || document.querySelector("header");
        
        if (header) {
            const observer = new ResizeObserver((entries) => {
                for (let entry of entries) {
                    const exactHeight = entry.target.offsetHeight;
                    // Dynamically set the CSS variable on the document element
                    document.documentElement.style.setProperty("--header-height", `${exactHeight}px`);
                }
            });
            
            observer.observe(header);
            
            // Clean up the observer when the component unmounts
            return () => observer.disconnect();
        }
    }, []);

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
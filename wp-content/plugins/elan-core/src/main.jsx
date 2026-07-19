import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const container = document.getElementById('elan-react-root');

if (container) {
    ReactDOM.createRoot(container).render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
}
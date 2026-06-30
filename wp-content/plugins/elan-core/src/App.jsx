import React from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';

// Simple Page Components (Inhe aap baad mein detail mein design kar sakte hain)
const QuizStep1 = () => (
    <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Step 1: Apne Fit aur Size ko select karein</h2>
        <p>Aapki height aur weight kya hai?</p>
        <Link to="/step-2" style={btnStyle}>Next Step</Link>
    </div>
);

const QuizStep2 = () => (
    <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Step 2: Apni Style Preference select karein</h2>
        <p>Kya aapko casual outfits pasand hain?</p>
        <Link to="/step-1" style={btnStyle}>Back</Link>
        <Link to="/step-3" style={btnStyle}>Next Step</Link>
    </div>
);

const QuizStep3 = () => (
    <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Step 3: Aapka Budget kya hai?</h2>
        <p>Ek jeans ke liye aap kitna kharch kar sakte hain?</p>
        <Link to="/step-2" style={btnStyle}>Back</Link>
        <button onClick={() => alert('Quiz Submitted!')} style={btnStyle}>Submit Quiz</button>
    </div>
);

function App() {
    return (
        <Router>
            <div className="elan-app-container">
                <Routes>
                    <Route path="/" element={<QuizStep1 />} />
                    <Route path="/step-1" element={<QuizStep1 />} />
                    <Route path="/step-2" element={<QuizStep2 />} />
                    <Route path="/step-3" element={<QuizStep3 />} />
                </Routes>
            </div>
        </Router>
    );
}

// Simple Temporary Styling for Buttons
const btnStyle = {
    display: 'inline-block',
    padding: '10px 20px',
    margin: '10px',
    backgroundColor: '#000',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '4px',
    border: 'none',
    cursor: 'pointer'
};

export default App;

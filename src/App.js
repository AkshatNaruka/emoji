// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Emojis';
import AIEmoji from './components/aiemoji';
import Navbar from './components/Navbar';
import './App.css'; 

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ai-emoji" element={<AIEmoji />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

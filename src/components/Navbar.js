// src/components/Navbar.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun, faMoon } from '@fortawesome/free-solid-svg-icons';

const Navbar = () => {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-gray-900 text-white shadow-md">
      <div className="text-2xl font-semibold">
        <Link to="/" className="hover:text-gray-300 transition-colors duration-300">emojis.dev</Link>
      </div>
      <div className="flex gap-4">
        <Link to='/ai-emoji' className="bg-gray-800 text-white rounded-md px-4 py-2 hover:bg-gray-700 transition-colors duration-300">AI Emoji</Link>
        <button
          onClick={toggleTheme}
          className="bg-gray-800 text-white rounded-md px-4 py-2 hover:bg-gray-700 transition-colors duration-100"
        >
          <FontAwesomeIcon icon={theme === 'light' ? faMoon : faSun} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

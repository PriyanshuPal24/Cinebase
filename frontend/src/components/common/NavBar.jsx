import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Film, LogOut } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation(); 
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Helper function to dynamically check storage state
  const checkTokenStatus = () => {
    const token = localStorage.getItem('access_token');
    setIsLoggedIn(!!token);
  };

  useEffect(() => {
    // 1. Run immediately on component load or mount to sync states instantly
    checkTokenStatus();

    // 2. Custom event listener callback for internal actions
    const handleAuthEvent = (e) => {
      if (e.detail && typeof e.detail.loggedIn === "boolean") {
        setIsLoggedIn(e.detail.loggedIn);
      } else {
        checkTokenStatus();
      }
    };

    window.addEventListener("authChange", handleAuthEvent);
    
    return () => {
      window.removeEventListener("authChange", handleAuthEvent);
    };
  }, [location]); // Re-runs layout analysis on page navigation loops

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    
    // Broadcast logout state change instantly
    const logoutEvent = new CustomEvent("authChange", { detail: { loggedIn: false } });
    window.dispatchEvent(logoutEvent);
    
    navigate('/login');
  };

  const activeStyle = ({ isActive }) => 
    `text-sm font-medium transition ${isActive ? 'text-blue-400 font-semibold' : 'text-slate-400 hover:text-white'}`;

  return (
    <nav className="bg-slate-950 border-b border-slate-800 text-white sticky top-0 z-50 backdrop-blur-md bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 text-2xl font-black tracking-wider text-blue-500 hover:text-blue-400 transition">
            <Film fill="currentColor" size={24} />
            CineBase
          </Link>

          <div className="flex items-center space-x-6">
            <NavLink to="/" className={activeStyle}>Home</NavLink>
            <NavLink to="/search" className={activeStyle}>Search</NavLink>
            <NavLink to="/profile" className={activeStyle}>Profile</NavLink>
            
            {isLoggedIn ? (
              <button 
                onClick={handleLogout} 
                className="text-sm font-semibold bg-slate-900 border border-slate-800 hover:bg-slate-800 text-red-400 hover:text-red-300 px-4 py-2 rounded-lg transition shadow-md flex items-center gap-1.5"
              >
                <LogOut size={14} /> 
                Logout
              </button>
            ) : (
              <Link to="/login" className="text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition shadow-md shadow-blue-600/10">
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

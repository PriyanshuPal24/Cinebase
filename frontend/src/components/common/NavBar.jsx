import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Film } from 'lucide-react';

export default function Navbar() {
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
            <Link to="/login" className="text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition shadow-md shadow-blue-600/10">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

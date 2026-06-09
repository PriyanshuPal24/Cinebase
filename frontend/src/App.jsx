import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout Global Infrastructure Component
import Navbar from './components/common/Navbar';

// Page Level View Component Modules
import Home from './pages/Home';
import MovieDetail from './pages/MovieDetail';
import Search from './pages/Search';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import NotFound from './pages/Notfound';

export default function App() {
  return (
    <Router>
      <div className="bg-slate-900 min-h-screen text-slate-100 flex flex-col antialiased selection:bg-blue-500 selection:text-white">
        {/* Global Component remains present on all page paths */}
        <Navbar />
        
        {/* Structural View Switcher Router Layout */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/search" element={<Search />} />
            <Route path="/movie/:id" element={<MovieDetail />} />
            <Route path="/profile" element={<Profile />} />
            
            {/* Catch all broken urls */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

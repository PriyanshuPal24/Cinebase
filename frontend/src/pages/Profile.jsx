import React, { useState, useEffect } from 'react';
import { User, Layers, Loader2, LogOut, Trash2, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [favorites, setFavorites] = useState([]); // Holds only this user's logged-in favorites
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfileAndFavorites = async () => {
      const token = localStorage.getItem('access_token');
      
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        // 1. Fetch authenticated profile data
        const profileResponse = await fetch('http://localhost:8000/api/users/me', {
          method: 'GET',
          headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!profileResponse.ok) {
          localStorage.removeItem('access_token');
          // Broadcast auth change to navbar
          window.dispatchEvent(new CustomEvent("authChange", { detail: { loggedIn: false } }));
          navigate('/login');
          return;
        }

        const profileData = await profileResponse.json();
        setProfile(profileData);

        // 2. Fetch only this logged-in user's favorites from GET /api/library
        const libraryResponse = await fetch('http://localhost:8000/api/library', {
          method: 'GET',
          headers: { 'Authorization': `Bearer ${token}` }
        });

        if (libraryResponse.ok) {
          const libraryData = await libraryResponse.json();
          setFavorites(libraryData);
        }
      } catch (err) {
        console.error("Profile/Library sync issue:", err);
        setError("Could not retrieve account connection parameters.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfileAndFavorites();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    // Broadcast event to keep Navbar in sync instantly
    window.dispatchEvent(new CustomEvent("authChange", { detail: { loggedIn: false } }));
    navigate('/login');
  };

  // MATCHES SWAGGER: Hits DELETE /api/library/{id}
  const handleRemoveFavorite = async (id) => {
    const token = localStorage.getItem('access_token');

    try {
      const response = await fetch(`http://localhost:8000/api/library/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        setFavorites((prev) => prev.filter((item) => item.id !== id));
      } else {
        alert("Failed to remove item from your favorites.");
      }
    } catch (err) {
      console.error("Remove favorite error:", err);
    }
  };

  const handleDeleteAccount = async () => {
    const confirmDelete = window.confirm(
      "Are you absolutely sure you want to delete your account? This action is permanent and cannot be undone."
    );

    if (!confirmDelete) return;

    const token = localStorage.getItem('access_token');
    try {
      const response = await fetch(`http://localhost:8000/api/users/${profile.id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        localStorage.removeItem('access_token');
        window.dispatchEvent(new CustomEvent("authChange", { detail: { loggedIn: false } }));
        alert("Your account has been successfully purged from our servers.");
        navigate('/register');
      } else {
        const result = await response.json();
        alert(result.detail || "Failed to process the account deletion request.");
      }
    } catch (err) {
      console.error("Account destruction pipeline error:", err);
      alert("A network error occurred while attempting to delete your account.");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh] text-slate-400 gap-3">
        <Loader2 className="animate-spin text-blue-500" size={20} />
        <p className="text-sm font-semibold tracking-widest uppercase animate-pulse">
          Synchronizing User Metadata...
        </p>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl p-4 text-sm font-medium text-center">
          {error || "Session validation lost. Please attempt to login again."}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Account Info Panel */}
      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-linear-to-r from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg text-white shrink-0">
            <User size={36} />
          </div>
          <div className="text-center sm:text-left space-y-1">
            <h2 className="text-2xl font-black text-white">{profile.username}</h2>
            <p className="text-sm text-slate-400">{profile.email}</p>
            <div className="inline-block bg-slate-900 border border-slate-800 text-xs px-2.5 py-1 rounded-md text-slate-400 mt-2">
              UID: #{profile.id}
            </div>
          </div>
        </div>

        {/* Action Buttons Panel */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <button
            onClick={handleLogout}
            className="bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 px-4 py-2.5 rounded-xl text-sm font-bold transition flex items-center gap-2 justify-center"
          >
            <LogOut size={16} /> Logout
          </button>
          
          <button
            onClick={handleDeleteAccount}
            className="bg-red-950/20 hover:bg-red-950/40 border border-red-900/30 hover:border-red-900/60 text-red-400 px-4 py-2.5 rounded-xl text-sm font-bold transition flex items-center gap-2 justify-center"
          >
            <Trash2 size={16} /> Delete Account
          </button>
        </div>
      </div>

      {/* Dynamic Favorites Display Matrix */}
      <div className="grid grid-cols-1">
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2">
            <Layers size={18} className="text-rose-500" /> Favorite Collections
          </h3>
          
          {favorites.length === 0 ? (
            <div className="bg-slate-900/40 rounded-xl border border-slate-800 p-8 text-center text-slate-500 text-sm">
              No items favorited yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {favorites.map((item) => (
                <div 
                  key={item.id} 
                  className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Heart size={16} className="text-rose-500 shrink-0 fill-rose-500" />
                    <span className="text-sm font-medium text-slate-200 truncate">
                      {item.title || `Movie ID: ${item.movie_id || item.id}`}
                    </span>
                  </div>
                  <button
                    onClick={() => handleRemoveFavorite(item.id)}
                    className="text-slate-500 hover:text-red-400 p-1.5 rounded transition shrink-0"
                    title="Remove Favorite"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Heart, Loader2 } from 'lucide-react';

export default function FavoriteButton({ movie }) {
  const [loading, setLoading] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [favoriteRecordId, setFavoriteRecordId] = useState(null);

  const currentMovieId = movie.id || movie.movie_id;

  // Sync state: Check if this specific movie is already in the user's database list
  useEffect(() => {
    const fetchCurrentStatus = async () => {
      const token = localStorage.getItem('access_token');
      if (!token || !currentMovieId) return;

      try {
        const response = await fetch('http://localhost:8000/api/library', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const favorites = await response.json();
          // Find if this movie exists in the array returned by your GET endpoint
          const match = favorites.find(fav => fav.movie_id === currentMovieId);
          if (match) {
            setIsFavorited(true);
            setFavoriteRecordId(match.id); // Save the database row ID (e.g., 9 or 8)
          }
        }
      } catch (err) {
        console.error("Error syncing favorite status:", err);
      }
    };

    fetchCurrentStatus();
  }, [currentMovieId]);

  const handleToggleFavorite = async () => {
    const token = localStorage.getItem('access_token');
    
    if (!token) {
      alert("Please log in to manage your favorites list.");
      return;
    }

    setLoading(true);
    try {
      if (isFavorited) {
        // --- DELETE OPERATION ---
        // Uses the database row ID if we have it, falls back to the movie content ID
        const targetIdentifier = favoriteRecordId || currentMovieId;
        
        const response = await fetch(`http://localhost:8000/api/library/${targetIdentifier}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.ok) {
          setIsFavorited(false);
          setFavoriteRecordId(null);
        } else {
          const errData = await response.json();
          alert(errData.detail || "Could not remove this movie from your favorites.");
        }
      } else {
        // --- POST OPERATION ---
        const currentTitle = movie.title || 'Unknown Title';
        const currentPoster = movie.poster_path || movie.poster || movie.poster_url || '';

        const response = await fetch('http://localhost:8000/api/library', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            movie_id: currentMovieId,
            title: currentTitle,
            poster_path: currentPoster
          })
        });

        if (response.ok) {
          const savedRecord = await response.json();
          setIsFavorited(true);
          setFavoriteRecordId(savedRecord.id); // Dynamically capture the database row ID
        } else {
          const errData = await response.json();
          alert(errData.detail || "Could not save this movie to your favorites.");
        }
      }
    } catch (err) {
      console.error("Network error updating favorite status:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleToggleFavorite}
      disabled={loading}
      className={`w-full py-2 px-3 rounded-xl border transition flex items-center justify-center gap-2 text-xs font-semibold ${
        isFavorited
          ? 'bg-rose-950/20 border-rose-900/50 text-rose-400 hover:bg-rose-950/40'
          : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-300 hover:text-rose-500'
      }`}
    >
      {loading ? (
        <Loader2 size={14} className="animate-spin" />
      ) : (
        <Heart size={14} className={isFavorited ? "fill-rose-500" : ""} />
      )}
      {isFavorited ? 'Remove Favorite' : 'Add to Favorites'}
    </button>
  );
}

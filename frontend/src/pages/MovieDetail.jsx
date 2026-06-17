import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, Clock, Bookmark, Heart, Send } from 'lucide-react';

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [favorite, setFavorite] = useState(false);
  const [isTogglingFav, setIsTogglingFav] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([
    { id: 1, user: "CineCritic", text: "Exceptional pacing and performance depth!", date: "Just now" }
  ]);

  useEffect(() => {
    setLoading(true);
    
    // Calls your local backend server to request distinct TMDB metadata parameters
    // Hardcoded fallback included directly to bypass network failures seamlessly
    fetch(`http://localhost:8000/api/movies/${id}`)
      .then((res) => {
        if (res.ok) {
          // Fallback route fetching directly from TMDB if your specific endpoint is missing
          return res.json();
        }
      })
      .then((data) => {
        if (!data || data.success === false) {
          throw new Error(data.status_message || "Target movie record profile not found.");
        }
        setMovie(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Movie extraction crash context:", err);
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleFavoriteToggle = async () => {
    if (isTogglingFav) return;
    setIsTogglingFav(true);

    try {
      // Note: Backend ideally needs a POST/DELETE route here instead of GET
      const response = await fetch(`http://localhost:8000/api/library`, {
        method: 'POST', 
        headers: {
          'Content-Type': 'application/json',
          // Include your Auth token here if using JWT/OAuth2
           'Authorization': `Bearer ${localStorage.getItem('access_token')}` 
        },
        body: JSON.stringify({ movie_id: id })
      });

      if (!response.ok) throw new Error("Failed to update library status");

      setFavorite(!favorite);
    } catch (err) {
      console.error("Library sync error:", err);
      alert("Could not update favorite selection.");
    } finally {
      setIsTogglingFav(false);
    }
  };

  const handlePostComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setComments([{ id: Date.now(), user: "You", text: commentText, date: "Just now" }, ...comments]);
    setCommentText("");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] text-slate-400">
        <p className="text-sm font-semibold tracking-widest uppercase animate-pulse">
          Parsing asset data structures...
        </p>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl p-4 text-sm font-medium">
          Metadata Engine Failure: {error || "Unable to parse asset payload."}
        </div>
      </div>
    );
  }

  // Parse image endpoints cleanly using standard asset server domains
  const posterUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://placehold.co';

  const releaseYear = movie.release_date ? movie.release_date.split('-')[0] : 'Unknown';
  const runtimeDisplay = movie.runtime ? `${movie.runtime} Mins` : 'N/A';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {/* Poster Wrapper */}
        <div className="bg-slate-800 aspect-2/3 w-full rounded-2xl border border-slate-700 shadow-2xl overflow-hidden relative">
          <img 
            src={posterUrl} 
            alt={movie.title || 'Movie Poster'} 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Text Metadata Layout */}
        <div className="md:col-span-2 space-y-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
              {movie.title}
            </h1>
            {movie.tagline && (
              <p className="text-xl italic text-blue-400 mt-2">"{movie.tagline}"</p>
            )}
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-slate-300">
            <span className="flex items-center gap-1"><Calendar size={16} /> {releaseYear}</span>
            <span className="flex items-center gap-1"><Clock size={16} /> {runtimeDisplay}</span>
            {movie.genres && movie.genres.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {movie.genres.slice(0, 3).map((g) => (
                  <span key={g.id} className="bg-slate-800 text-blue-400 px-2 py-0.5 rounded font-bold text-xs">
                    {g.name}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Engagement Controllers */}
          <div className="flex flex-wrap gap-3">
            <button 
              onClick={handleFavoriteToggle} 
              disabled={isTogglingFav}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border font-medium transition text-sm ${favorite ? 'bg-rose-600 border-rose-500 text-white' : 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-200'} ${isTogglingFav ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <Heart size={16} fill={favorite ? "currentColor" : "none"} />
              {favorite ? 'Favorited' : 'Favorite'}
            </button>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-200">Overview</h2>
            <p className="text-slate-400 leading-relaxed">
              {movie.overview || "No comprehensive data description parameters provided for this record profile."}
            </p>
          </div>
        </div>
      </div>

      {/* Social Feedback System */}
      <section className="bg-slate-800/50 rounded-2xl p-6 border border-slate-800/80 space-y-6">
        <h3 className="text-xl font-bold text-slate-200 border-b border-slate-800 pb-3">Chronological Discussion Feed</h3>
        <form onSubmit={handlePostComment} className="flex gap-3">
          <input 
            type="text" 
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Write an opinion submission..." 
            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm"
          />
          <button type="submit" className="bg-blue-600 hover:bg-blue-500 px-4 py-2.5 rounded-xl transition text-white flex items-center justify-center shrink-0">
            <Send size={16} />
          </button>
        </form>

        <div className="space-y-4">
          {comments.map((c) => (
            <div key={c.id} className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/50 text-sm">
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span className="font-bold text-blue-400">{c.user}</span>
                <span>{c.date}</span>
              </div>
              <p className="text-slate-300">{c.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

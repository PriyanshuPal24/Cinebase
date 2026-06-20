import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import FavoriteButton from './FavoriteButton'; // Imported from the same directory

export default function MovieCard({ movie }) {
  if (!movie) return null;

  // Clear visual anchor layouts for fallback posters
  const fallbackPoster = 'https://placehold.co';
  let posterUrl = fallbackPoster;
  
  // FIXED: Check both TMDB 'poster_path' AND database layout variants like 'poster' or 'image'
  const pathValue = movie.poster_path || movie.poster || movie.poster_url;

  if (pathValue) {
    posterUrl = `https://image.tmdb.org/t/p/w500${pathValue}`;
  }

  // Fallback rating handling to support structural variations between tables
  const displayRating = movie.vote_average || movie.rating || 0;

  return (
    <Link 
      to={`/movie/${movie.id || movie.movie_id}`} 
      className="group block bg-slate-800 rounded-xl overflow-hidden border border-slate-700/50 hover:border-blue-500/50 transition duration-300 transform hover:-translate-y-1 shadow-lg"
    >
      <div className="relative aspect-2/3 w-full overflow-hidden bg-slate-900">
        <img 
          src={posterUrl} 
          alt={movie.title || 'Movie Poster'} 
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-300"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null; 
            e.target.src = fallbackPoster;
          }}
        />
        {displayRating > 0 && (
          <div className="absolute top-2 right-2 z-10 bg-slate-950/80 backdrop-blur-md px-2 py-1 rounded-md flex items-center gap-1 text-xs font-bold text-yellow-400">
            <Star size={12} fill="currentColor" />
            {Number(displayRating).toFixed(1)}
          </div>
        )}
      </div>
      
      <div className="p-3 space-y-3">
        <div>
          <h3 className="font-bold text-slate-100 text-sm truncate group-hover:text-blue-400 transition">
            {movie.title || 'Saved Classic'}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {movie.release_date && typeof movie.release_date === 'string'
              ? movie.release_date.split('-')[0] 
              : 'Stored'}
          </p>
        </div>

        {/* 
          CRITICAL FIX: e.preventDefault() blocks the wrapping Link tag 
          from navigating when clicking inside the button component matrix bounds 
        */}
        <div onClick={(e) => e.preventDefault()} className="relative z-20 pt-1">
          <FavoriteButton movie={movie} />
        </div>
      </div>
    </Link>
  );
}

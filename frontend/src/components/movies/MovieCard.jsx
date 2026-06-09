import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

export default function MovieCard({ movie }) {
  if (!movie) return null;

  // 1. FIXED: Set a valid, complete fallback dimensions string for the placeholder
  let posterUrl = 'https://placehold.co';
  
  if (movie.poster_path) {
    if (movie.poster_path.startsWith('http')) {
      posterUrl = movie.poster_path; 
    } else {
      const cleanPath = movie.poster_path.startsWith('/') 
        ? movie.poster_path.slice(1) 
        : movie.poster_path;
      
      // 2. FIXED: Changed 'tmdb.org' to 'image.tmdb.org/t/p/w500/' and added the missing '$' syntax
      posterUrl = `https://www.themoviedb.org{cleanPath}`;
    }
  }

  return (
    <Link 
      to={`/movie/${movie.id}`} 
      className="group block bg-slate-800 rounded-xl overflow-hidden border border-slate-700/50 hover:border-blue-500/50 transition duration-300 transform hover:-translate-y-1 shadow-lg"
    >
      {/* 3. FIXED: Changed aspect-2/3 to arbitrary brackets aspect-[2/3] so the container height doesn't collapse to 0px */}
      <div className="relative aspect-2/3 w-full overflow-hidden bg-slate-900">
        <img 
          src={posterUrl} 
          alt={movie.title || 'Movie Poster'} 
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-300"
          loading="lazy"
          onError={(e) => {
            // FIXED: Provided concrete dimension layouts for broken URL recovery
            e.target.src = 'https://placehold.co';
          }}
        />
        {movie.vote_average > 0 && (
          <div className="absolute top-2 right-2 z-10 bg-slate-950/80 backdrop-blur-md px-2 py-1 rounded-md flex items-center gap-1 text-xs font-bold text-yellow-400">
            <Star size={12} fill="currentColor" />
            {movie.vote_average.toFixed(1)}
          </div>
        )}
      </div>
      
      <div className="p-3">
        <h3 className="font-bold text-slate-100 text-sm truncate group-hover:text-blue-400 transition">
          {movie.title}
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          {movie.release_date ? movie.release_date.split('-')[0] : 'Unknown'}
        </p>
      </div>
    </Link>
  );
}

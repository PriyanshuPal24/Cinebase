import React from 'react';
import MovieCard from './MovieCard';

export default function MovieCarousel({ title, movies = [] }) {

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-slate-100 tracking-wide border-b border-slate-800 pb-2">
        {title}
      </h2>
      
      {/* 
        Tailwind Note: "no-scrollbar" requires a custom CSS utility class in index.css. 
        We use flex-nowrap to explicitly force layout items into a horizontal line container layer.
      */}
      <div className="flex flex-nowrap gap-4 overflow-x-auto pb-4 scroll-smooth snap-x overflow-y-hidden scrollbar-none [&::-webkit-scrollbar]:hidden">
        {movies.length === 0 ? (
          <div className="w-full h-48 bg-slate-800/40 rounded-xl border border-slate-800 flex items-center justify-center text-slate-500">
            No dynamic media items available.
          </div>
        ) : (
          movies.map((movie) => (
            // shrink-0 prevents cards from shrinking down inside the flex layout wrapper box
            <div key={movie.id} className="w-40 sm:w-44 shrink-0 snap-start" onClick={() => handleMovieClick(movie.id)}>
              <MovieCard movie={movie} />
            </div>
          ))
        )}
      </div>
    </section>
  );
}

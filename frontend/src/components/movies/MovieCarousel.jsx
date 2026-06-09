import React from 'react';
import MovieCard from './MovieCard';

export default function MovieCarousel({ title, movies = [] }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-slate-100 tracking-wide border-b border-slate-800 pb-2">
        {title}
      </h2>
      <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar scroll-smooth snap-x">
        {movies.length === 0 ? (
          <div className="w-full h-48 bg-slate-800/40 rounded-xl border border-slate-800 flex items-center justify-center text-slate-500">
            No dynamic media items available.
          </div>
        ) : (
          movies.map((movie) => (
            <div key={movie.id} className="w-44 shrink-0 snap-start">
              <MovieCard movie={movie} />
            </div>
          ))
        )}
      </div>
    </section>
  );
}

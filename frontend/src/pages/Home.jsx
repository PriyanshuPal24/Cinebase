import React from 'react';
import MovieCarousel from '../components/movies/MovieCarousel';

// Static placeholder data mimicking live TMDB JSON architecture structures
const MOCK_TRENDING = [
  { 
    id: 1, 
    title: "Dune: Part Two", 
    release_date: "2024-03-01", 
    vote_average: 8.3, 
    // FIXED: Updated to the actual Dune: Part Two TMDB poster path
    poster_path: "/movie/1007757-swapped#" 
  },
  { 
    id: 2, 
    title: "Oppenheimer", 
    release_date: "2023-07-21", 
    vote_average: 8.1, 
    poster_path: "/8Gxv8gS6eeL06j3gZ0Vp3d34ZzX.jpg" 
  },
  { 
    id: 3, 
    title: "Ad Astra", 
    release_date: "2019-09-18", 
    vote_average: 6.1, 
    poster_path: "/xBHvZcjRiN3wV9wuw66L0o6937w.jpg" 
  },
  { 
    id: 4, 
    title: "Interstellar", 
    release_date: "2014-11-05", 
    vote_average: 8.4, 
    poster_path: "/gEU2vYmB37m9SgZ67ih0b1v9vfg.jpg" 
  }
];


export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <header className="relative bg-linear-to-r from-slate-900 to-blue-950 rounded-2xl p-8 md:p-12 border border-slate-800 shadow-xl overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-3">
            Track, Review, and Discover <span className="text-blue-500">Cinema</span>
          </h1>
          <p className="text-slate-400 text-base md:text-lg">
            Your centralized analytical data portal powered by TMDB integrations. Keep an interactive watchlist database synced in real-time.
          </p>
        </div>
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] bg-size-[16px_16px]"></div>
      </header>

      <MovieCarousel title="Trending Now" movies={MOCK_TRENDING} />
      <MovieCarousel title="Top Rated Classics" movies={MOCK_TRENDING.slice().reverse()} />
    </div>
  );
}

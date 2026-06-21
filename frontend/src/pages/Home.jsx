import React, { useState, useEffect } from 'react';
import MovieCarousel from '../components/movies/MovieCarousel';

export default function Home() {
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    const CACHE_KEY = 'home_movies_cache'; 

    const cachedData = sessionStorage.getItem(CACHE_KEY);
    if (cachedData) {
      const { popular, topRated } = JSON.parse(cachedData);
      setPopularMovies(popular);
      setTopRatedMovies(topRated);
      setLoading(false);
      return;
    }
    
    Promise.all([
      fetch('http://localhost:8000/api/movies/popular').then((res) => {
        if (!res.ok) throw new Error('Failed to fetch trending collections');
        return res.json();
      }),
      fetch('http://localhost:8000/api/movies/top-rated')
        .then((res) => {
          if (!res.ok) throw new Error('Failed to fetch top rated collections');
          return res.json();
        })
        .catch(() => ({ results: [] }))
    ])
      .then(([popularData, topRatedData]) => {
        const popularList = popularData.results || [];
        const topRatedList = topRatedData.results || [];

        // 💾 Step 3: Save results to sessionStorage under your unique key
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({
          popular: popularList,
          topRated: topRatedList
        }));

        setPopularMovies(popularList);
        setTopRatedMovies(topRatedList);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Data loading exceptions caught:', err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] text-slate-400">
        <p className="text-sm font-semibold tracking-widest uppercase animate-pulse">
          Synchronizing database matrix...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl p-4 text-sm font-medium">
          API Integration Error: {error}. Please verify your Python FastAPI execution loop status.
        </div>
      </div>
    );
  }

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

      {popularMovies.length > 0 && (
        <MovieCarousel title="Trending Now" movies={popularMovies} />
      )}
      
      {topRatedMovies.length > 0 && (
        <MovieCarousel title="Top Rated Classics" movies={topRatedMovies} />
      )}
    </div>
  );
}

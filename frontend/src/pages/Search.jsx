import React, { useState, useEffect } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import MovieCard from '../components/movies/MovieCard';

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [genreFilter, setGenreFilter] = useState("Select Genre");
  const [sortBy, setSortBy] = useState("Sort By");

  // Type-to-Search Debouncing side-effect handler
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    // Delays network fetch for 400ms to stop rapid, excessive API requests
    const delayDebounceFn = setTimeout(() => {
      fetch(`http://localhost:8000/api/movies/search?query=${encodeURIComponent(query)}`)
        .then((res) => {
          if (!res.ok) throw new Error("Search execution pipeline failed.");
          return res.json();
        })
        .then((data) => {
          setResults(data.results || []);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Search pipeline failure:", err);
          setLoading(false);
        });
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  // Dynamic pipeline filter matrix execution blocks
  const filteredAndSortedResults = results
    .filter((movie) => {
      if (genreFilter === "Select Genre") return true;
      // Maps traditional internal TMDB genre arrays to clean select options
      const genreMap = { "Action": 28, "Sci-Fi": 878, "Drama": 18 };
      return movie.genre_ids?.includes(genreMap[genreFilter]);
    })
    .sort((a, b) => {
      if (sortBy === "Rating (High to Low)") {
        return (b.vote_average || 0) - (a.vote_average || 0);
      }
      if (sortBy === "Release Date") {
        return new Date(b.release_date || 0) - new Date(a.release_date || 0);
      }
      return 0;
    });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-black text-white">Advanced Exploration</h1>
        <p className="text-slate-400 text-sm">Query movies globally or filter by categorical indexing systems.</p>
      </div>

      {/* Dynamic Controls Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-800/40 p-4 rounded-xl border border-slate-800">
        <div className="md:col-span-2 relative flex items-center">
          <SearchIcon className="absolute left-3 text-slate-500" size={18} />
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search movie titles dynamically..." 
            className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-blue-500 text-sm"
          />
        </div>
        <select 
          value={genreFilter}
          onChange={(e) => setGenreFilter(e.target.value)}
          className="bg-slate-900 border border-slate-700 text-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 cursor-pointer"
        >
          <option>Select Genre</option>
          <option>Action</option>
          <option>Sci-Fi</option>
          <option>Drama</option>
        </select>
        <select 
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="bg-slate-900 border border-slate-700 text-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 cursor-pointer"
        >
          <option>Sort By</option>
          <option>Rating (High to Low)</option>
          <option>Release Date</option>
        </select>
      </div>

      {/* Main Results Structural Matrix */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {/* FIXED: Restored the complete structural loading layout array map iteration */}
          {[1, 2, 3, 4, 5].map((skeleton) => (
            <div key={skeleton} className="bg-slate-800/30 border border-slate-800/80 aspect-2/3 rounded-xl flex flex-col p-3 animate-pulse">
              <div className="bg-slate-800 w-full flex-1 rounded-lg mb-2"></div>
              <div className="h-4 bg-slate-800 w-3/4 rounded mb-1"></div>
              <div className="h-3 bg-slate-800 w-1/2 rounded"></div>
            </div>
          ))}
        </div>
      ) : filteredAndSortedResults.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredAndSortedResults.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="w-full text-center py-20 border border-dashed border-slate-800 rounded-2xl bg-slate-900/20 text-slate-500 font-medium text-sm">
          {query.trim() ? "No results found matching your search term." : "Type a movie title above to explore matching cinematic database profiles."}
        </div>
      )}
    </div>
  );
}

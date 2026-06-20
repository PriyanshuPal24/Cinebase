import React, { useState, useEffect } from "react";
import { Search as SearchIcon } from "lucide-react";
import MovieCard from "../components/movies/MovieCard";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [genreFilter, setGenreFilter] = useState("Select Genre");
  const [sortBy, setSortBy] = useState("Sort By");

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const debounceTimer = setTimeout(async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `http://localhost:8000/api/movies/search?query=${encodeURIComponent(
            query
          )}`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = await response.json();

        // Supports either:
        // { results: [...] }
        // or
        // [...]
        const movies = Array.isArray(data)
          ? data
          : Array.isArray(data.results)
          ? data.results
          : [];

        setResults(movies);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Search error:", error);
          setResults([]);
        }
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => {
      clearTimeout(debounceTimer);
      controller.abort();
    };
  }, [query]);

  const genreMap = {
    Action: 28,
    "Sci-Fi": 878,
    Drama: 18,
  };

  const filteredAndSortedResults = [...results]
    .filter((movie) => {
      if (genreFilter === "Select Genre") return true;

      if (!movie.genre_ids || !Array.isArray(movie.genre_ids)) {
        return true;
      }

      return movie.genre_ids.includes(genreMap[genreFilter]);
    })
    .sort((a, b) => {
      if (sortBy === "Rating (High to Low)") {
        return (b.vote_average || 0) - (a.vote_average || 0);
      }

      if (sortBy === "Release Date") {
        return (
          new Date(b.release_date || "1900-01-01") -
          new Date(a.release_date || "1900-01-01")
        );
      }

      return 0;
    });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-black text-white">
          Advanced Exploration
        </h1>
        <p className="text-slate-400 text-sm">
          Query movies globally or filter by categorical indexing systems.
        </p>
      </div>

      {/* Search Controls */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-800/40 p-4 rounded-xl border border-slate-800">
        <div className="md:col-span-2 relative flex items-center">
          <SearchIcon
            className="absolute left-3 text-slate-500"
            size={18}
          />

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

      {/* Loading State */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {[1, 2, 3, 4, 5].map((skeleton) => (
            <div
              key={skeleton}
              className="bg-slate-800/30 border border-slate-800/80 aspect-2/3 rounded-xl flex flex-col p-3 animate-pulse"
            >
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
          {query.trim()
            ? "No results found matching your search term."
            : "Type a movie title above to explore matching cinematic database profiles."}
        </div>
      )}
    </div>
  );
}
import React, { useState } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import MovieCard from '../components/movies/MovieCard';

export default function Search() {
  const [query, setQuery] = useState("");
  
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
            placeholder="Search titles, actors, directors..." 
            className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-blue-500 text-sm"
          />
        </div>
        <select className="bg-slate-900 border border-slate-700 text-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500">
          <option>Select Genre</option>
          <option>Action</option>
          <option>Sci-Fi</option>
          <option>Drama</option>
        </select>
        <select className="bg-slate-900 border border-slate-700 text-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500">
          <option>Sort By</option>
          <option>Rating (High to Low)</option>
          <option>Release Date</option>
        </select>
      </div>

      {/* Main Results Structural Matrix */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {/* Placeholder structural indicators mapping empty arrays */}
        {[1, 2, 3, 4, 5].map((skeleton) => (
          <div key={skeleton} className="bg-slate-800/30 border border-slate-800/80 aspect-[2/3.5] rounded-xl flex flex-col p-3 animate-pulse">
            <div className="bg-slate-800 w-full flex-1 rounded-lg mb-2"></div>
            <div className="h-4 bg-slate-800 w-3/4 rounded mb-1"></div>
            <div className="h-3 bg-slate-800 w-1/2 rounded"></div>
          </div>
        ))}
      </div>
    </div>
  );
}

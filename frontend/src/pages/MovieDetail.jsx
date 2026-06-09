import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, Clock, Bookmark, Heart, Star, Send } from 'lucide-react';

export default function MovieDetail() {
  const { id } = useParams();
  const [watchlist, setWatchlist] = useState(false);
  const [favorite, setFavorite] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([
    { id: 1, user: "CineCritic", text: "Exceptional pacing and performance depth!", date: "Just now" }
  ]);

  const handlePostComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setComments([{ id: Date.now(), user: "You", text: commentText, date: "Just now" }, ...comments]);
    setCommentText("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {/* Poster Wrapper */}
        <div className="bg-slate-800 aspect-2/3 rounded-2xl border border-slate-700 shadow-2xl overflow-hidden relative">
          <div className="absolute inset-0 flex items-center justify-center text-slate-500 font-medium">
            Dynamic Image Matrix Reference ID: {id}
          </div>
        </div>

        {/* Text Metadata Layout */}
        <div className="md:col-span-2 space-y-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">Sample Dynamic Title</h1>
            <p className="text-xl italic text-blue-400 mt-2">"The ultimate cinematic tagline placeholder text."</p>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-slate-300">
            <span className="flex items-center gap-1"><Calendar size={16} /> 2026</span>
            <span className="flex items-center gap-1"><Clock size={16} /> 148 Mins</span>
            <span className="bg-slate-800 text-blue-400 px-2 py-0.5 rounded font-bold text-xs flex items-center">PG-13</span>
          </div>

          {/* Engagement Controllers */}
          <div className="flex flex-wrap gap-3">
            <button onClick={() => setWatchlist(!watchlist)} className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border font-medium transition text-sm ${watchlist ? 'bg-green-600 border-green-500 text-white' : 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-200'}`}>
              <Bookmark size={16} fill={watchlist ? "currentColor" : "none"} />
              {watchlist ? 'In Watchlist' : 'Add to Watchlist'}
            </button>
            <button onClick={() => setFavorite(!favorite)} className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border font-medium transition text-sm ${favorite ? 'bg-rose-600 border-rose-500 text-white' : 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-200'}`}>
              <Heart size={16} fill={favorite ? "currentColor" : "none"} />
              Favorite
            </button>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-200">Overview</h2>
            <p className="text-slate-400 leading-relaxed">
              This layout blocks displays comprehensive overview data parameters extracted securely from the MySQL connection routing layers. 
              All localized interactions automatically sync tracking state arrays.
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

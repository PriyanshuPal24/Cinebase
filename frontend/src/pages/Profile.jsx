import React from 'react';
import { User, Layers, Film } from 'lucide-react';

export default function Profile() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Account Info Panel */}
      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6 shadow-xl">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg text-white">
          <User size={36} />
        </div>
        <div className="text-center sm:text-left space-y-1">
          <h2 className="text-2xl font-black text-white">Movie Buff Account</h2>
          <p className="text-sm text-slate-400">System Integration Status: Active Session</p>
          <div className="inline-block bg-slate-900 border border-slate-800 text-xs px-2.5 py-1 rounded-md text-slate-400 mt-2">
            UID: #002941
          </div>
        </div>
      </div>

      {/* Relational Database Matrix Placeholders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2"><Film size={18} className="text-blue-500" /> Watchlist Submissions</h3>
          <div className="bg-slate-800/30 rounded-xl border border-slate-800 p-8 text-center text-slate-500 text-sm">
            No items reference TMDB IDs locally.
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2"><Layers size={18} className="text-rose-500" /> Favorite Collections</h3>
          <div className="bg-slate-800/30 rounded-xl border border-slate-800 p-8 text-center text-slate-500 text-sm">
            No items favorited yet.
          </div>
        </section>
      </div>
    </div>
  );
}

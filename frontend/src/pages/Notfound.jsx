import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 text-center space-y-4">
      <AlertTriangle className="text-amber-500 animate-bounce" size={64} />
      <h1 className="text-4xl font-black text-white">404 - Engine Error</h1>
      <p className="text-slate-400 max-w-sm text-sm leading-relaxed">
        The route segment parameters you are parsing do not match configured endpoints.
      </p>
      <Link to="/" className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition">
        Return to Safe Origin
      </Link>
    </div>
  );
}

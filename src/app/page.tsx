"use client";

import React, { useState } from "react";
import { Search, Sparkles, Loader2, RefreshCw, AlertTriangle, ArrowRight } from "lucide-react";
import EtymologyResult, { EtymologyData } from "./components/EtymologyResult";

const EXAMPLE_WORDS = ["coffee", "algebra", "magazine", "lemon", "sugar", "hazard"];

export default function Home() {
  const [word, setWord] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<EtymologyData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (searchWord: string) => {
    const trimmed = searchWord.trim();
    if (!trimmed) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/etymology", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ word: trimmed }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "An error occurred while analyzing the word");
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to connect to the server");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(word);
  };

  return (
    <div className="flex-1 w-full min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/70 via-slate-950 to-[#030014] relative overflow-hidden flex flex-col justify-between">
      {/* Background Decorative Glow Elements */}
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      
      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-16 md:py-24 flex flex-col items-center justify-center">
        {/* Header Hero Section */}
        <div className="text-center space-y-4 mb-12 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            AI-Powered Linguistic Root Analysis
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">
            Arabic Etymology <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-300 to-amber-300">
              Checker
            </span>
          </h1>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed max-w-xl mx-auto">
            Discover if a word in any language has an Arabic root or origin. Traces etymological lineages and transitions across languages.
          </p>
        </div>

        {/* Search Form Container */}
        <div className="w-full max-w-2xl">
          <form onSubmit={handleSubmit} className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
            <div className="relative flex items-center bg-[#090520]/80 border border-indigo-500/20 rounded-2xl p-2.5 shadow-2xl backdrop-blur-xl">
              <Search className="w-6 h-6 text-indigo-400 ml-3 shrink-0" />
              <input
                type="text"
                value={word}
                onChange={(e) => setWord(e.target.value)}
                placeholder="Enter any word (e.g. coffee, algebra, hazard)..."
                className="w-full bg-transparent border-0 text-white placeholder-slate-500 focus:outline-none focus:ring-0 text-base md:text-lg px-3 py-2"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !word.trim()}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-850 disabled:text-indigo-400 text-white rounded-xl px-5 py-2.5 font-semibold text-sm transition-all flex items-center gap-2 cursor-pointer shadow-md shadow-indigo-600/20 shrink-0"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Analyzing
                  </>
                ) : (
                  <>
                    Check
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Quick Examples Selection */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-slate-500 mr-1">Try examples:</span>
            {EXAMPLE_WORDS.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => {
                  setWord(w);
                  handleSearch(w);
                }}
                disabled={loading}
                className="px-2.5 py-1 rounded-md bg-indigo-950/40 border border-indigo-500/10 text-indigo-300 hover:border-indigo-500/30 hover:bg-indigo-900/30 transition cursor-pointer capitalize disabled:opacity-50"
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        {/* Loading Skeleton State */}
        {loading && (
          <div className="w-full max-w-3xl mx-auto mt-8 animate-pulse">
            <div className="glass rounded-3xl overflow-hidden border border-indigo-500/10">
              <div className="p-6 md:p-8 border-b border-indigo-500/10 bg-indigo-500/5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="space-y-3">
                  <div className="h-5 w-28 bg-indigo-500/10 rounded-full"></div>
                  <div className="h-8 w-44 bg-indigo-500/10 rounded-lg"></div>
                </div>
                <div className="h-16 w-32 bg-indigo-500/10 rounded-2xl"></div>
              </div>
              <div className="p-6 md:p-8 space-y-6">
                <div className="h-20 bg-indigo-500/5 rounded-2xl"></div>
                <div className="space-y-4">
                  <div className="h-4 w-36 bg-indigo-500/10 rounded"></div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <div className="h-20 bg-indigo-500/5 rounded-xl"></div>
                    <div className="h-20 bg-indigo-500/5 rounded-xl"></div>
                    <div className="h-20 bg-indigo-500/5 rounded-xl"></div>
                    <div className="h-20 bg-indigo-500/5 rounded-xl"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Error Alert Box */}
        {error && (
          <div className="w-full max-w-xl mx-auto mt-8 bg-red-500/10 border border-red-500/20 rounded-2xl p-5 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <div className="flex-1 space-y-2">
              <h3 className="font-semibold text-red-200 text-sm">Analysis Failed</h3>
              <p className="text-red-300/80 text-sm leading-relaxed">{error}</p>
              <button
                type="button"
                onClick={() => handleSearch(word)}
                className="text-red-400 hover:text-red-300 font-medium text-xs flex items-center gap-1 mt-1 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Retry Check
              </button>
            </div>
          </div>
        )}

        {/* Success / Information Results Rendering */}
        {!loading && !error && result && <EtymologyResult data={result} />}
      </main>

      {/* Footer Credits */}
      <footer className="w-full py-8 text-center text-xs text-slate-500 border-t border-indigo-950/20 bg-[#030014]/50 z-10">
        <p>© {new Date().getFullYear()} Arabic Etymology Checker. Powered by Google Gemini AI & Next.js.</p>
      </footer>
    </div>
  );
}

"use client";

import React from "react";
import { Sparkles, Globe, History, ArrowRight, Info, AlertCircle, BookOpen } from "lucide-react";

export interface EtymologyData {
  hasArabicRoot: boolean;
  originalWord: string;
  arabicRoot: string;
  rootMeaning: string;
  etymologyChain: string[];
  nonArabicOrigin: string;
}

interface EtymologyResultProps {
  data: EtymologyData;
}

export default function EtymologyResult({ data }: EtymologyResultProps) {
  const {
    hasArabicRoot,
    originalWord,
    arabicRoot,
    rootMeaning,
    etymologyChain,
    nonArabicOrigin,
  } = data;

  // Helper to split "Language: word" or "Language (detail): word"
  const parseChainItem = (item: string) => {
    const parts = item.split(":");
    if (parts.length >= 2) {
      const language = parts[0].trim();
      const term = parts.slice(1).join(":").trim();
      return { language, term };
    }
    return { language: "", term: item.trim() };
  };

  return (
    <div className="w-full max-w-3xl mx-auto mt-8 animate-[fadeIn_0.5s_ease-out]">
      {hasArabicRoot ? (
        /* Arabic Origin Found Card */
        <div className="glass rounded-3xl overflow-hidden shadow-2xl border border-indigo-500/20 relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>

          {/* Card Header */}
          <div className="p-6 md:p-8 border-b border-indigo-500/10 bg-indigo-500/5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Arabic Root Identified
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white capitalize">
                {originalWord}
              </h2>
            </div>
            
            {/* Arabic Script Display Box */}
            <div className="flex items-center gap-4 bg-indigo-950/40 border border-indigo-500/20 rounded-2xl px-5 py-4 self-start md:self-auto">
              <div className="flex flex-col text-right">
                <span className="text-xs text-indigo-300 font-medium tracking-wide uppercase">Arabic Root</span>
                <span className="text-sm text-slate-400 italic">{arabicRoot.includes('(') ? arabicRoot.split('(')[1].replace(')', '') : 'transliteration'}</span>
              </div>
              <div className="text-3xl md:text-4xl font-arabic font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-400 drop-shadow-[0_0_10px_rgba(245,158,11,0.2)] select-none">
                {arabicRoot.split('(')[0].trim() || "عَرَبِيّ"}
              </div>
            </div>
          </div>

          {/* Root Meaning & Overview */}
          <div className="p-6 md:p-8 space-y-6">
            <div className="bg-indigo-950/20 rounded-2xl p-5 border border-indigo-500/5 flex items-start gap-4">
              <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400 shrink-0">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-indigo-300 uppercase tracking-wider mb-1">Root Meaning</h3>
                <p className="text-slate-200 text-base leading-relaxed md:text-lg">
                  {rootMeaning || "The root conveys etymological context tied to the word's earliest usage."}
                </p>
              </div>
            </div>

            {/* Etymology Chain Visual Timeline */}
            {etymologyChain && etymologyChain.length > 0 && (
              <div className="pt-4">
                <h3 className="text-sm font-semibold text-indigo-300 uppercase tracking-wider mb-6 flex items-center gap-2">
                  <History className="w-4 h-4 text-indigo-400" />
                  Etymological Progression Chain
                </h3>
                
                {/* Horizontal Timeline Layout for Desktop, Vertical for Mobile */}
                <div className="hidden md:flex items-stretch justify-between gap-2 overflow-x-auto pb-4">
                  {etymologyChain.map((item, index) => {
                    const { language, term } = parseChainItem(item);
                    return (
                      <React.Fragment key={index}>
                        <div className="flex-1 flex flex-col items-center text-center px-2 py-4 rounded-2xl bg-indigo-950/20 border border-indigo-500/5 relative min-w-[130px]">
                          <div className="w-8 h-8 rounded-full bg-indigo-950 border border-indigo-500/30 flex items-center justify-center font-bold text-xs text-indigo-300 mb-3 shadow-md">
                            {index + 1}
                          </div>
                          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                            {language || "Language"}
                          </span>
                          <span className="text-base font-bold text-indigo-100 italic block">
                            {term}
                          </span>
                        </div>
                        {index < etymologyChain.length - 1 && (
                          <div className="flex items-center justify-center shrink-0 self-center text-indigo-500/50 px-1">
                            <ArrowRight className="w-5 h-5 animate-pulse" />
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>

                {/* Vertical Timeline Layout for Mobile */}
                <div className="md:hidden space-y-4 relative before:absolute before:left-6 before:top-2 before:bottom-2 before:w-0.5 before:bg-indigo-500/10">
                  {etymologyChain.map((item, index) => {
                    const { language, term } = parseChainItem(item);
                    return (
                      <div key={index} className="flex gap-4 relative">
                        <div className="w-12 h-12 rounded-full bg-indigo-950 border border-indigo-500/30 flex items-center justify-center font-bold text-sm text-indigo-300 shadow-md shrink-0 z-10">
                          {index + 1}
                        </div>
                        <div className="flex-1 py-3 px-4 rounded-xl bg-indigo-950/20 border border-indigo-500/5 flex flex-col">
                          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                            {language || "Language"}
                          </span>
                          <span className="text-base font-bold text-indigo-100 italic">
                            {term}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Alternate Origin Card */
        <div className="glass rounded-3xl overflow-hidden shadow-2xl border border-slate-500/20 relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-slate-500/5 rounded-full blur-3xl -z-10"></div>

          {/* Card Header */}
          <div className="p-6 md:p-8 border-b border-slate-500/10 bg-slate-500/5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-3">
                <Globe className="w-3.5 h-3.5" />
                Other Linguistic Origin
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white capitalize">
                {originalWord}
              </h2>
            </div>
            
            <div className="flex items-center gap-2 text-slate-400 border border-slate-500/10 bg-slate-950/20 rounded-xl px-4 py-2 self-start md:self-auto">
              <Info className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-medium tracking-wide uppercase">No Arabic Root</span>
            </div>
          </div>

          {/* Alternate Origin Detail */}
          <div className="p-6 md:p-8 space-y-6">
            <div className="bg-slate-950/40 rounded-2xl p-6 border border-slate-500/5 flex items-start gap-4">
              <div className="p-3 bg-slate-500/10 rounded-xl text-slate-300 shrink-0">
                <AlertCircle className="w-6 h-6 text-slate-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Origin Analysis</h3>
                <p className="text-slate-200 text-base leading-relaxed md:text-lg">
                  {nonArabicOrigin || "This word has origins outside the Arabic root system. It traces back to a different etymological family."}
                </p>
              </div>
            </div>

            {/* Display timeline anyway if it exists */}
            {etymologyChain && etymologyChain.length > 0 && (
              <div className="pt-2">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-6 flex items-center gap-2">
                  <History className="w-4 h-4 text-slate-400" />
                  Etymological Progression Chain
                </h3>
                
                {/* Horizontal Timeline for Desktop */}
                <div className="hidden md:flex items-stretch justify-between gap-2 overflow-x-auto pb-4">
                  {etymologyChain.map((item, index) => {
                    const { language, term } = parseChainItem(item);
                    return (
                      <React.Fragment key={index}>
                        <div className="flex-1 flex flex-col items-center text-center px-2 py-4 rounded-2xl bg-slate-950/20 border border-slate-500/5 relative min-w-[130px]">
                          <div className="w-8 h-8 rounded-full bg-slate-950 border border-slate-500/30 flex items-center justify-center font-bold text-xs text-slate-300 mb-3 shadow-md">
                            {index + 1}
                          </div>
                          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                            {language || "Language"}
                          </span>
                          <span className="text-base font-bold text-slate-200 italic block">
                            {term}
                          </span>
                        </div>
                        {index < etymologyChain.length - 1 && (
                          <div className="flex items-center justify-center shrink-0 self-center text-slate-500/50 px-1">
                            <ArrowRight className="w-5 h-5" />
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>

                {/* Vertical Timeline for Mobile */}
                <div className="md:hidden space-y-4 relative before:absolute before:left-6 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-500/10">
                  {etymologyChain.map((item, index) => {
                    const { language, term } = parseChainItem(item);
                    return (
                      <div key={index} className="flex gap-4 relative">
                        <div className="w-12 h-12 rounded-full bg-slate-950 border border-slate-500/30 flex items-center justify-center font-bold text-sm text-slate-300 shadow-md shrink-0 z-10">
                          {index + 1}
                        </div>
                        <div className="flex-1 py-3 px-4 rounded-xl bg-slate-950/20 border border-slate-500/5 flex flex-col">
                          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                            {language || "Language"}
                          </span>
                          <span className="text-base font-bold text-slate-200 italic">
                            {term}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

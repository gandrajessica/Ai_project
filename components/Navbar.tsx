"use client";

import Link from "next/link";
import { Briefcase, PlusCircle, Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-2">
          <div className="bg-indigo-600 text-white font-bold p-2 rounded-xl flex items-center justify-center shadow-md">
            <Briefcase className="h-5 w-5" />
          </div>
          <div>
            <span className="text-xl font-black text-slate-900 tracking-tight">DevHire</span>
            <span className="text-xs font-semibold text-indigo-600 ml-1.5 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">AI Enabled</span>
          </div>
        </Link>

        <nav className="flex items-center gap-3">
          <Link
            href="/"
            className="text-sm font-medium text-slate-600 hover:text-indigo-600 px-3 py-2 rounded-lg transition-colors"
          >
            Find Jobs
          </Link>
          <Link
            href="/post-job"
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg shadow-sm transition-all"
          >
            <PlusCircle className="h-4 w-4" /> Post a Job
          </Link>
        </nav>
      </div>
    </header>
  );
}

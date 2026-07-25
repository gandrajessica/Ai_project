"use client";

import React, { useEffect, useState } from "react";
import { Search, MapPin, Building, Briefcase, Sparkles, X, CheckCircle2, Filter } from "lucide-react";
import { Job } from "@/lib/jobsStore";

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  
  // Advanced Filter States
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedType, setSelectedType] = useState("All");

  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [aiResult, setAiResult] = useState<any>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await fetch("/api/jobs");
      const json = await res.json();
      if (json.success) setJobs(json.data);
    } catch (e) {
      console.error("Failed to load jobs", e);
    }
  };

  const handleAiMatch = async (job: Job) => {
    setSelectedJob(job);
    setLoadingAi(true);
    setAiResult(null);

    try {
      const res = await fetch("/api/ai-match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobTitle: job.title,
          jobDescription: job.description
        })
      });
      const json = await res.json();
      if (json.success) setAiResult(json);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAi(false);
    }
  };

  // Filter Logic
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || job.category === selectedCategory;

    const matchesType =
      selectedType === "All" || job.type.toLowerCase() === selectedType.toLowerCase();

    const matchesLocation =
      selectedLocation === "All" ||
      (selectedLocation === "Remote" && job.location.toLowerCase().includes("remote")) ||
      (selectedLocation === "Hyderabad" && job.location.toLowerCase().includes("hyderabad"));

    return matchesSearch && matchesCategory && matchesType && matchesLocation;
  });

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      {/* Hero Header */}
      <section className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white rounded-2xl p-8 mb-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-1 bg-indigo-500/30 text-indigo-200 text-xs font-semibold px-3 py-1 rounded-full border border-indigo-400/30 mb-4">
            <Sparkles className="h-3.5 w-3.5 text-yellow-400" /> AI-Enhanced Job Matching
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            Find High-Impact Tech Roles
          </h1>
          <p className="text-indigo-200 text-sm sm:text-base">
            Discover software engineering positions with automated AI match evaluation and instant cover letter generation.
          </p>
        </div>
      </section>

      {/* Advanced Filter Bar */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm mb-6 space-y-4">
        {/* Search Input */}
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-3 text-slate-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search by job title, key skills, or company name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Filter Selectors */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Filter className="h-3.5 w-3.5" /> Filters:
          </div>

          <div className="flex flex-wrap gap-3 flex-1">
            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="All">All Roles</option>
              <option value="Frontend">Frontend</option>
              <option value="Backend">Backend</option>
              <option value="AI/ML">AI/ML</option>
            </select>

            {/* Location Filter */}
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="All">All Locations</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Remote">Remote</option>
            </select>

            {/* Job Type Filter */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="All">All Job Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Contract">Contract</option>
            </select>
          </div>

          {/* Clear Filters Button */}
          {(selectedCategory !== "All" || selectedLocation !== "All" || selectedType !== "All" || searchTerm !== "") && (
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSelectedLocation("All");
                setSelectedType("All");
                setSearchTerm("");
              }}
              className="text-xs text-indigo-600 font-semibold hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Job Listings Count */}
      <div className="flex justify-between items-center mb-4 text-xs text-slate-500">
        <span>Showing <strong className="text-slate-800">{filteredJobs.length}</strong> available positions</span>
      </div>

      {/* Job List */}
      <div className="space-y-4">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white border border-slate-200 rounded-xl p-6 hover:border-indigo-300 hover:shadow-md transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-slate-900">{job.title}</h2>
                  <span className="text-xs font-semibold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full">
                    {job.type}
                  </span>
                </div>

                <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1 font-medium text-slate-700">
                    <Building className="h-3.5 w-3.5 text-indigo-500" /> {job.company}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" /> {job.location}
                  </span>
                  <span className="flex items-center gap-1 text-emerald-600 font-medium">
                    {job.salary}
                  </span>
                </div>

                <p className="text-sm text-slate-600 line-clamp-2">{job.description}</p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-indigo-50 text-indigo-700 border border-indigo-100 text-[11px] font-medium px-2 py-0.5 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 w-full md:w-auto shrink-0 pt-2 md:pt-0">
                <button
                  onClick={() => handleAiMatch(job)}
                  className="w-full md:w-auto flex items-center justify-center gap-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-sm transition-all"
                >
                  <Sparkles className="h-3.5 w-3.5 text-yellow-300" /> AI Match & Cover Letter
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-white rounded-xl border border-slate-200 text-slate-500 text-sm">
            No matching job listings found for the selected criteria.
          </div>
        )}
      </div>

      {/* AI Modal */}
      {selectedJob && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setSelectedJob(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-lg"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-indigo-600" />
              <h3 className="text-lg font-bold text-slate-900">AI Match Assessment</h3>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 mb-4">
              <h4 className="font-semibold text-slate-800 text-sm">{selectedJob.title}</h4>
              <p className="text-xs text-slate-500">{selectedJob.company} • {selectedJob.location}</p>
            </div>

            {loadingAi ? (
              <div className="py-12 text-center space-y-3">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-600 border-t-transparent"></div>
                <p className="text-xs font-medium text-slate-600">Analyzing job requirements with AI...</p>
              </div>
            ) : aiResult ? (
              <div className="space-y-4 text-xs">
                <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl flex items-center justify-between">
                  <span className="font-semibold text-emerald-800 flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" /> AI Compatibility Score
                  </span>
                  <span className="text-lg font-black text-emerald-700">{aiResult.matchScore}</span>
                </div>

                <div>
                  <h5 className="font-bold text-slate-800 mb-1">AI Insights:</h5>
                  <p className="text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-200">{aiResult.aiAnalysis}</p>
                </div>

                <div>
                  <h5 className="font-bold text-slate-800 mb-1">Generated Cover Letter draft:</h5>
                  <textarea
                    readOnly
                    rows={7}
                    value={aiResult.coverLetter}
                    className="w-full p-3 font-mono text-[11px] bg-slate-900 text-slate-100 rounded-lg focus:outline-none"
                  />
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </main>
  );
}
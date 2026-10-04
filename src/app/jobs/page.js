"use client";

import { useState, useEffect } from "react";
import Navbar from "@/component/nav";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MapPin,
  Briefcase,
  Sparkles,
  Building2,
  Clock,
  ChevronRight,
  Filter,
  CheckCircle2,
} from "lucide-react";
import { fetchPublicJobs } from "@/lib/api";

export default function JobsListingPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [workMode, setWorkMode] = useState("");
  const [fresherOnly, setFresherOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadJobs();
  }, [search, location, category, workMode, fresherOnly, page]);

  const loadJobs = async () => {
    setLoading(true);
    try {
      const params = { page, limit: 12 };
      if (search) params.search = search;
      if (location) params.location = location;
      if (category) params.category = category;
      if (workMode) params.workMode = workMode;
      if (fresherOnly) params.fresher = "true";

      const res = await fetchPublicJobs(params);
      if (res.success) {
        setJobs(res.data || []);
        setTotalPages(res.totalPages || 1);
      }
    } catch (err) {
      console.error("Failed to load jobs:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-16 font-sans">
      <Navbar />

      {/* Hero Header */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mb-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-4">
            <Sparkles size={14} /> Aggregated Opportunity Network
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-gray-200 to-blue-400 bg-clip-text text-transparent mb-4">
            Discover Verified High-Quality Jobs
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Aggregated daily from top tech careers pages, ATS portals, and verified networks.
          </p>
        </motion.div>

        {/* Search & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8 max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-2xl p-4 shadow-2xl backdrop-blur-xl"
        >
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-5 relative flex items-center">
              <Search className="absolute left-3.5 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Job title, skills, or keyword..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="sm:col-span-4 relative flex items-center">
              <MapPin className="absolute left-3.5 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Location (e.g. Pune, Bengaluru)..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="sm:col-span-3 flex items-center">
              <select
                value={workMode}
                onChange={(e) => setWorkMode(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-gray-300 focus:outline-none focus:border-blue-500"
              >
                <option value="">All Work Modes</option>
                <option value="On-site">On-site</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Remote">Remote</option>
              </select>
            </div>
          </div>

          {/* Quick Filters */}
          <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setFresherOnly(!fresherOnly)}
                className={`px-3 py-1.5 rounded-lg border font-medium transition-all flex items-center gap-1.5 ${
                  fresherOnly
                    ? "bg-green-500/20 border-green-500/50 text-green-400 shadow-md shadow-green-500/10"
                    : "bg-white/5 border-white/10 text-gray-400 hover:text-white"
                }`}
              >
                <CheckCircle2 size={14} /> Fresher Friendly Only
              </button>

              {["Tech", "Software Engineering", "Design", "Product", "Data & AI"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(category === cat ? "" : cat)}
                  className={`px-3 py-1.5 rounded-lg border transition-all ${
                    category === cat
                      ? "bg-blue-500/20 border-blue-500/50 text-blue-400"
                      : "bg-white/5 border-white/10 text-gray-400 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {(search || location || category || workMode || fresherOnly) && (
              <button
                onClick={() => {
                  setSearch("");
                  setLocation("");
                  setCategory("");
                  setWorkMode("");
                  setFresherOnly(false);
                }}
                className="text-gray-400 hover:text-red-400 underline font-medium"
              >
                Reset Filters
              </button>
            )}
          </div>
        </motion.div>
      </div>

      {/* Jobs Grid Container */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-56 bg-white/5 border border-white/10 rounded-2xl animate-pulse p-6 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="h-6 bg-white/10 rounded w-3/4"></div>
                  <div className="h-4 bg-white/10 rounded w-1/2"></div>
                </div>
                <div className="h-10 bg-white/10 rounded-xl"></div>
              </div>
            ))}
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-20 bg-white/5 border border-white/10 rounded-3xl p-8 max-w-xl mx-auto">
            <Briefcase size={48} className="mx-auto text-gray-600 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No active jobs found</h3>
            <p className="text-gray-400 text-sm mb-6">
              Try broadening your search query or removing active category/location filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {jobs.map((job, idx) => (
                <motion.div
                  key={job._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="bg-[#0c0c0e] border border-white/10 hover:border-blue-500/40 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 shadow-xl group"
                >
                  <div>
                    {/* Card Top: Company & Badge */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-white/10 flex items-center justify-center text-white font-bold text-base">
                          {job.companyId?.logo ? (
                            <img
                              src={job.companyId.logo}
                              alt={job.companyId.name}
                              className="w-full h-full object-contain rounded-xl"
                            />
                          ) : (
                            <Building2 size={20} className="text-blue-400" />
                          )}
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-gray-300 group-hover:text-blue-400 transition-colors line-clamp-1">
                            {job.companyId?.name || "Hiring Company"}
                          </h4>
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Clock size={12} /> {new Date(job.postedDate || job.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      {job.isFresherFriendly && (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-green-500/15 text-green-400 border border-green-500/30 whitespace-nowrap">
                          Fresher Friendly
                        </span>
                      )}
                    </div>

                    {/* Job Title */}
                    <h3 className="text-lg font-bold text-white mb-3 line-clamp-2 leading-snug group-hover:text-blue-300 transition-colors">
                      {job.title}
                    </h3>

                    {/* Metadata Tags */}
                    <div className="flex flex-wrap items-center gap-2 mb-4 text-xs text-gray-400">
                      <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 flex items-center gap-1">
                        <MapPin size={12} /> {job.location}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 flex items-center gap-1">
                        <Briefcase size={12} /> {job.employmentType}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5">
                        {job.workMode}
                      </span>
                    </div>

                    {/* Skills list */}
                    {job.skills && job.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {job.skills.slice(0, 4).map((sk) => (
                          <span
                            key={sk}
                            className="px-2 py-0.5 rounded text-[11px] bg-blue-500/10 text-blue-300 border border-blue-500/20"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Card Bottom CTA */}
                  <Link href={`/jobs/${job.slug}`} className="mt-2">
                    <button className="w-full py-2.5 px-4 rounded-xl font-semibold text-sm bg-white/10 hover:bg-blue-600 text-white hover:shadow-lg hover:shadow-blue-500/20 transition-all flex items-center justify-center gap-1.5 group-hover:bg-blue-600">
                      View Details & Apply
                      <ChevronRight size={16} />
                    </button>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-12 flex justify-center items-center gap-3">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-medium disabled:opacity-40 hover:bg-white/10 transition-all"
            >
              Previous
            </button>
            <span className="text-sm text-gray-400">
              Page {page} of {totalPages}
            </span>
            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-medium disabled:opacity-40 hover:bg-white/10 transition-all"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  MapPin,
  Briefcase,
  ExternalLink,
  Filter,
  RefreshCw,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Building2,
  Clock,
  AlertCircle,
  Share2,
  Copy,
  Check,
  MessageCircle,
  X,
  FileText,
  Lock,
  UserCheck,
  UserPlus,
} from "lucide-react";
import CreatorSidebar from "@/component/CreatorSidebar";

export default function ArthaJobsPage() {
  const [jobs, setJobs] = useState([]);
  const [filters, setFilters] = useState(null);
  const [totalJobs, setTotalJobs] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Creator Auth Gate State
  const [isCreator, setIsCreator] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [creatorUser, setCreatorUser] = useState(null);

  // Creator & Referral state
  const [creatorCode, setCreatorCode] = useState("c_ref_101");
  const [activeShareJob, setActiveShareJob] = useState(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCaptionId, setCopiedCaptionId] = useState(null);
  const [copiedDescId, setCopiedDescId] = useState(null);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [jobType, setJobType] = useState("");
  const [workMode, setWorkMode] = useState("");
  const [location, setLocation] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [offset, setOffset] = useState(0);
  const limit = 12;

  const router = useRouter();
  const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  const API_URL = rawApiUrl.replace(/\/api\/?$/, "");
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || (typeof window !== "undefined" ? window.location.origin : "http://localhost:3000");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedToken = localStorage.getItem("token") || localStorage.getItem("authToken");
      const storedUser = localStorage.getItem("user");
      
      let parsedUser = null;
      if (storedUser) {
        try {
          parsedUser = JSON.parse(storedUser);
        } catch (e) {}
      }

      if (storedToken && parsedUser && (parsedUser.role === "creator" || parsedUser.role === "admin")) {
        setIsCreator(true);
        setCreatorUser(parsedUser);
        if (parsedUser.referralCode) setCreatorCode(parsedUser.referralCode);
        else if (parsedUser._id) setCreatorCode(parsedUser._id);
      } else {
        setIsCreator(false);
      }
      setIsCheckingAuth(false);
    }
  }, []);

  useEffect(() => {
    if (isCreator) {
      fetchFilters();
      fetchJobs();
    }
  }, [isCreator, offset, jobType, workMode, location, sortBy]);

  const fetchFilters = async () => {
    try {
      const res = await fetch(`${API_URL}/api/artha/filters`);
      const data = await res.json();
      if (data.success && data.data) {
        setFilters(data.data);
      }
    } catch (err) {
      console.error("Error loading filters:", err);
    }
  };

  const fetchJobs = async () => {
    setIsLoading(true);
    setIsError(false);
    try {
      const params = new URLSearchParams({
        limit,
        offset,
        sort_by: sortBy,
      });

      if (searchQuery) params.append("q", searchQuery);
      if (jobType) params.append("job_type", jobType);
      if (workMode) params.append("work_mode", workMode);
      if (location) params.append("location", location);

      const res = await fetch(`${API_URL}/api/artha/jobs?${params.toString()}`);
      const data = await res.json();

      if (res.ok && data.success) {
        setJobs(data.data?.items || []);
        setTotalJobs(data.data?.total || 0);
        setHasMore(data.data?.has_more || false);
      } else {
        setIsError(true);
        setErrorMessage(data.error?.message || "Failed to load creator jobs.");
      }
    } catch (err) {
      console.error("Error fetching jobs:", err);
      setIsError(true);
      setErrorMessage("Network error. Please ensure backend server is running.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setOffset(0);
    fetchJobs();
  };

  const getJobDetailUrl = (jobId) => {
    return `${SITE_URL}/jobs/artha/${jobId}?ref=${encodeURIComponent(creatorCode)}`;
  };

  const getCpcRate = (job) => {
    if (job.cpc_rate) return Number(job.cpc_rate).toFixed(2);
    if (job.cpcRate) return Number(job.cpcRate).toFixed(2);
    if (job.salary_max && job.salary_max > 0) {
      const calc = Math.min(Math.max((job.salary_max / 120), 1.25), 4.50);
      return calc.toFixed(2);
    }
    return "1.84";
  };

  const getCpaRate = (job) => {
    if (job.cpa_rate) return Number(job.cpa_rate).toFixed(2);
    if (job.cpaRate) return Number(job.cpaRate).toFixed(2);
    if (job.exp_min && job.exp_min > 2) {
      return "1.20";
    }
    return "0.70";
  };

  const handleCopyCaption = (job) => {
    const detailUrl = getJobDetailUrl(job.id);
    const captionText = `🚀 We are hiring! ${job.title} at ${job.company || "Featured Company"}.\n📍 Location: ${job.location || job.city || "Global"}\n💼 Type: ${job.job_type || "Full-time"}\n\n👉 Apply now on HingeOut: ${detailUrl}`;
    navigator.clipboard.writeText(captionText);
    setCopiedCaptionId(job.id);
    setTimeout(() => setCopiedCaptionId(null), 2500);
  };

  const handleCopyDesc = (job) => {
    const descText = `${job.title} - ${job.company}\nLocation: ${job.location || job.city || "Global"}\n\n${job.description || "Apply on HingeOut for full job requirements and details."}`;
    navigator.clipboard.writeText(descText);
    setCopiedDescId(job.id);
    setTimeout(() => setCopiedDescId(null), 2500);
  };

  const handleCopyLink = (jobId) => {
    const link = getJobDetailUrl(jobId);
    navigator.clipboard.writeText(link);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const formatPostedDate = (dateStr) => {
    if (!dateStr) return "Today";
    const date = new Date(dateStr);
    const now = new Date();
    const diffHours = Math.floor((now - date) / (1000 * 60 * 60));
    if (diffHours < 24) return "Today";
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  if (isCheckingAuth) {
    return (
      <div className="flex min-h-screen bg-slate-50 text-slate-800 font-sans">
        <CreatorSidebar user={creatorUser} />
        <main className="flex-1 p-8 flex items-center justify-center">
          <div className="text-center space-y-3">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto" />
            <p className="text-xs font-semibold text-slate-500">Verifying Creator Status...</p>
          </div>
        </main>
      </div>
    );
  }

  // 🔒 RESTRICTED CREATOR ACCESS GATE
  if (!isCreator) {
    return (
      <div className="flex min-h-screen bg-slate-50 text-slate-800 font-sans">
        <CreatorSidebar user={null} />
        <main className="flex-1 p-6 lg:p-10 flex items-center justify-center">
          <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 max-w-lg w-full text-center space-y-6 shadow-xl relative overflow-hidden">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mx-auto shadow-sm">
              <Lock size={32} />
            </div>

            <div className="space-y-2">
              <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                Creator Exclusive Access
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Register as a Creator to Access Paid Job Opportunities
              </h1>
              <p className="text-xs text-slate-500 leading-relaxed">
                The HingeOut Creator Job Network and CPC link sharing system are exclusively reserved for registered Creator partners. Sign up as a creator or log in to access over 139,000+ paid job posts.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <Link
                href="/register"
                className="w-full py-3.5 px-6 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl text-xs transition flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-blue-600/20"
              >
                <UserPlus size={16} /> Register as Creator
              </Link>

              <Link
                href="/login"
                className="w-full py-3 px-6 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <UserCheck size={16} /> Creator Log In
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 font-sans">
      <CreatorSidebar user={creatorUser} />
      <main className="flex-1 overflow-y-auto p-6 lg:p-10 max-w-7xl mx-auto space-y-8">
        
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-xl">
          <div className="space-y-3 relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-blue-200 text-xs font-semibold">
              <Sparkles size={14} className="animate-pulse" /> HingeOut Creator Network (139k+ Paid Jobs)
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Live Creator Job Opportunities & CPC Rates
            </h1>
            <p className="text-sm text-blue-100 leading-relaxed">
              Welcome creator <span className="font-extrabold text-white">{creatorUser?.name || "Partner"}</span>! Share real job opportunities with your community. Every candidate click via your tracked link credits your live CPC balance.
            </p>
          </div>
        </div>

        {/* Search & Dynamic Filter Controls */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4 shadow-sm">
          <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by keywords, job title, or company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-blue-500 transition"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-blue-600/10"
            >
              Search Opportunities
            </button>
          </form>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Job Type</label>
              <select
                value={jobType}
                onChange={(e) => { setJobType(e.target.value); setOffset(0); }}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-700 focus:outline-none focus:border-blue-500"
              >
                <option value="">All Job Types</option>
                <option value="full-time">Full-Time</option>
                <option value="part-time">Part-Time</option>
                <option value="contract">Contract</option>
                <option value="internship">Internship</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Work Mode</label>
              <select
                value={workMode}
                onChange={(e) => { setWorkMode(e.target.value); setOffset(0); }}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-700 focus:outline-none focus:border-blue-500"
              >
                <option value="">All Work Modes</option>
                <option value="remote">Remote Only</option>
                <option value="hybrid">Hybrid</option>
                <option value="onsite">On-Site</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Location</label>
              <select
                value={location}
                onChange={(e) => { setLocation(e.target.value); setOffset(0); }}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-700 focus:outline-none focus:border-blue-500"
              >
                <option value="">All Locations</option>
                <option value="US">United States (US)</option>
                <option value="GB">United Kingdom (GB)</option>
                <option value="IN">India (IN)</option>
                <option value="CA">Canada (CA)</option>
                <option value="DE">Germany (DE)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => { setSortBy(e.target.value); setOffset(0); }}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-700 focus:outline-none focus:border-blue-500"
              >
                <option value="newest">Newest First</option>
                <option value="most_relevant">Most Relevant</option>
                <option value="high_cpa">High Value Openings</option>
              </select>
            </div>
          </div>
        </div>

        {/* Job Results Feed */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 animate-pulse shadow-sm">
                <div className="w-10 h-10 bg-slate-200 rounded-xl" />
                <div className="h-5 bg-slate-200 rounded w-3/4" />
                <div className="h-4 bg-slate-200 rounded w-1/2" />
                <div className="h-10 bg-slate-200 rounded-xl mt-4" />
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="bg-white border border-rose-200 rounded-2xl p-8 text-center space-y-4 max-w-lg mx-auto shadow-sm">
            <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto border border-rose-100">
              <AlertCircle size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Job Feed Notice</h3>
            <p className="text-xs text-slate-600">{errorMessage}</p>
            <button
              onClick={fetchJobs}
              className="px-5 py-2.5 bg-slate-900 text-white font-bold rounded-xl text-xs transition cursor-pointer hover:bg-slate-800 inline-flex items-center gap-2"
            >
              <RefreshCw size={14} /> Retry Connection
            </button>
          </div>
        ) : jobs.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3 shadow-sm">
            <Building2 size={32} className="mx-auto text-slate-400" />
            <h3 className="text-lg font-bold text-slate-800">No Creator Jobs Found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              No job postings match your selected criteria. Try clearing filters or searching for different keywords.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((job) => {
                const jobDetailUrl = getJobDetailUrl(job.id);
                const isShareOpen = activeShareJob?.id === job.id;

                const cpcDisplay = getCpcRate(job);
                const cpaDisplay = getCpaRate(job);

                return (
                  <div
                    key={job.id}
                    className="bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-5 space-y-4 flex flex-col justify-between transition-all relative shadow-sm hover:shadow-md"
                  >
                    <div className="space-y-3">
                      {/* Top Header Row */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center shrink-0 text-blue-600 font-bold text-base uppercase">
                            {job.logo ? (
                              <img src={job.logo} alt={job.company} className="w-full h-full object-contain p-1" />
                            ) : (
                              (job.company || "Q").charAt(0)
                            )}
                          </div>
                          <div>
                            <h3 className="text-base font-extrabold text-slate-900 line-clamp-1 leading-snug">
                              {job.title}
                            </h3>
                            <p className="text-xs text-slate-500 font-medium">
                              {job.company || "Featured Company"}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-1 shrink-0">
                          <span className="text-[10px] bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded-full font-bold">
                            Paid Job
                          </span>
                          <span className="text-[10px] text-slate-400 font-medium">
                            {formatPostedDate(job.posted_date)}
                          </span>
                        </div>
                      </div>

                      {/* Location & Employment Pills */}
                      <div className="flex flex-wrap gap-2 text-xs text-slate-600 pt-1">
                        <span className="inline-flex items-center gap-1 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg text-xs font-medium">
                          <MapPin size={12} className="text-slate-400" />
                          {[job.city, job.country].filter(Boolean).join(", ") || job.location || "Global"}
                        </span>
                        <span className="inline-flex items-center gap-1 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg text-xs font-medium capitalize">
                          <Briefcase size={12} className="text-slate-400" />
                          {job.job_type || "Full-time"}
                        </span>
                      </div>

                      {/* Real CPC & CPA Box */}
                      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 space-y-1">
                        <span className="block text-[11px] font-bold text-emerald-700">
                          Earn per Click (CPC)
                        </span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-extrabold text-emerald-700 font-mono">
                            ₹{cpcDisplay}
                          </span>
                          <span className="text-[10px] text-emerald-600 font-medium">
                            (includes ₹{cpaDisplay} CPA bonus)
                          </span>
                        </div>
                      </div>

                      {/* Action Buttons Row (Share | Caption | Apply Now) */}
                      <div className="grid grid-cols-3 gap-2 pt-1">
                        <button
                          onClick={() => setActiveShareJob(isShareOpen ? null : job)}
                          className="py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-blue-600/10"
                        >
                          <Share2 size={14} /> Share
                        </button>

                        <button
                          onClick={() => handleCopyCaption(job)}
                          className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 rounded-xl font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          {copiedCaptionId === job.id ? <Check size={14} className="text-emerald-600" /> : <FileText size={14} />}
                          {copiedCaptionId === job.id ? "Copied" : "Caption"}
                        </button>

                        <Link
                          href={jobDetailUrl}
                          className="py-2.5 px-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs transition flex items-center justify-center gap-1 cursor-pointer text-center"
                        >
                          Apply Now
                        </Link>
                      </div>

                      {/* Job Description Box */}
                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-700">Job Description</span>
                          <button
                            onClick={() => handleCopyDesc(job)}
                            className="text-[11px] text-blue-600 hover:text-blue-700 flex items-center gap-1 font-semibold cursor-pointer"
                          >
                            {copiedDescId === job.id ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                            {copiedDescId === job.id ? "Copied" : "Copy"}
                          </button>
                        </div>
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {job.description ? job.description.replace(/<[^>]*>?/gm, "") : `Hiring ${job.title} at ${job.company}. Click below to see full requirements.`}
                        </p>
                        <Link
                          href={jobDetailUrl}
                          className="inline-block text-xs font-bold text-blue-600 hover:underline pt-0.5"
                        >
                          See Full Description
                        </Link>
                      </div>
                    </div>

                    {/* Share Options Popup */}
                    {isShareOpen && (
                      <div className="bg-white border border-blue-200 rounded-2xl p-4 space-y-3 mt-3 shadow-xl relative z-20 animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900">Share Options</span>
                          <button
                            onClick={() => setActiveShareJob(null)}
                            className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100"
                          >
                            <X size={14} />
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => {
                              const caption = `Check out this opening for ${job.title} at ${job.company} on HingeOut!\n${jobDetailUrl}`;
                              window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(caption)}`, "_blank");
                            }}
                            className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition cursor-pointer shadow-sm"
                          >
                            <MessageCircle size={14} /> WhatsApp
                          </button>

                          <button
                            onClick={() => {
                              window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(jobDetailUrl)}`, "_blank");
                            }}
                            className="py-2.5 px-3 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition cursor-pointer shadow-sm"
                          >
                            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                            </svg> LinkedIn
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <button
                            onClick={() => handleCopyLink(job.id)}
                            className="py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 transition cursor-pointer"
                          >
                            {copiedLink ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                            {copiedLink ? "Copied!" : "Copy Full Link"}
                          </button>

                          <button
                            onClick={() => handleCopyLink(job.id)}
                            className="py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 transition cursor-pointer"
                          >
                            <Copy size={12} /> Copy Short Link
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Pagination Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-200">
              <span className="text-xs font-medium text-slate-500">
                Showing <strong className="text-slate-900">{offset + 1}</strong> to{" "}
                <strong className="text-slate-900">{Math.min(offset + limit, totalJobs)}</strong> of{" "}
                <strong className="text-slate-900">{totalJobs.toLocaleString()}</strong> openings
              </span>

              <div className="flex items-center gap-3">
                <button
                  disabled={offset === 0 || isLoading}
                  onClick={() => setOffset(Math.max(0, offset - limit))}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                    offset === 0 || isLoading
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                      : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 shadow-sm"
                  }`}
                >
                  <ArrowLeft size={14} /> Previous
                </button>

                <button
                  disabled={!hasMore || isLoading}
                  onClick={() => setOffset(offset + limit)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                    !hasMore || isLoading
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                      : "bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-600/10"
                  }`}
                >
                  Next <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

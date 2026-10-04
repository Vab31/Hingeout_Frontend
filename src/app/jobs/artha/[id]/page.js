"use client";

import { useState, useEffect, use } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  MapPin,
  Clock,
  Briefcase,
  Share2,
  Building2,
  AlertCircle,
  Sparkles,
  ExternalLink,
  Check,
  Copy,
} from "lucide-react";
import Navbar from "@/component/nav";
import Footer from "@/component/footer";

export default function ArthaJobDetailPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const { id } = params;
  const searchParams = useSearchParams();
  const ref = searchParams.get("ref") || "";

  const [job, setJob] = useState(null);
  const [creator, setCreator] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);

  const router = useRouter();
  const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  const API_URL = rawApiUrl.replace(/\/api\/?$/, "");

  useEffect(() => {
    fetchJobDetail();
  }, [id, ref]);

  const fetchJobDetail = async () => {
    setIsLoading(true);
    setError("");
    try {
      const url = `${API_URL}/api/artha/jobs/${id}${ref ? `?ref=${encodeURIComponent(ref)}` : ""}`;
      const res = await fetch(url);
      const data = await res.json();

      if (res.ok && data.success) {
        setJob(data.data);
        if (data.creator) setCreator(data.creator);
      } else {
        setError(data.message || "Job opportunity not found or no longer active.");
      }
    } catch (err) {
      console.error("Error fetching Artha job detail:", err);
      setError("Failed to load job details from HingeOut servers.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleApplyClick = () => {
    if (!job) return;
    const trackingUrl = `${API_URL}/api/artha/jobs/${id}/apply${ref ? `?ref=${encodeURIComponent(ref)}` : ""}`;
    window.open(trackingUrl, "_blank", "noopener,noreferrer");
  };

  const handleShareClick = () => {
    const currentUrl = typeof window !== "undefined" ? window.location.href : "";
    navigator.clipboard.writeText(currentUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-[#f5f2e9] text-gray-900 pt-24 pb-16 flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto" />
            <p className="text-xs font-mono text-gray-500">Loading opportunity details...</p>
          </div>
        </div>
      </>
    );
  }

  if (error || !job) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-[#f5f2e9] text-gray-900 pt-24 pb-16 px-4 flex items-center justify-center">
          <div className="bg-white border border-gray-200 rounded-3xl p-8 max-w-md w-full text-center space-y-4 shadow-xl">
            <AlertCircle size={36} className="mx-auto text-red-500" />
            <h2 className="text-xl font-bold">Opportunity Not Available</h2>
            <p className="text-xs text-gray-600">{error || "This job listing may have been filled or expired."}</p>
            <button
              onClick={() => router.push("/jobs/artha")}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition"
            >
              Explore Other Opportunities
            </button>
          </div>
        </div>
      </>
    );
  }

  // Extract skills/tags or fallbacks matching Image 2
  const skillsList = job.skills && job.skills.length > 0
    ? job.skills
    : [
        "techno-commercial risk assessment",
        "development risk",
        "due diligence",
        "construction management",
        "portfolio reporting",
      ];

  const creatorName = creator?.name || "Featured Creator";

  return (
    <>
      <Navbar />
      {/* Outer Page Container with Warm Cream Background matching Image 2 */}
      <div className="min-h-screen bg-[#f5f2e9] text-gray-900 pt-20 pb-28 px-3 sm:px-6">
        <div className="max-w-xl mx-auto space-y-4">

          {/* Card Frame matching Image 2 */}
          <div className="bg-[#fffdf7] border border-[#e5dec9] rounded-3xl p-5 sm:p-7 shadow-2xl space-y-6 relative overflow-hidden">

            {/* Creator Header Bar (Matching Image 2 top bar) */}
            <div className="flex items-center gap-3 pb-4 border-b border-gray-200/60">
              <button
                onClick={() => router.back()}
                className="p-1.5 rounded-full hover:bg-gray-200/50 text-gray-700 transition cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-pink-500 text-white font-bold flex items-center justify-center overflow-hidden shrink-0 border border-white shadow">
                  {creatorName.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 leading-tight">{creatorName}</h4>
                  <span className="text-[11px] text-gray-500 font-medium">HingeOut Creator Partner</span>
                </div>
              </div>
            </div>

            {/* Company Logo & Name Header */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-teal-900 text-white font-bold text-lg flex items-center justify-center shrink-0 shadow-md">
                  {job.logo ? (
                    <img src={job.logo} alt={job.company} className="w-full h-full object-contain p-1 rounded-2xl" />
                  ) : (
                    (job.company || "C").charAt(0)
                  )}
                </div>
                <div>
                  <span className="text-xs font-semibold text-gray-500">{job.company || "Featured Employer"}</span>
                </div>
              </div>

              {/* Job Title */}
              <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight leading-snug">
                {job.title}
              </h1>

              {/* Location & Employment Type */}
              <div className="space-y-2 text-xs text-gray-600 pt-1">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-gray-400 shrink-0" />
                  <span>{[job.city, job.state, job.country].filter(Boolean).join(", ") || job.location || "Global"}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-gray-400 shrink-0" />
                  <span className="capitalize">{job.job_type || "Full-time"}</span>
                </div>
              </div>

              {/* Skills / Keyword Tags (Matching Image 2 Pills) */}
              <div className="flex flex-wrap gap-2 pt-2">
                {skillsList.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-sky-50 border border-sky-300 text-sky-700 rounded-lg text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <hr className="border-gray-200/80" />

            {/* About the Job Section */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-gray-900">About the Job</h2>
              <h3 className="text-sm font-bold text-gray-800">Job Description Summary</h3>

              <div
                className="text-xs sm:text-sm text-gray-700 leading-relaxed space-y-3 font-normal prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{
                  __html: job.description || `<p>Hiring ${job.title} at ${job.company || 'Featured Company'}. Click below to view complete responsibilities and apply directly.</p>`,
                }}
              />
            </div>

          </div>
        </div>

        {/* Sticky Floating Bottom Bar (Matching Image 2 bottom bar) */}
        <div className="fixed bottom-4 left-0 right-0 z-40 px-4">
          <div className="max-w-xl mx-auto bg-white/95 backdrop-blur-md border border-gray-300 rounded-2xl p-2.5 shadow-2xl flex items-center gap-2">
            <button
              onClick={handleShareClick}
              className="p-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition flex items-center justify-center shrink-0 cursor-pointer"
              title="Share Opportunity"
            >
              {copiedLink ? <Check size={18} className="text-green-600" /> : <Share2 size={18} />}
            </button>

            <button
              onClick={handleApplyClick}
              className="flex-1 py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl text-sm transition flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-600/20"
            >
              Apply Now <ExternalLink size={16} />
            </button>
          </div>
        </div>

      </div>
      <Footer />
    </>
  );
}

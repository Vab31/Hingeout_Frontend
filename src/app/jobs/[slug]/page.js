"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Navbar from "@/component/nav";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Briefcase,
  Building2,
  Clock,
  ExternalLink,
  CheckCircle2,
  ArrowLeft,
  Share2,
  DollarSign,
  Sparkles,
} from "lucide-react";
import { fetchPublicJobBySlug } from "@/lib/api";

import ShareJobModal from "@/component/ShareJobModal";
import { event as trackGAEvent } from "@/lib/gtag";

export default function JobDetailPage() {
  const params = useParams();
  const slug = params?.slug;

  const [job, setJob] = useState(null);
  const [relatedJobs, setRelatedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  useEffect(() => {
    if (slug) {
      loadJobDetails();
    }
  }, [slug]);

  const loadJobDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchPublicJobBySlug(slug);
      if (res.success && res.data) {
        setJob(res.data);
        setRelatedJobs(res.relatedJobs || []);
      } else {
        setError("Job posting not found or no longer available.");
      }
    } catch (err) {
      setError("Failed to connect to HingOut API.");
    } finally {
      setLoading(false);
    }
  };

  const handleApplyClick = () => {
    if (!job) return;
    const searchParams = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
    const ref = searchParams ? searchParams.get("ref") || "" : "";
    const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    const cleanBaseUrl = rawApiUrl.replace(/\/api\/?$/, "");
    const trackingUrl = `${cleanBaseUrl}/api/jobs/${job._id}/apply${ref ? `?ref=${encodeURIComponent(ref)}` : ""}`;

    trackGAEvent({
      action: "apply_click",
      category: "engagement",
      label: job.slug,
      value: 1,
    });

    window.open(trackingUrl, "_blank", "noopener,noreferrer");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] text-white pt-24 pb-16 flex items-center justify-center">
        <Navbar />
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-gray-400 text-sm">Loading job details...</p>
        </div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="min-h-screen bg-[#050505] text-white pt-24 pb-16">
        <Navbar />
        <div className="max-w-xl mx-auto px-6 text-center py-20 bg-white/5 border border-white/10 rounded-3xl mt-10">
          <h2 className="text-2xl font-bold mb-3">Job Listing Unavailable</h2>
          <p className="text-gray-400 mb-6">{error || "This job may have expired."}</p>
          <Link href="/jobs">
            <button className="px-6 py-2.5 bg-blue-600 rounded-xl font-semibold hover:bg-blue-500 transition-all flex items-center gap-2 mx-auto">
              <ArrowLeft size={16} /> Back to All Jobs
            </button>
          </Link>
        </div>
      </div>
    );
  }

  // Schema.org JobPosting structured data
  const jsonLd = {
    "@context": "https://schema.org/",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.postedDate || job.createdAt,
    employmentType: job.employmentType ? job.employmentType.toUpperCase().replace("-", "_") : "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: job.companyId?.name || "Hiring Company",
      sameAs: job.companyId?.website || undefined,
      logo: job.companyId?.logo || undefined,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location || "Remote",
        addressCountry: job.country || "IN",
      },
    },
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-16 font-sans">
      <Navbar />

      {/* JSON-LD Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        {/* Back Link */}
        <Link
          href="/jobs"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft size={16} /> Back to Job Directory
        </Link>

        {/* Job Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#0c0c0e] border border-white/10 rounded-3xl p-6 sm:p-8 mb-8 shadow-2xl relative overflow-hidden"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-white/10 flex items-center justify-center text-2xl font-bold text-white shrink-0">
                {job.companyId?.logo ? (
                  <img
                    src={job.companyId.logo}
                    alt={job.companyId.name}
                    className="w-full h-full object-contain rounded-2xl"
                  />
                ) : (
                  <Building2 size={32} className="text-blue-400" />
                )}
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-1 leading-tight">
                  {job.title}
                </h1>
                <p className="text-blue-400 font-semibold text-base sm:text-lg">
                  {job.companyId?.name || "Hiring Employer"}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => setIsShareModalOpen(true)}
                className="w-full sm:w-auto px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl border border-white/10 transition-all flex items-center justify-center gap-2 text-sm shrink-0"
              >
                <Share2 size={18} className="text-blue-400" /> Share & Track
              </button>

              <button
                onClick={handleApplyClick}
                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-2xl shadow-xl shadow-blue-500/20 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 text-base shrink-0"
              >
                Apply Now <ExternalLink size={18} />
              </button>
            </div>
          </div>

          {/* Key Attributes Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 text-sm">
            <div className="bg-white/5 border border-white/5 rounded-xl p-3">
              <span className="text-xs text-gray-500 block mb-1">Location</span>
              <div className="font-semibold text-gray-200 flex items-center gap-1.5">
                <MapPin size={16} className="text-blue-400" /> {job.location}
              </div>
            </div>

            <div className="bg-white/5 border border-white/5 rounded-xl p-3">
              <span className="text-xs text-gray-500 block mb-1">Employment Type</span>
              <div className="font-semibold text-gray-200 flex items-center gap-1.5">
                <Briefcase size={16} className="text-purple-400" /> {job.employmentType}
              </div>
            </div>

            <div className="bg-white/5 border border-white/5 rounded-xl p-3">
              <span className="text-xs text-gray-500 block mb-1">Work Mode</span>
              <div className="font-semibold text-gray-200 flex items-center gap-1.5">
                <Sparkles size={16} className="text-green-400" /> {job.workMode}
              </div>
            </div>

            <div className="bg-white/5 border border-white/5 rounded-xl p-3">
              <span className="text-xs text-gray-500 block mb-1">Experience</span>
              <div className="font-semibold text-gray-200 flex items-center gap-1.5">
                <Clock size={16} className="text-amber-400" />{" "}
                {job.isFresherFriendly
                  ? "Fresher Eligible"
                  : job.experienceMin !== null
                  ? `${job.experienceMin}-${job.experienceMax || "+"} yrs`
                  : "Not Specified"}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Content & Requirements */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Description */}
          <div className="lg:col-span-8 bg-[#0c0c0e] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="text-lg font-bold text-white mb-4 pb-2 border-b border-white/10">
                Job Overview & Description
              </h3>
              <div className="text-gray-300 whitespace-pre-line text-sm sm:text-base leading-relaxed">
                {job.description}
              </div>
            </div>

            {/* Required Skills */}
            {job.skills && job.skills.length > 0 && (
              <div className="pt-4 border-t border-white/10">
                <h4 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-3">
                  Required Skills & Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((sk) => (
                    <span
                      key={sk}
                      className="px-3 py-1.5 rounded-xl bg-blue-500/10 text-blue-300 border border-blue-500/20 text-xs font-semibold"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Company Info Box */}
            <div className="bg-[#0c0c0e] border border-white/10 rounded-3xl p-6">
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
                About the Company
              </h4>
              <h3 className="text-xl font-bold text-white mb-2">{job.companyId?.name}</h3>
              {job.companyId?.description && (
                <p className="text-gray-400 text-xs leading-relaxed mb-4">
                  {job.companyId.description}
                </p>
              )}
              {job.companyId?.website && (
                <a
                  href={job.companyId.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-blue-400 hover:underline flex items-center gap-1 font-semibold"
                >
                  Visit Official Website <ExternalLink size={12} />
                </a>
              )}
            </div>

            {/* Apply Action Card */}
            <div className="bg-gradient-to-br from-blue-900/30 via-[#0c0c0e] to-purple-900/20 border border-blue-500/30 rounded-3xl p-6 text-center">
              <CheckCircle2 size={36} className="text-blue-400 mx-auto mb-3" />
              <h4 className="text-lg font-bold text-white mb-2">Ready to Apply?</h4>
              <p className="text-gray-400 text-xs mb-6">
                Clicking apply will securely route you directly to {job.companyId?.name}'s official career page.
              </p>
              <button
                onClick={handleApplyClick}
                className="w-full py-3 bg-white text-black font-extrabold rounded-xl hover:bg-gray-100 transition-all flex items-center justify-center gap-2 text-sm"
              >
                Apply on Company Site <ExternalLink size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Related Jobs Section */}
        {relatedJobs.length > 0 && (
          <div className="mt-16 pt-10 border-t border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6">Related Job Opportunities</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedJobs.map((rj) => (
                <Link key={rj._id} href={`/jobs/${rj.slug}`}>
                  <div className="bg-[#0c0c0e] border border-white/10 hover:border-blue-500/40 rounded-2xl p-5 transition-all hover:-translate-y-1">
                    <h4 className="text-sm font-bold text-white line-clamp-1 mb-1">{rj.title}</h4>
                    <p className="text-xs text-blue-400 mb-3">{rj.companyId?.name}</p>
                    <div className="flex items-center justify-between text-[11px] text-gray-500">
                      <span>{rj.location}</span>
                      <span>{rj.employmentType}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Share & Track Modal */}
      <ShareJobModal
        job={job}
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
      />
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import {
  Share2,
  Copy,
  Check,
  X,
  Send,
  MessageCircle,
  Globe,
  Sparkles,
} from "lucide-react";
import { event as trackGAEvent } from "@/lib/gtag";

export default function ShareJobModal({ job, isOpen, onClose }) {
  const [userId, setUserId] = useState("user_ref_101");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("user") || localStorage.getItem("authToken");
      if (storedUser) {
        try {
          const parsed = JSON.parse(storedUser);
          if (parsed._id) setUserId(parsed._id);
        } catch (e) {
          // If storedUser is token or string, use snippet
          setUserId(storedUser.substring(0, 12));
        }
      }
    }
  }, []);

  if (!isOpen || !job) return null;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (typeof window !== "undefined" ? window.location.origin : "http://localhost:3000");
  const uniqueShareUrl = `${siteUrl}/jobs/${job.slug}?ref=${encodeURIComponent(userId)}`;
  const shareText = `Check out this opening for ${job.title} at ${job.companyId?.name || "Hiring Company"} on HingOut!`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(uniqueShareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);

    trackGAEvent({
      action: "share_job_copied",
      category: "engagement",
      label: job.slug,
      value: 1,
    });
  };

  const handleSocialShare = (platform, shareLink) => {
    trackGAEvent({
      action: `share_job_${platform}`,
      category: "engagement",
      label: job.slug,
      value: 1,
    });
    window.open(shareLink, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#0c0c0e] border border-blue-500/30 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative text-white">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Share2 size={20} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Share Opportunity & Track Referrals</h3>
            <p className="text-xs text-gray-400">Generate your personal tracked link</p>
          </div>
        </div>

        {/* Unique Link Display */}
        <div className="mb-6 space-y-2">
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">
            Your Unique Referral Link
          </label>
          <div className="flex items-center gap-2 bg-black/60 border border-white/10 rounded-xl p-2 pl-3">
            <input
              type="text"
              readOnly
              value={uniqueShareUrl}
              className="bg-transparent w-full text-xs text-blue-300 font-mono focus:outline-none"
            />
            <button
              onClick={handleCopyLink}
              className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-xs transition-all flex items-center gap-1.5 shrink-0"
            >
              {copied ? <Check size={14} className="text-green-300" /> : <Copy size={14} />}
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <p className="text-[11px] text-gray-500 flex items-center gap-1">
            <Sparkles size={12} className="text-blue-400" /> Candidate clicks generated via this link will credit your User ID ({userId}).
          </p>
        </div>

        {/* Quick Share Buttons */}
        <div className="space-y-3">
          <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider">
            Quick Share Options
          </span>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() =>
                handleSocialShare(
                  "whatsapp",
                  `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText}\n${uniqueShareUrl}`)}`
                )
              }
              className="py-2.5 px-4 bg-green-500/10 hover:bg-green-500/20 text-green-400 border border-green-500/20 rounded-xl font-semibold text-xs transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle size={16} /> WhatsApp
            </button>

            <button
              onClick={() =>
                handleSocialShare(
                  "telegram",
                  `https://t.me/share/url?url=${encodeURIComponent(uniqueShareUrl)}&text=${encodeURIComponent(shareText)}`
                )
              }
              className="py-2.5 px-4 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/20 rounded-xl font-semibold text-xs transition-all flex items-center justify-center gap-2"
            >
              <Send size={16} /> Telegram
            </button>

            <button
              onClick={() =>
                handleSocialShare(
                  "linkedin",
                  `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(uniqueShareUrl)}`
                )
              }
              className="py-2.5 px-4 bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/20 rounded-xl font-semibold text-xs transition-all flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
              </svg>
              LinkedIn
            </button>

            <button
              onClick={() =>
                handleSocialShare(
                  "twitter",
                  `https://twitter.com/intent/tweet?url=${encodeURIComponent(uniqueShareUrl)}&text=${encodeURIComponent(shareText)}`
                )
              }
              className="py-2.5 px-4 bg-gray-500/10 hover:bg-gray-500/20 text-gray-300 border border-gray-500/20 rounded-xl font-semibold text-xs transition-all flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              X / Twitter
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

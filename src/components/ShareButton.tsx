"use client";

import React, { useState } from "react";
import { Check, Share2 } from "lucide-react";

export default function ShareButton({ productName }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: productName,
          url: window.location.href,
        });
        return;
      } catch (err) {
        if (err?.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-live="polite"
      className="inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-white/15 px-5 py-3.5 rounded-xl font-semibold text-sm smooth-btn active:scale-[0.98] w-full sm:w-auto"
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          Link Copied
        </>
      ) : (
        <>
          <Share2 className="w-4 h-4" />
          Share Spec
        </>
      )}
    </button>
  );
}

"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { MessageCircle } from "lucide-react";
import ShareButton from "./ShareButton";
import { getWhatsAppUrl } from "../lib/contacts";

const InquireModal = dynamic(() => import("./InquireModal"), {
  ssr: false,
});

export default function ProductInquiryActions({ product }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const directWhatsAppUrl = getWhatsAppUrl(
    `Hi Reshmi Engineering, I'm interested in ${product.name}. Please share lead time and quote details.`
  );

  return (
    <>
      <div className="mb-10 bg-slate-50 dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <span className="block text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-1">
            Job Work Pricing
          </span>
          <span className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            {product.price !== "₹---" ? product.price : "Request Quote"}
          </span>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5">
            Based on alloy grade, batch quantity, and tolerance band.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3.5 rounded-xl font-semibold text-sm smooth-btn shadow-sm active:scale-[0.98]"
          >
            Request Process Quote
          </button>
          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3.5 rounded-xl font-semibold text-sm smooth-btn shadow-sm active:scale-[0.98]"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
          <ShareButton productName={product.name} />
        </div>
      </div>

      <InquireModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={product}
      />
    </>
  );
}

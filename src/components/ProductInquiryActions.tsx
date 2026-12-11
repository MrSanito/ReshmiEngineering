"use client";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import ShareButton from "./ShareButton";
import { getWhatsAppUrl } from "../lib/contacts";

const InquireModal = dynamic(() => import("./InquireModal"), {
  ssr: false,
});

export default function ProductInquiryActions({ product }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleInquire = () => {
    const whatsappUrl = getWhatsAppUrl(`Hi Reshmi Engineering, I'm interested in ${product.name}. Please provide more details.`);
    window.open(whatsappUrl, "_blank");
    setIsModalOpen(true);
  };

  return (
    <>
      <div className="mb-12 bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-8">
        <div>
          <span className="block text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500 font-bold mb-2">Estimated Job Cost</span>
          <span className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">
            {product.price !== "₹---" ? product.price : "Request Quote"}
          </span>
          <p className="text-xs text-blue-700 dark:text-sky-400 mt-2 font-medium italic">* Pricing varies with material grade, batch quantity, and tolerance band</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 flex-1 sm:flex-none">
          <button 
            onClick={handleInquire}
            className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-5 rounded-2xl font-extrabold text-xl smooth-btn shadow-xl shadow-emerald-600/20 hover:-translate-y-0.5 active:scale-95 flex-1"
          >
            Inquire on WhatsApp
          </button>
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

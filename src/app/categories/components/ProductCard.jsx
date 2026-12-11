"use client";
import React, { useState, memo } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { getWhatsAppUrl } from "src/lib/contacts";

const InquireModal = dynamic(() => import("src/components/InquireModal"), {
  ssr: false,
});

const ProductCard = ({ product }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        className="card group glass-card rounded-3xl shadow-lg hover:shadow-xl hover:shadow-blue-500/15 border border-slate-200/70 dark:border-white/10 hover:border-blue-500/40 overflow-hidden flex flex-col h-full"
      >
        <Link
          href={`/products/${product.id}`}
          className="relative h-60 overflow-hidden bg-slate-100 dark:bg-slate-800 cursor-pointer block"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            quality={70}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover smooth-img group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]" />
        </Link>

        <div className="card-body p-7 flex-1 flex flex-col">
          <Link href={`/products/${product.id}`}>
            <h3 className="font-bold text-slate-900 dark:text-white text-xl mb-1 tracking-tight group-hover:text-blue-600 dark:group-hover:text-sky-400 smooth-link">
              {product.name}
            </h3>
          </Link>
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-3 line-clamp-2 flex-1 leading-relaxed">
            {product.description}
          </p>
          <Link
            href={`/products/${product.id}`}
            className="text-blue-600 dark:text-sky-400 text-sm font-bold hover:underline mb-4 inline-block smooth-link"
          >
            View Process Specs &rarr;
          </Link>

          <div className="mt-auto pt-4 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between gap-4">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-slate-400 dark:text-slate-500 font-bold mb-0.5">
                Job Work Rate
              </span>
              <span className="text-base font-extrabold text-slate-950 dark:text-white">
                {product.price !== "₹---" ? product.price : "Custom Quote"}
              </span>
            </div>
            <button
              onClick={() => {
                const whatsappUrl = getWhatsAppUrl(
                  `Hi Reshmi Engineering, I'm interested in ${product.name}. Please share process lead time and quote.`
                );
                window.open(whatsappUrl, "_blank");
                setIsModalOpen(true);
              }}
              className="btn btn-sm h-10 px-5 bg-slate-950 dark:bg-white text-white dark:text-slate-950 group-hover:bg-blue-600 group-hover:text-white border-0 font-bold rounded-xl shadow-md"
            >
              Inquire
            </button>
          </div>
        </div>
      </motion.div>

      <InquireModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={product}
      />
    </>
  );
};

export default memo(ProductCard);

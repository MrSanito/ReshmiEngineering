"use client";
import React, { useState, memo } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";

const InquireModal = dynamic(() => import("src/components/InquireModal"), {
  ssr: false,
});

const ProductCard = ({ product }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <article className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-white/10 hover:border-blue-500/45 shadow-sm hover:shadow-lg smooth-card overflow-hidden flex flex-col h-full">
        <Link
          href={`/products/${product.id}`}
          className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800 block"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            quality={75}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover smooth-img group-hover:scale-105"
          />
        </Link>

        <div className="p-6 flex-1 flex flex-col">
          <Link href={`/products/${product.id}`} className="block mb-2">
            <h3 className="font-bold text-slate-900 dark:text-white text-lg tracking-tight group-hover:text-blue-600 dark:group-hover:text-sky-400 smooth-link">
              {product.name}
            </h3>
          </Link>
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2 flex-1 leading-relaxed">
            {product.description}
          </p>
          <Link
            href={`/products/${product.id}`}
            className="inline-flex items-center gap-1.5 text-blue-600 dark:text-sky-400 text-sm font-semibold hover:underline mb-5 smooth-link"
          >
            View Process Specs
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <div className="mt-auto pt-4 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-3">
            <div className="flex flex-col">
              <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                Job Work Rate
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                {product.price !== "₹---" ? product.price : "Custom Quote"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-blue-600 dark:hover:bg-blue-600 dark:hover:text-white text-sm font-semibold rounded-xl smooth-btn"
            >
              Inquire
            </button>
          </div>
        </div>
      </article>

      <InquireModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={product}
      />
    </>
  );
};

export default memo(ProductCard);

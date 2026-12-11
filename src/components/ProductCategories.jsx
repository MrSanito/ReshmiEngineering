"use client";
import React from "react";
import Image from "next/image";
import { categories } from "src/app/data/data";
import Link from "next/link";

const ProductCategories = () => {
  return (
    <div className="flex justify-center items-center flex-col text-center py-4 pt-24 px-4">
      <div className="max-w-3xl mb-12">
        <h2 className="font-bold text-3xl md:text-4xl my-2 text-gray-900 dark:text-white tracking-tight">
          Machining Divisions
        </h2>
        <p className="mt-3 text-gray-600 dark:text-gray-400 text-lg">
          Explore our comprehensive Lathe Machine Processes and CNC Machine Processes
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
        {categories.map((cat) => (
          <Card
            key={cat.id}
            name={cat.name}
            desc={cat.description}
            image={cat.image}
            count={cat.products.length}
            id={cat.id}
            previewItems={cat.products.slice(0, 6).map((p) => p.name)}
          />
        ))}
      </div>

      <div className="py-16 flex justify-center">
        <Link
          href="/categories"
          className="inline-flex items-center justify-center bg-orange-700 hover:bg-orange-800 text-white font-semibold py-3.5 px-8 rounded-full min-h-[48px] transition-colors shadow-lg shadow-orange-600/20"
        >
          View All 27 Processes
        </Link>
      </div>
    </div>
  );
};

const Card = ({ name, desc, image, count, id, previewItems }) => {
  return (
    <Link href={`/categories/${id}`} className="group relative block w-full h-full text-left">
      <div className="relative h-full bg-white dark:bg-gray-900 rounded-3xl overflow-hidden transition-all duration-300 transform group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-15px_rgba(249,115,22,0.3)] border border-gray-100 dark:border-gray-800 ring-1 ring-black/5 dark:ring-white/10 flex flex-col">
        {/* Image Container */}
        <div className="relative h-60 overflow-hidden bg-gray-100 dark:bg-gray-800">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity" />
          <Image
            src={image}
            alt={name}
            fill
            quality={70}
            sizes="(max-width: 768px) 100vw, 520px"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />

          <div className="absolute top-4 right-4 z-20 bg-white/95 dark:bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-orange-600 shadow-sm border border-orange-100 dark:border-orange-900/30">
            {count} Processes
          </div>
        </div>

        {/* Content */}
        <div className="p-8 flex-1 flex flex-col">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-orange-600 transition-colors">
            {name}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
            {desc}
          </p>

          <div className="flex flex-wrap gap-2 mb-8">
            {previewItems.map((item) => (
              <span
                key={item}
                className="text-xs px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-white/5">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400 group-hover:text-orange-700 dark:group-hover:text-orange-400 transition-colors">
              Explore All {count} Processes
            </span>
            <div className="w-9 h-9 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center group-hover:bg-orange-700 transition-colors duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-orange-700 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
      </div>
    </Link>
  );
};

export default ProductCategories;

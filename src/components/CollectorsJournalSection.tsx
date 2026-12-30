import React from 'react';
import { ArrowRight, Clock, Sparkles } from 'lucide-react';
import { navigateTo } from '../utils/router';
import { EDITORIAL_GUIDES } from '../data/editorialGuides';

export const CollectorsJournalSection: React.FC = () => {
  return (
    <section className="bg-[#FAF8F5] py-20 sm:py-28 lg:py-36 border-b border-[#EBE7DE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#8C6D37] font-semibold block">
            EDITORIAL PERSPECTIVES
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif text-[#16181A] font-light tracking-[-0.015em]">
            THE COLLECTOR'S JOURNAL
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed max-w-2xl mx-auto">
            Insights on horology, provenance, and the art of curation from our London and Geneva specialists.
          </p>
          <div className="w-12 h-[1px] bg-[#8C6D37]/50 mx-auto mt-4" />
        </div>

        {/* 4 Editorial Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {EDITORIAL_GUIDES.slice(0, 4).map((guide) => (
            <article
              key={guide.id}
              onClick={() => navigateTo(`/guides/${guide.slug}`)}
              className="bg-white border border-[#EBE7DE] hover:border-[#8C6D37]/70 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl group cursor-pointer"
            >
              {/* Photo Inset */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#F5F2EB]">
                <img
                  src={guide.image}
                  alt={guide.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-95"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-[#111315]/90 text-[#FAF8F5] text-[9px] uppercase tracking-[0.2em] px-2.5 py-1 font-medium border border-[#2A2D32]">
                  {guide.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-[10px] text-neutral-400 font-light">
                    <span>{guide.datePublished}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#8C6D37]" />
                      {guide.readTime}
                    </span>
                  </div>

                  <h3 className="text-xl font-serif text-[#16181A] font-normal leading-snug group-hover:text-[#8C6D37] transition-colors">
                    {guide.title}
                  </h3>

                  <p className="text-xs text-neutral-600 font-light leading-relaxed line-clamp-3">
                    {guide.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#EBE7DE]/70 flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#16181A] group-hover:text-[#8C6D37] transition-colors">
                  <span>Read guide</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All Guides Button */}
        <div className="text-center">
          <button
            onClick={() => navigateTo('/guides')}
            className="px-8 py-4 bg-[#16181A] hover:bg-[#8C6D37] text-[#FAF8F5] text-xs uppercase tracking-[0.25em] font-medium transition-colors shadow-md inline-flex items-center gap-3"
          >
            <span>Explore All Horology Guides & Journal</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};

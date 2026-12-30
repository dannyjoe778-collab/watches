import React, { useEffect } from 'react';
import { EDITORIAL_GUIDES } from '../data/editorialGuides';
import { navigateTo } from '../utils/router';
import { BookOpen, Clock, ArrowRight, ShieldCheck, Award } from 'lucide-react';

export const GuidesIndexPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Horology Guides & Provenance Journal | Aurelia & Crown Europe';
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      'Explore expert horological guides, watch authentication protocols, Cartier Love bracelet sizing, and fine gemstone reports by Aurelia & Crown London & Geneva.'
    );
  }, []);

  return (
    <div className="bg-[#FAF8F5] min-h-screen text-[#16181A] pt-28 pb-24">
      {/* Breadcrumb & Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-neutral-500 mb-6">
          <a href="/" onClick={(e) => { e.preventDefault(); navigateTo('/'); }} className="hover:text-[#8C6D37] transition-colors">Home</a>
          <span>/</span>
          <span className="text-[#8C6D37]">Horology Journal</span>
        </div>

        <div className="max-w-3xl space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-[#8C6D37] font-semibold block">
            EXPERT KNOWLEDGE & WORKSHOP PROVENANCE
          </span>
          <h1 className="text-4xl sm:text-6xl font-serif text-[#16181A] font-light tracking-[-0.015em]">
            Horology Guides & Provenance
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 font-light leading-relaxed">
            In-depth guides on Swiss timepiece authentication, warranty card verification, fine jewellery sizing, and gemstone grading written by our London and Geneva specialists.
          </p>
          <div className="w-16 h-[1px] bg-[#8C6D37]/50 mt-4" />
        </div>
      </div>

      {/* Featured Guide Spotlight */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        {(() => {
          const featured = EDITORIAL_GUIDES[0];
          return (
            <div
              onClick={() => navigateTo(`/guides/${featured.slug}`)}
              className="bg-white border border-[#EBE7DE] hover:border-[#8C6D37] transition-all duration-500 grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-sm hover:shadow-2xl cursor-pointer group"
            >
              <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#F5F2EB]">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-95"
                />
                <div className="absolute top-4 left-4 bg-[#111315]/90 text-[#FAF8F5] text-[10px] uppercase tracking-[0.25em] px-3 py-1 font-medium border border-[#2A2D32]">
                  {featured.category} • Spotlight
                </div>
              </div>
              <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-xs text-neutral-400 font-light">
                    <span>{featured.datePublished}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-[#8C6D37]">
                      <Clock className="w-3.5 h-3.5" />
                      {featured.readTime}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-serif text-[#16181A] font-normal leading-snug group-hover:text-[#8C6D37] transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-sm text-neutral-600 font-light leading-relaxed">
                    {featured.excerpt}
                  </p>
                </div>
                <div className="pt-6 border-t border-[#EBE7DE] flex items-center justify-between text-xs uppercase tracking-[0.2em] font-semibold text-[#16181A] group-hover:text-[#8C6D37]">
                  <span>Read Complete Guide</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Grid of All Guides */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-serif text-[#16181A] mb-8 pb-4 border-b border-[#EBE7DE]">
          All Horology & Provenance Articles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EDITORIAL_GUIDES.map((guide) => (
            <article
              key={guide.id}
              onClick={() => navigateTo(`/guides/${guide.slug}`)}
              className="bg-white border border-[#EBE7DE] hover:border-[#8C6D37]/70 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl group cursor-pointer"
            >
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

              <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3 text-[10px] text-neutral-400 font-light">
                    <span>{guide.datePublished}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-[#8C6D37]">
                      <Clock className="w-3 h-3" />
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

                <div className="pt-4 border-t border-[#EBE7DE]/70 flex items-center justify-between text-xs uppercase tracking-[0.2em] font-semibold text-[#16181A] group-hover:text-[#8C6D37] transition-colors">
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Trust & Workshop Footer Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="bg-[#16181A] text-[#FAF8F5] p-10 sm:p-14 border border-[#2A2D32] flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#8C6D37] font-semibold block">
              LONDON & GENEVA WORKSHOPS
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-light">
              Authenticated Pre-Owned Horology With 12-Month Guarantee
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
              Every timepiece and signed jewel featured across our journal undergoes rigorous 8-point physical verification before insured European delivery.
            </p>
          </div>
          <button
            onClick={() => navigateTo('/watches')}
            className="px-8 py-4 bg-[#8C6D37] hover:bg-[#A38248] text-[#FAF8F5] text-xs uppercase tracking-[0.25em] font-medium transition-colors whitespace-nowrap shadow-md"
          >
            Explore Collection
          </button>
        </div>
      </div>
    </div>
  );
};

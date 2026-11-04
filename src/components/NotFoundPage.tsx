import React from 'react';
import { Compass, Clock, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from './Link';
import { navigateTo } from '../utils/router';

interface NotFoundPageProps {
  onReturnHome?: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = () => {
  return (
    <div className="min-h-[70vh] bg-[#FAF8F5] flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto text-center">
        
        {/* Crest & Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#8C6D37]/40 bg-[#FAF8F5] mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#8C6D37]" />
          <span className="text-[11px] tracking-[0.25em] text-[#8C6D37] uppercase font-medium">
            Aurelia & Crown • Archives
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#16181A] tracking-tight mb-4">
          Piece or Page Not Found
        </h1>

        <p className="text-sm sm:text-base text-neutral-600 max-w-lg mx-auto leading-relaxed mb-8 font-light">
          The requested time piece, collection dossier, or institutional page is not registered in our European registry. It may have been acquired privately or the URL may contain a typographical discrepancy.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link
            href="/shop"
            className="w-full sm:w-auto px-7 py-3.5 bg-[#16181A] hover:bg-[#8C6D37] text-white text-xs uppercase tracking-[0.2em] font-semibold transition-colors flex items-center justify-center gap-2 shadow-sm"
          >
            <Compass className="w-4 h-4" />
            <span>Explore Complete Catalogue</span>
          </Link>

          <Link
            href="/"
            className="w-full sm:w-auto px-7 py-3.5 border border-[#16181A] hover:border-[#8C6D37] hover:text-[#8C6D37] text-[#16181A] text-xs uppercase tracking-[0.2em] font-medium transition-colors flex items-center justify-center gap-2"
          >
            <span>Return to Maison Home</span>
          </Link>
        </div>

        {/* Quick Link Pillars */}
        <div className="pt-8 border-t border-[#EBE7DE] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <Link
            href="/watches"
            className="p-3 bg-white border border-[#EBE7DE] hover:border-[#8C6D37] transition-colors text-left group"
          >
            <div className="text-[10px] text-[#8C6D37] uppercase tracking-wider font-semibold mb-1">
              Timepieces
            </div>
            <div className="font-serif text-[#16181A] group-hover:text-[#8C6D37] transition-colors flex items-center justify-between">
              <span>Watches</span>
              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>

          <Link
            href="/jewellery"
            className="p-3 bg-white border border-[#EBE7DE] hover:border-[#8C6D37] transition-colors text-left group"
          >
            <div className="text-[10px] text-[#8C6D37] uppercase tracking-wider font-semibold mb-1">
              Fine Jewels
            </div>
            <div className="font-serif text-[#16181A] group-hover:text-[#8C6D37] transition-colors flex items-center justify-between">
              <span>Jewellery</span>
              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>

          <Link
            href="/collections"
            className="p-3 bg-white border border-[#EBE7DE] hover:border-[#8C6D37] transition-colors text-left group"
          >
            <div className="text-[10px] text-[#8C6D37] uppercase tracking-wider font-semibold mb-1">
              Maisons
            </div>
            <div className="font-serif text-[#16181A] group-hover:text-[#8C6D37] transition-colors flex items-center justify-between">
              <span>Collections</span>
              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>

          <Link
            href="/contact"
            className="p-3 bg-white border border-[#EBE7DE] hover:border-[#8C6D37] transition-colors text-left group"
          >
            <div className="text-[10px] text-[#8C6D37] uppercase tracking-wider font-semibold mb-1">
              Advisory
            </div>
            <div className="font-serif text-[#16181A] group-hover:text-[#8C6D37] transition-colors flex items-center justify-between">
              <span>Contact Desk</span>
              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </div>

      </div>
    </div>
  );
};

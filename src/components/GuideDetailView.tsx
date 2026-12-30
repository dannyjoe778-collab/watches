import React, { useEffect } from 'react';
import { EditorialGuide } from '../data/editorialGuides';
import { Product } from '../types';
import { navigateTo, getProductUrl } from '../utils/router';
import { ProductCard } from './ProductCard';
import { Clock, Calendar, User, ArrowLeft, ShieldCheck, ArrowRight, Share2, Sparkles } from 'lucide-react';
import { SITE_DOMAIN } from '../utils/sitemapGenerator';

interface GuideDetailViewProps {
  guide: EditorialGuide;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const GuideDetailView: React.FC<GuideDetailViewProps> = ({
  guide,
  products,
  onSelectProduct,
}) => {
  useEffect(() => {
    document.title = `${guide.seoTitle}`;
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', guide.seoDescription);

    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [guide]);

  // Find featured products for this guide
  const featuredProducts = products.filter(p => guide.featuredProductIds.includes(p.id));

  // JSON-LD Article Schema
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": guide.title,
    "description": guide.seoDescription,
    "image": [guide.image],
    "datePublished": guide.datePublished,
    "dateModified": guide.dateModified,
    "author": {
      "@type": "Organization",
      "name": guide.author,
      "url": `${SITE_DOMAIN}/about`
    },
    "publisher": {
      "@type": "Organization",
      "name": "Aurelia & Crown",
      "url": SITE_DOMAIN,
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_DOMAIN}/favicon.ico`
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${SITE_DOMAIN}/guides/${guide.slug}`
    }
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen text-[#16181A] pt-28 pb-32">
      {/* JSON-LD Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Main Container */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb & Back */}
        <div className="mb-8 flex items-center justify-between">
          <button
            onClick={() => navigateTo('/guides')}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-neutral-600 hover:text-[#8C6D37] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Horology Journal</span>
          </button>

          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8C6D37]">
            <span>{guide.category}</span>
          </div>
        </div>

        {/* Article Header */}
        <div className="space-y-6 mb-12">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif text-[#16181A] font-light leading-tight tracking-[-0.015em]">
            {guide.h1}
          </h1>

          <p className="text-base sm:text-lg text-neutral-600 font-light leading-relaxed">
            {guide.subheadline}
          </p>

          {/* Byline & Metadata */}
          <div className="pt-6 border-t border-[#EBE7DE] flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-500 font-light">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#16181A] text-[#FAF8F5] flex items-center justify-center font-serif text-sm">
                A&C
              </div>
              <div>
                <span className="font-medium text-[#16181A] block">{guide.author}</span>
                <span>London & Geneva Horology Workshops</span>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#8C6D37]" />
                <time dateTime={guide.datePublished}>{guide.datePublished}</time>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#8C6D37]" />
                <span>{guide.readTime}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="aspect-[16/9] overflow-hidden bg-[#16181A] border border-[#EBE7DE] mb-12 shadow-md">
          <img
            src={guide.image}
            alt={guide.title}
            className="w-full h-full object-cover object-center opacity-95"
          />
        </div>

        {/* Article Body Content */}
        <div className="prose prose-neutral max-w-none space-y-10 text-neutral-800 font-light leading-relaxed text-base sm:text-lg">
          {guide.sections.map((sec, idx) => (
            <div key={idx} className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-serif text-[#16181A] font-normal pt-4 border-t border-[#EBE7DE]/60">
                {sec.h2}
              </h2>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>

        {/* Inline Featured Inventory Grid (Conversion Hook) */}
        {featuredProducts.length > 0 && (
          <div className="mt-20 pt-16 border-t border-[#EBE7DE] space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#8C6D37] font-semibold block mb-2">
                  VERIFIED IN-STOCK SELECTION
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif text-[#16181A]">
                  Available Pieces Referenced in This Guide
                </h3>
              </div>
              <button
                onClick={() => navigateTo(`/collections/${guide.relatedCollectionSlug}`)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#16181A] hover:text-[#8C6D37] transition-colors"
              >
                <span>Browse {guide.relatedCollectionName}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelectProduct={(p) => {
                    onSelectProduct(p);
                    navigateTo(getProductUrl(p));
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Collection Cross-Link Box */}
        <div className="mt-20 bg-[#16181A] text-[#FAF8F5] p-8 sm:p-12 border border-[#2A2D32] flex flex-col sm:flex-row items-center justify-between gap-8">
          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#8C6D37] font-semibold block">
              AURELIA & CROWN GUARANTEE
            </span>
            <h3 className="text-2xl font-serif font-light">
              Explore Our {guide.relatedCollectionName}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 font-light max-w-xl">
              Backed by our 8-point physical workshop verification in London & Geneva with insured European delivery.
            </p>
          </div>
          <button
            onClick={() => navigateTo(`/collections/${guide.relatedCollectionSlug}`)}
            className="px-8 py-4 bg-[#8C6D37] hover:bg-[#A38248] text-[#FAF8F5] text-xs uppercase tracking-[0.25em] font-medium transition-colors whitespace-nowrap shadow-md"
          >
            View Collection
          </button>
        </div>

      </article>
    </div>
  );
};

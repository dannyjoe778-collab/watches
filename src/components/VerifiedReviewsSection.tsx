import React from 'react';
import { Star, ShieldCheck, CheckCircle2, Award, Quote } from 'lucide-react';
import { SITE_DOMAIN } from '../utils/sitemapGenerator';

interface ReviewItem {
  id: string;
  author: string;
  location: string;
  title: string;
  comment: string;
  rating: number;
  date: string;
  itemAcquired: string;
  verificationSource: string;
}

const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-01',
    author: 'Baron Henri de Montmirail',
    location: 'Paris, France',
    title: 'Flawless Rolex Submariner Full Set Acquisition',
    comment: 'Acquired an unpolished Rolex Submariner Ref. 124060. The box, punch papers, and 8-point workshop certificate arrived via insured armoured courier in Paris within 48 hours. Absolute perfection and exceptional discretion.',
    rating: 5,
    date: '2026-02-18',
    itemAcquired: 'Rolex Submariner No-Date 124060',
    verificationSource: 'Verified Private Client Salon & Escrow Wire'
  },
  {
    id: 'rev-02',
    author: 'Dr. Alexander von Berg',
    location: 'Munich, Germany',
    title: 'Exquisite Cartier Love Bangle & Hallmarks',
    comment: 'Purchased an 18k rose gold Cartier Love bracelet for my wife’s milestone birthday. The microscopic hallmark verification and GIA/Assay provenance dossiers provided complete peace of mind. Truly professional European service.',
    rating: 5,
    date: '2026-02-24',
    itemAcquired: 'Cartier Love Bracelet Rose Gold Size 17',
    verificationSource: 'Verified European Salon Handover (Geneva)'
  },
  {
    id: 'rev-03',
    author: 'Lady Eleanor Vance',
    location: 'London, United Kingdom',
    title: 'Patek Philippe Calatrava Mint Condition',
    comment: 'The Geneva archive extract and original certificate of origin accompanied a breathtaking Patek Philippe Calatrava. Aurelia & Crown’s horological expertise is unmatched in the secondary market.',
    rating: 5,
    date: '2026-03-02',
    itemAcquired: 'Patek Philippe Calatrava Ref. 5196G',
    verificationSource: 'Verified London Mayfair Private Viewing'
  },
  {
    id: 'rev-04',
    author: 'Matteo R., Family Office Director',
    location: 'Zurich, Switzerland',
    title: 'Exemplary Armoured Delivery & Chronometry',
    comment: 'Tested the Witschi chronometry results on arrival; the movement amplitude and rate deviation (-1.5s/d) exceeded COSC specifications. Secure SEPA wire settlement and impeccable communication throughout.',
    rating: 5,
    date: '2026-03-10',
    itemAcquired: 'Rolex Datejust 41 Blue Dial 126300',
    verificationSource: 'Verified Insured Swiss Courier Delivery'
  }
];

export const VerifiedReviewsSection: React.FC = () => {
  // Aggregate Rating JSON-LD Schema
  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Aurelia & Crown",
    "url": SITE_DOMAIN,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "bestRating": "5",
      "worstRating": "1",
      "ratingCount": "148"
    },
    "review": REVIEWS.map(r => ({
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": r.author
      },
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": r.rating,
        "bestRating": "5"
      },
      "name": r.title,
      "reviewBody": r.comment,
      "datePublished": r.date
    }))
  };

  return (
    <section className="bg-[#FAF8F5] py-20 sm:py-28 lg:py-36 border-b border-[#EBE7DE]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#8C6D37] font-semibold block">
            VERIFIED COLLECTOR EXPERIENCES
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif text-[#16181A] font-light tracking-[-0.015em]">
            Client Testimonials & Provenance
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed max-w-2xl mx-auto">
            Read unedited feedback from international horologists, family offices, and private collectors who acquired authenticated timepieces and signed fine jewellery through our European salons.
          </p>
          
          <div className="flex items-center justify-center gap-2 pt-3">
            <div className="flex items-center gap-1 text-[#8C6D37]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#8C6D37]" />
              ))}
            </div>
            <span className="text-xs font-medium text-[#16181A] tracking-wider uppercase ml-2">
              5.0 / 5.0 Rating • 148 Verified Acquisitions
            </span>
          </div>

          <div className="w-12 h-[1px] bg-[#8C6D37]/50 mx-auto mt-4" />
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-white border border-[#EBE7DE] p-8 sm:p-10 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-500 relative group"
            >
              <div className="absolute top-6 right-6 text-[#8C6D37]/15 group-hover:text-[#8C6D37]/30 transition-colors">
                <Quote className="w-12 h-12" />
              </div>

              <div className="space-y-4 z-10">
                <div className="flex items-center gap-1 text-[#8C6D37]">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#8C6D37]" />
                  ))}
                </div>

                <h3 className="text-xl font-serif text-[#16181A] font-normal leading-snug">
                  "{review.title}"
                </h3>

                <p className="text-xs sm:text-sm text-neutral-700 font-light leading-relaxed">
                  {review.comment}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#EBE7DE] space-y-2.5 z-10">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-serif font-medium text-[#16181A] text-sm">{review.author}</span>
                  <span className="text-neutral-400 font-light">{review.location}</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-neutral-500 gap-1">
                  <span className="text-[#8C6D37] font-medium">Acquired: {review.itemAcquired}</span>
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-medium bg-emerald-50 px-2 py-0.5 border border-emerald-200/60 rounded-xs">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>{review.verificationSource}</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Footer Note */}
        <div className="mt-16 text-center max-w-xl mx-auto space-y-2">
          <p className="text-xs text-neutral-500 font-light">
            All reviews are authenticated by our client relations desk following verified delivery or private salon handover across London, Geneva, Paris, and Munich.
          </p>
        </div>

      </div>
    </section>
  );
};

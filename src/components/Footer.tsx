import React, { useState } from 'react';
import { ActiveTab } from '../types';
import { Shield, ArrowRight, CheckCircle2, Instagram, Facebook, Lock, Phone } from 'lucide-react';
import siteIcon from '../assets/images/site_icon.jpg';
import { PaymentMethodBadges } from './PaymentMethodBadges';
import { submitForm } from '../services/formService';
import { MAISON_CONTACT } from '../data/contactInfo';
import { WhatsAppIcon } from './WhatsAppWidget';
import { Link } from './Link';

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
  onSelectCollection?: (collectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onSelectCollection }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      const submittedEmail = email.trim();
      setSubscribed(true);
      setEmail('');
      submitForm('newsletter', { email: submittedEmail, source: 'Footer Quick Dispatch' });
    }
  };

  return (
    <footer className="bg-[#111315] text-[#FAF8F5] pt-8 sm:pt-10 pb-6 sm:pb-8 border-t border-[#2A2D32]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Compact Top Bar: Brand & Quick Dispatch */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#2A2D32]">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-[#C5A880]/60 bg-[#16181A] flex-shrink-0 shadow-md">
              <img src={siteIcon} alt="Aurelia & Crown Crest" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-serif tracking-[0.18em] uppercase text-[#FAF8F5] block leading-none">
                AURELIA & CROWN
              </span>
              <p className="text-[#8C6D37] text-[10px] tracking-[0.24em] uppercase font-medium mt-1">
                Exceptional Time. Timeless Luxury.
              </p>
            </div>
          </div>

          {/* Sleek inline dispatch signup */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            {subscribed ? (
              <div className="flex items-center gap-2 text-xs text-[#C5A880] bg-[#C5A880]/10 px-3 py-2 border border-[#C5A880]/30">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Subscribed to Private Dispatch</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center w-full sm:w-auto">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Join Private Dispatch (email)"
                  className="bg-[#16181A] border border-[#2A2D32] px-3.5 py-2 text-xs text-[#FAF8F5] placeholder-neutral-500 focus:outline-none focus:border-[#C5A880] transition-colors w-full sm:w-64"
                />
                <button
                  type="submit"
                  className="bg-[#C5A880] text-[#111315] hover:bg-[#FAF8F5] px-4 py-2 text-[11px] uppercase tracking-wider font-semibold transition-colors flex items-center justify-center gap-1.5 flex-shrink-0"
                >
                  <span>Join</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </form>
            )}

            <div className="flex items-center gap-2 text-neutral-400 pl-1">
              <a href="#instagram" onClick={(e) => e.preventDefault()} aria-label="Instagram" className="hover:text-[#C5A880] transition-colors p-1.5 border border-[#2A2D32] hover:border-[#C5A880]">
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a href="#facebook" onClick={(e) => e.preventDefault()} aria-label="Facebook" className="hover:text-[#C5A880] transition-colors p-1.5 border border-[#2A2D32] hover:border-[#C5A880]">
                <Facebook className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Compact 4 Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 py-6 border-b border-[#2A2D32] text-xs">
          {/* Column 1: Navigation */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#8C6D37] font-semibold mb-2.5">
              Navigation
            </h3>
            <ul className="space-y-1.5 text-neutral-400 text-[11px]">
              <li><Link href="/" onClick={() => setActiveTab('home')} className="hover:text-[#FAF8F5] transition-colors">Home</Link></li>
              <li><Link href="/shop" onClick={() => setActiveTab('shop')} className="hover:text-[#FAF8F5] transition-colors text-neutral-300 font-medium">Shop All Inventory</Link></li>
              <li><Link href="/guides" onClick={() => setActiveTab('guides')} className="hover:text-[#FAF8F5] transition-colors text-[#C5A880] font-medium">Horology Journal & Guides</Link></li>
              <li><Link href="/watches" onClick={() => setActiveTab('watches')} className="hover:text-[#FAF8F5] transition-colors">Watches Catalogue</Link></li>
              <li><Link href="/jewellery" onClick={() => setActiveTab('jewellery')} className="hover:text-[#FAF8F5] transition-colors">Fine Jewellery</Link></li>
              <li><Link href="/new-arrivals" onClick={() => setActiveTab('new-arrivals')} className="hover:text-[#FAF8F5] transition-colors">New Arrivals</Link></li>
              <li><Link href="/collections" onClick={() => setActiveTab('collections')} className="hover:text-[#FAF8F5] transition-colors">Curated Collections</Link></li>
              <li><Link href="/order-tracking" onClick={() => setActiveTab('order-tracking')} className="hover:text-[#FAF8F5] transition-colors">Track Order & Consignment</Link></li>
            </ul>
          </div>

          {/* Column 2: Maisons */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#8C6D37] font-semibold mb-2.5">
              Maisons
            </h3>
            <ul className="space-y-1.5 text-neutral-400 text-[11px]">
              <li><Link href="/collections/rolex" onClick={() => { if (onSelectCollection) onSelectCollection('rolex'); setActiveTab('collections'); }} className="hover:text-[#FAF8F5] transition-colors">Rolex</Link></li>
              <li><Link href="/collections/patek-philippe" onClick={() => { if (onSelectCollection) onSelectCollection('patek-philippe'); setActiveTab('collections'); }} className="hover:text-[#FAF8F5] transition-colors">Patek Philippe</Link></li>
              <li><Link href="/collections/audemars-piguet" onClick={() => { if (onSelectCollection) onSelectCollection('audemars-piguet'); setActiveTab('collections'); }} className="hover:text-[#FAF8F5] transition-colors">Audemars Piguet</Link></li>
              <li><Link href="/collections/cartier" onClick={() => { if (onSelectCollection) onSelectCollection('cartier'); setActiveTab('collections'); }} className="hover:text-[#FAF8F5] transition-colors">Cartier</Link></li>
              <li><Link href="/collections/van-cleef-arpels" onClick={() => { if (onSelectCollection) onSelectCollection('van-cleef-arpels'); setActiveTab('collections'); }} className="hover:text-[#FAF8F5] transition-colors">Van Cleef & Arpels</Link></li>
              <li><Link href="/collections/bulgari" onClick={() => { if (onSelectCollection) onSelectCollection('bulgari'); setActiveTab('collections'); }} className="hover:text-[#FAF8F5] transition-colors">Bulgari</Link></li>
            </ul>
          </div>

          {/* Column 3: Protection & Service */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#8C6D37] font-semibold mb-2.5">
              Client Protection
            </h3>
            <ul className="space-y-1.5 text-neutral-400 text-[11px]">
              <li><Link href="/authentication" onClick={() => setActiveTab('authentication')} className="hover:text-[#FAF8F5] transition-colors">8-Point Verification Guarantee</Link></li>
              <li><Link href="/shipping" onClick={() => setActiveTab('shipping')} className="hover:text-[#FAF8F5] transition-colors">Insured Armoured Shipping</Link></li>
              <li><Link href="/order-tracking" onClick={() => setActiveTab('order-tracking')} className="hover:text-[#FAF8F5] transition-colors font-medium text-neutral-200">Track Order Status & Authentication</Link></li>
              <li><Link href="/private-clients" onClick={() => setActiveTab('private-clients')} className="hover:text-[#FAF8F5] transition-colors">Private Client Services</Link></li>
              <li><Link href="/terms" onClick={() => setActiveTab('terms')} className="hover:text-[#FAF8F5] transition-colors">Terms of Sale</Link></li>
              <li><Link href="/privacy" onClick={() => setActiveTab('privacy')} className="hover:text-[#FAF8F5] transition-colors">Privacy Policy (GDPR)</Link></li>
            </ul>
          </div>

          {/* Column 4: European Maison & Salons */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#8C6D37] font-semibold mb-2.5">
              Maison & Salons
            </h3>
            <div className="space-y-1.5 text-neutral-400 text-[11px] leading-relaxed">
              <p><strong className="text-neutral-200">Headquarters:</strong> Marktstraat 53, 5401 GG Uden, Netherlands</p>
              <p><strong className="text-neutral-200">Salons:</strong> Paris • Geneva • London • Munich</p>
              <p className="pt-1">
                <a 
                  href={MAISON_CONTACT.phoneTelLink} 
                  className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-[#C5A880] transition-colors"
                >
                  <Phone className="w-3 h-3 text-[#C5A880]" />
                  <span>Tel: {MAISON_CONTACT.phoneDisplay}</span>
                </a>
              </p>
              <p>
                <a 
                  href={MAISON_CONTACT.whatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-1.5 text-[#25D366] hover:text-emerald-400 transition-colors"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>WhatsApp Concierge</span>
                </a>
              </p>
              <p className="text-[#C5A880] text-[10px] font-medium pt-0.5">
                <a href={MAISON_CONTACT.emailMailto} className="hover:underline">{MAISON_CONTACT.email}</a>
              </p>
            </div>
          </div>
        </div>

        {/* Payment Methods Row */}
        <div className="py-4 border-b border-[#2A2D32] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-neutral-400">
            <Lock className="w-3.5 h-3.5 text-[#C5A880]" />
            <span className="text-[11px] uppercase tracking-wider text-neutral-300 font-medium">
              Accepted Settlement Methods:
            </span>
          </div>
          <PaymentMethodBadges variant="dark" size="sm" />
        </div>

        {/* Streamlined Legal Disclaimer & Bottom Copyright Row */}
        <div className="pt-4 text-[10px] sm:text-[11px] text-neutral-500 leading-normal space-y-2">
          <p>
            <strong className="text-neutral-400">Independent Specialist:</strong> AURELIA & CROWN (aureliaandcrown.com) is an independent European specialist dealer in authenticated pre-owned luxury timepieces and fine jewellery. We are not an authorized agent, distributor, or affiliate of Rolex SA, Patek Philippe, Audemars Piguet, Cartier, Van Cleef & Arpels, or other respective trademark holders. All brand names are descriptive.
          </p>

          <div className="flex flex-col sm:flex-row justify-between items-center pt-2 text-neutral-400 gap-2">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
              <span>© {new Date().getFullYear()} AURELIA & CROWN. All Rights Reserved.</span>
              <span className="hidden sm:inline text-neutral-700">|</span>
              <button onClick={() => setActiveTab('home')} className="hover:text-[#C5A880] transition-colors">Home</button>
              <span className="text-neutral-700">•</span>
              <button onClick={() => setActiveTab('terms')} className="hover:text-[#C5A880] transition-colors">Terms</button>
              <span className="text-neutral-700">•</span>
              <button onClick={() => setActiveTab('privacy')} className="hover:text-[#C5A880] transition-colors">Privacy</button>
              <span className="text-neutral-700">•</span>
              <button onClick={() => setActiveTab('contact')} className="hover:text-[#C5A880] transition-colors">Contact</button>
              <span className="text-neutral-700">•</span>
              <button onClick={() => setActiveTab('order-tracking')} className="hover:text-[#C5A880] transition-colors">Order Tracking</button>
              <span className="text-neutral-700">•</span>
              <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="hover:text-[#C5A880] transition-colors">Sitemap</a>
            </div>
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-neutral-500 font-mono">
              <span>EUR</span>
              <span>•</span>
              <span>CHF</span>
              <span>•</span>
              <span>GBP</span>
              <span>•</span>
              <span>USD</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};


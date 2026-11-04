import React, { useState, useEffect } from 'react';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  Menu, 
  X, 
  ChevronDown, 
  ShieldCheck, 
  SlidersHorizontal,
  Clock,
  Sparkles,
  Phone,
  Calculator
} from 'lucide-react';
import { ActiveTab, CurrencyCode } from '../types';
import { ALL_CURRENCIES, CURRENCY_METADATA, useExchangeRates } from '../utils/currency';
import siteIcon from '../assets/images/site_icon.jpg';
import { MAISON_CONTACT } from '../data/contactInfo';
import { WhatsAppIcon } from './WhatsAppWidget';
import { Link } from './Link';
import { getTabUrl } from '../utils/router';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab, opt?: { collectionId?: string; brand?: string; category?: string }) => void;
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenSearch: () => void;
  onOpenAdmin: () => void;
  onSelectCollection?: (collectionId: string) => void;
  onOpenCurrencyConverter?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  currency,
  setCurrency,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
  onOpenAdmin,
  onSelectCollection,
  onOpenCurrencyConverter
}) => {
  const { rates } = useExchangeRates();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);
  const [collectionsDropdownOpen, setCollectionsDropdownOpen] = useState(false);

  const [legalDropdownOpen, setLegalDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { id: ActiveTab; label: string }[] = [
    { id: 'home', label: 'HOME' },
    { id: 'shop', label: 'SHOP' },
    { id: 'watches', label: 'WATCHES' },
    { id: 'jewellery', label: 'JEWELLERY' },
    { id: 'new-arrivals', label: 'NEW ARRIVALS' },
    { id: 'collections', label: 'COLLECTIONS' },
    { id: 'private-clients', label: 'PRIVATE CLIENTS' },
    { id: 'authentication', label: 'AUTHENTICATION' },
    { id: 'about', label: 'ABOUT' },
    { id: 'contact', label: 'CONTACT US' },
  ];

  const legalLinks: { id: ActiveTab; label: string; desc: string }[] = [
    { id: 'terms', label: 'Terms & Conditions', desc: 'Provenance, Escrow & Purchase Policies' },
    { id: 'privacy', label: 'Privacy Policy', desc: 'GDPR Compliance & Collector Discretion' },
    { id: 'shipping', label: 'Shipping & Delivery', desc: 'Insured Armoured Courier Handover' },
  ];

  const brandCollections = [
    { id: 'rolex', name: 'Rolex Collection' },
    { id: 'patek-philippe', name: 'Patek Philippe' },
    { id: 'audemars-piguet', name: 'Audemars Piguet' },
    { id: 'cartier', name: 'Cartier' },
    { id: 'van-cleef-arpels', name: 'Van Cleef & Arpels' },
    { id: 'bulgari', name: 'Bulgari' },
    { id: 'tiffany-co', name: 'Tiffany & Co.' },
    { id: 'rare-exceptional', name: 'Rare & Exceptional' },
  ];

  return (
    <>
      {/* Top Banner: European Authenticity & Private Services */}
      <div className="bg-[#111315] text-[#FAF8F5] text-xs py-2 px-4 border-b border-[#2A2D32]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-center sm:text-left">
          <div className="flex items-center justify-center gap-3 text-[#A8895E] font-medium tracking-wide">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A880]" />
              ESTABLISHED EUROPEAN LUXURY SPECIALIST
            </span>
            <span className="hidden md:inline text-neutral-600">•</span>
            <span className="hidden md:inline text-[#E5D3B3]/80">
              FULLY INSURED COURIER DISPATCH ACROSS EUROPE
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-xs">
            <a 
              href={MAISON_CONTACT.whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#25D366] hover:text-[#FAF8F5] transition-colors uppercase tracking-wider font-medium inline-flex items-center gap-1.5 text-[11px]"
              title="Official WhatsApp Concierge Desk"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>WhatsApp: {MAISON_CONTACT.phoneDisplay}</span>
            </a>
            <span className="hidden sm:inline text-neutral-700">|</span>
            <Link 
              href="/private-clients"
              className="text-[#FAF8F5]/80 hover:text-[#C5A880] transition-colors uppercase tracking-wider font-light"
            >
              Private Client Services
            </Link>
            <span className="text-neutral-700">|</span>
            <Link 
              href="/terms"
              className="hidden lg:inline text-[#FAF8F5]/80 hover:text-[#C5A880] transition-colors uppercase tracking-wider font-light"
            >
              Terms & Conditions
            </Link>
            <span className="hidden lg:inline text-neutral-700">|</span>
            <Link 
              href="/privacy"
              className="hidden lg:inline text-[#FAF8F5]/80 hover:text-[#C5A880] transition-colors uppercase tracking-wider font-light"
            >
              Privacy Policy
            </Link>
            <span className="text-neutral-700">|</span>
            <Link 
              href="/order-tracking"
              className="text-[#FAF8F5]/80 hover:text-[#C5A880] transition-colors uppercase tracking-wider font-light flex items-center gap-1"
            >
              <Clock className="w-3 h-3" /> Track Order
            </Link>
            <span className="text-neutral-700">|</span>
            <Link 
              href="/admin"
              className="text-[#C5A880]/90 hover:text-[#FAF8F5] transition-colors uppercase tracking-wider font-medium flex items-center gap-1 text-[11px]"
              title="Store Owner Admin Panel"
            >
              <SlidersHorizontal className="w-3 h-3" /> Admin
            </Link>
            <span className="text-neutral-700">|</span>
            <button 
              onClick={onOpenCurrencyConverter}
              className="text-[#FAF8F5]/90 hover:text-[#C5A880] transition-colors uppercase tracking-wider font-medium flex items-center gap-1 text-[11px]"
              title="Real-Time Currency Converter Helper (ExchangeRate-API)"
            >
              <Calculator className="w-3 h-3 text-[#C5A880]" />
              <span className="hidden sm:inline">Currency Helper</span>
              <span className="text-[9px] bg-emerald-950/80 text-emerald-400 border border-emerald-500/40 px-1 py-0.2 font-mono">LIVE</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header 
        id="main-header"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#FAF8F5]/95 backdrop-blur-md shadow-sm border-b border-[#EBE7DE]' 
            : 'bg-[#FAF8F5] border-b border-[#EBE7DE]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          {/* Main Brand & Action Row */}
          <div className="flex items-center justify-between h-16 sm:h-20 lg:h-24">
            {/* Left: Mobile Menu Toggle & Quick Links */}
            <div className="flex items-center gap-1.5 sm:gap-3 flex-1 lg:flex-none lg:w-1/4 justify-start">
              <button
                id="mobile-menu-button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-1.5 sm:p-2 text-[#16181A] hover:text-[#C5A880] transition-colors rounded hover:bg-[#EBE7DE]/40"
                aria-label="Open Navigation Menu"
              >
                <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

              <button
                id="search-trigger-button"
                onClick={onOpenSearch}
                className="flex items-center gap-1.5 sm:gap-2 text-xs uppercase tracking-widest text-[#16181A]/80 hover:text-[#16181A] transition-colors p-1.5 sm:py-1.5 sm:px-2 rounded hover:bg-[#EBE7DE]/50"
                aria-label="Search Catalogue"
              >
                <Search className="w-4 h-4 text-[#C5A880]" />
                <span className="hidden sm:inline font-medium">Search</span>
              </button>
            </div>

            {/* Center: Brand Logo Emblem & Typography */}
            <Link 
              href="/"
              id="brand-header-logo"
              className="flex items-center justify-center gap-2 sm:gap-3.5 cursor-pointer group py-1 select-none flex-shrink-0"
              onClick={() => setActiveTab('home')}
            >
              <div className="relative w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 lg:w-12 lg:h-12 rounded-full overflow-hidden border border-[#C5A880]/70 shadow-xs group-hover:border-[#8C6D37] transition-all bg-[#111315] flex-shrink-0">
                <img 
                  src={siteIcon} 
                  alt="Aurelia & Crown Crest" 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col items-start justify-center text-left min-w-0">
                <span className="text-sm min-[390px]:text-base sm:text-2xl md:text-3xl lg:text-4xl font-serif tracking-[0.14em] sm:tracking-[0.18em] uppercase text-[#16181A] font-light group-hover:text-[#8C6D37] transition-colors leading-none whitespace-nowrap">
                  AURELIA & CROWN
                </span>
                <span className="hidden sm:inline-block text-[9px] md:text-[10px] tracking-[0.24em] sm:tracking-[0.28em] uppercase text-[#8C6D37] font-medium mt-1 whitespace-nowrap">
                  Exceptional Time. Timeless Luxury.
                </span>
                <span className="inline-block sm:hidden text-[7.5px] min-[390px]:text-[8px] tracking-[0.2em] uppercase text-[#8C6D37] font-medium mt-0.5 whitespace-nowrap">
                  HAUTE HORLOGERIE
                </span>
              </div>
            </Link>

            {/* Right: Currency Selector, Wishlist, Shopping Bag */}
            <div className="flex items-center justify-end gap-1.5 sm:gap-4 flex-1 lg:flex-none lg:w-1/4">
              {/* Currency Selector */}
              <div className="relative">
                <button
                  id="currency-selector-button"
                  onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
                  className="flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold tracking-wider text-[#16181A] hover:text-[#8C6D37] py-1 px-1.5 sm:py-1.5 sm:px-2.5 rounded border border-[#EBE7DE] hover:border-[#C5A880] transition-colors bg-[#FAF8F5]"
                  aria-label="Select Currency"
                >
                  <span className="text-sm leading-none" role="img" aria-label={currency}>
                    {CURRENCY_METADATA[currency]?.flag}
                  </span>
                  <span>{currency}</span>
                  <ChevronDown className="w-3 h-3 text-[#8C6D37]" />
                </button>

                {currencyDropdownOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setCurrencyDropdownOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-56 bg-[#FAF8F5] border border-[#EBE7DE] shadow-xl rounded-none py-1.5 z-20">
                      <div className="px-3.5 py-1.5 border-b border-[#EBE7DE] flex items-center justify-between text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">
                        <span>Catalogue Currency</span>
                        <span className="text-emerald-700 font-mono text-[9px] flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Live Rates
                        </span>
                      </div>

                      <div className="max-h-64 overflow-y-auto py-1">
                        {ALL_CURRENCIES.map((code) => {
                          const meta = CURRENCY_METADATA[code];
                          const rate = rates[code] ?? 1.0;
                          const rateStr = code === 'EUR' ? 'Base' : code === 'JPY' ? `¥${rate.toFixed(1)}` : rate.toFixed(3);
                          const isCurrent = currency === code;

                          return (
                            <button
                              key={code}
                              onClick={() => {
                                setCurrency(code);
                                setCurrencyDropdownOpen(false);
                              }}
                              className={`w-full text-left px-3.5 py-1.5 text-xs flex items-center justify-between tracking-wide transition-colors ${
                                isCurrent 
                                  ? 'bg-[#EBE7DE] text-[#16181A] font-semibold' 
                                  : 'text-neutral-700 hover:bg-[#FAF8F5]/60 hover:text-[#16181A]'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <span className="text-sm leading-none" role="img" aria-label={meta.name}>
                                  {meta.flag}
                                </span>
                                <span className="font-semibold text-neutral-900">{meta.code}</span>
                                <span className="text-[10px] text-neutral-400 font-mono">({meta.symbol})</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-[10px] text-neutral-500 font-mono">{rateStr}</span>
                                {isCurrent && <span className="text-[#8C6D37] text-[10px]">●</span>}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      <div className="pt-1.5 border-t border-[#EBE7DE] px-2 pb-1">
                        <button
                          type="button"
                          onClick={() => {
                            setCurrencyDropdownOpen(false);
                            onOpenCurrencyConverter?.();
                          }}
                          className="w-full py-1.5 px-2 bg-[#16181A] hover:bg-[#8C6D37] text-white text-[10px] uppercase tracking-wider font-semibold flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <Calculator className="w-3 h-3" />
                          <span>Currency Converter Helper</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Wishlist Icon */}
              <button
                id="wishlist-trigger-button"
                onClick={onOpenWishlist}
                className="relative p-1.5 sm:p-2 text-[#16181A] hover:text-[#8C6D37] transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.5]" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 bg-[#8C6D37] text-white text-[9px] sm:text-[10px] w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full flex items-center justify-center font-bold">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Shopping Bag Icon */}
              <button
                id="shopping-bag-button"
                onClick={onOpenCart}
                className="relative p-1.5 sm:p-2 text-[#16181A] hover:text-[#8C6D37] transition-colors flex items-center"
                aria-label="Shopping Bag"
              >
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.5]" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 bg-[#16181A] text-[#FAF8F5] text-[9px] sm:text-[10px] w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center justify-center gap-7 py-3.5 border-t border-[#EBE7DE]/80 text-xs font-medium tracking-[0.14em] uppercase">
            {navLinks.map((link) => {
              if (link.id === 'collections') {
                return (
                  <div 
                    key={link.id} 
                    className="relative group"
                    onMouseEnter={() => setCollectionsDropdownOpen(true)}
                    onMouseLeave={() => setCollectionsDropdownOpen(false)}
                  >
                    <Link
                      href="/collections"
                      onClick={() => setActiveTab('collections')}
                      className={`flex items-center gap-1 py-1 transition-colors ${
                        activeTab === 'collections'
                          ? 'text-[#8C6D37] font-semibold border-b border-[#8C6D37]'
                          : 'text-[#16181A]/85 hover:text-[#8C6D37]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown className="w-3 h-3 transition-transform group-hover:rotate-180" />
                    </Link>

                    {collectionsDropdownOpen && (
                      <div className="absolute top-full -left-6 w-60 bg-[#FAF8F5] border border-[#EBE7DE] shadow-xl py-3 z-30 animate-in fade-in slide-in-from-top-1 duration-150">
                        <div className="px-4 py-1 text-[10px] tracking-widest text-[#8C6D37] font-semibold border-b border-[#EBE7DE] mb-2 uppercase">
                          Featured Maisons
                        </div>
                        {brandCollections.map((col) => (
                          <Link
                            key={col.id}
                            href={`/collections/${col.id}`}
                            onClick={() => {
                              if (onSelectCollection) onSelectCollection(col.id);
                              setActiveTab('collections', { collectionId: col.id });
                              setCollectionsDropdownOpen(false);
                            }}
                            className="w-full text-left px-4 py-2 text-xs text-neutral-700 hover:text-[#16181A] hover:bg-[#EBE7DE]/60 transition-colors flex items-center justify-between"
                          >
                            <span>{col.name}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.id}
                  id={`nav-${link.id}`}
                  href={getTabUrl(link.id)}
                  onClick={() => setActiveTab(link.id)}
                  className={`py-1 transition-colors relative whitespace-nowrap ${
                    activeTab === link.id
                      ? 'text-[#8C6D37] font-semibold border-b border-[#8C6D37]'
                      : 'text-[#16181A]/85 hover:text-[#8C6D37]'
                  }`}
                >
                  {link.label}
                  {link.id === 'shop' && (
                    <span className="ml-1 text-[9px] bg-[#16181A] text-[#FAF8F5] px-1.5 py-0.5 rounded-sm font-bold tracking-normal shadow-xs">
                      130+
                    </span>
                  )}
                  {link.id === 'new-arrivals' && (
                    <span className="ml-1 text-[9px] bg-[#C5A880]/20 text-[#8C6D37] px-1.5 py-0.5 rounded-sm font-semibold tracking-normal">
                      NEW
                    </span>
                  )}
                </Link>
              );
            })}

            {/* Desktop Legal & Policies Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setLegalDropdownOpen(true)}
              onMouseLeave={() => setLegalDropdownOpen(false)}
            >
              <button
                className={`flex items-center gap-1 py-1 transition-colors whitespace-nowrap ${
                  activeTab === 'terms' || activeTab === 'privacy'
                    ? 'text-[#8C6D37] font-semibold border-b border-[#8C6D37]'
                    : 'text-[#16181A]/85 hover:text-[#8C6D37]'
                }`}
              >
                <span>LEGAL & POLICIES</span>
                <ChevronDown className="w-3 h-3 transition-transform group-hover:rotate-180" />
              </button>

              {legalDropdownOpen && (
                <div className="absolute top-full right-0 w-64 bg-[#FAF8F5] border border-[#EBE7DE] shadow-xl py-3 z-30 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="px-4 py-1 text-[10px] tracking-widest text-[#8C6D37] font-semibold border-b border-[#EBE7DE] mb-2 uppercase">
                    Client Protections
                  </div>
                  {legalLinks.map((item) => (
                    <Link
                      key={item.id}
                      href={getTabUrl(item.id)}
                      onClick={() => {
                        setActiveTab(item.id);
                        setLegalDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-neutral-700 hover:text-[#16181A] hover:bg-[#EBE7DE]/60 transition-colors flex flex-col"
                    >
                      <span className="font-medium text-[#16181A]">{item.label}</span>
                      <span className="text-[10px] text-neutral-500 font-light">{item.desc}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-[#FAF8F5] shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#EBE7DE]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-[#C5A880]/70 bg-[#111315] flex-shrink-0 shadow-xs">
                    <img src={siteIcon} alt="Aurelia & Crown Crest" className="w-full h-full object-cover object-center" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <div className="text-base font-serif tracking-[0.14em] text-[#16181A] uppercase leading-tight whitespace-nowrap">
                      AURELIA & CROWN
                    </div>
                    <div className="text-[9px] tracking-[0.2em] text-[#8C6D37] uppercase font-medium mt-0.5">
                      Exceptional Time. Timeless Luxury.
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-neutral-500 hover:text-[#16181A]"
                  aria-label="Close Navigation"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="py-6 space-y-4">
                <div className="text-[10px] tracking-widest text-[#8C6D37] uppercase font-semibold">
                  Main Navigation
                </div>
                {navLinks.map((link) => (
                  <Link
                    key={link.id}
                    href={getTabUrl(link.id)}
                    onClick={() => {
                      setActiveTab(link.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`block w-full text-left py-2 text-sm tracking-widest uppercase transition-colors ${
                      activeTab === link.id 
                        ? 'text-[#8C6D37] font-semibold pl-2 border-l-2 border-[#8C6D37]' 
                        : 'text-neutral-800 hover:text-[#8C6D37]'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                
                <div className="pt-4 border-t border-[#EBE7DE] space-y-3">
                  <div className="text-[10px] tracking-widest text-[#8C6D37] uppercase font-semibold">
                    Legal & Policies
                  </div>
                  <Link
                    href="/terms"
                    onClick={() => {
                      setActiveTab('terms');
                      setMobileMenuOpen(false);
                    }}
                    className={`block w-full text-left py-1 text-xs tracking-wider uppercase transition-colors ${
                      activeTab === 'terms' ? 'text-[#8C6D37] font-semibold' : 'text-neutral-600 hover:text-[#8C6D37]'
                    }`}
                  >
                    Terms & Conditions
                  </Link>
                  <Link
                    href="/privacy"
                    onClick={() => {
                      setActiveTab('privacy');
                      setMobileMenuOpen(false);
                    }}
                    className={`block w-full text-left py-1 text-xs tracking-wider uppercase transition-colors ${
                      activeTab === 'privacy' ? 'text-[#8C6D37] font-semibold' : 'text-neutral-600 hover:text-[#8C6D37]'
                    }`}
                  >
                    Privacy Policy (GDPR)
                  </Link>
                  <Link
                    href="/shipping"
                    onClick={() => {
                      setActiveTab('shipping');
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left py-1 text-xs tracking-wider uppercase text-neutral-600 hover:text-[#8C6D37]"
                  >
                    European Shipping & Vault Security
                  </Link>
                  <Link
                    href="/order-tracking"
                    onClick={() => {
                      setActiveTab('order-tracking');
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left py-1 text-xs tracking-wider uppercase text-neutral-600 hover:text-[#8C6D37]"
                  >
                    Track Insured Order
                  </Link>
                </div>

                {/* Mobile Direct Concierge Touchpoints */}
                <div className="pt-4 border-t border-[#EBE7DE] space-y-2">
                  <div className="text-[10px] tracking-widest text-[#8C6D37] uppercase font-semibold">
                    Direct Client Concierge
                  </div>
                  <a
                    href={MAISON_CONTACT.whatsAppLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-xs"
                  >
                    <span className="flex items-center gap-2">
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>WhatsApp Concierge</span>
                    </span>
                    <span className="text-[10px] font-mono lowercase">online</span>
                  </a>
                  <a
                    href={MAISON_CONTACT.phoneTelLink}
                    className="flex items-center gap-2 p-2 bg-[#FAF8F5] hover:bg-neutral-100 border border-[#EBE7DE] text-xs text-neutral-800 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#8C6D37]" />
                    <span>Direct: <strong className="font-semibold">{MAISON_CONTACT.phoneDisplay}</strong></span>
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#EBE7DE] space-y-3">
              <div className="flex items-center justify-between text-[11px] text-neutral-500 tracking-wide">
                <span>Display Currency:</span>
                <span className="font-semibold text-neutral-900 flex items-center gap-1">
                  {CURRENCY_METADATA[currency]?.flag} {currency} ({CURRENCY_METADATA[currency]?.symbol})
                </span>
              </div>

              {/* 8 Currency Toggle Grid */}
              <div className="grid grid-cols-4 gap-1.5">
                {ALL_CURRENCIES.map((code) => {
                  const meta = CURRENCY_METADATA[code];
                  const isCurrent = currency === code;
                  return (
                    <button
                      key={code}
                      onClick={() => setCurrency(code)}
                      className={`p-1.5 text-center border rounded-xs transition-colors ${
                        isCurrent
                          ? 'border-[#8C6D37] bg-white font-bold text-[#8C6D37] shadow-xs ring-1 ring-[#8C6D37]'
                          : 'border-[#EBE7DE] bg-[#FAF8F5] text-neutral-700 hover:border-neutral-400'
                      }`}
                    >
                      <span className="text-sm block leading-none">{meta.flag}</span>
                      <span className="text-[10px] font-mono font-semibold block mt-0.5">{code}</span>
                    </button>
                  );
                })}
              </div>

              {/* Open Currency Converter Helper */}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCurrencyConverter?.();
                }}
                className="w-full py-2 bg-[#FAF8F5] hover:bg-neutral-100 border border-[#8C6D37] text-[#8C6D37] text-xs uppercase tracking-wider font-semibold transition-colors flex items-center justify-center gap-1.5"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Currency Converter Helper</span>
              </button>

              <button
                onClick={() => {
                  onOpenAdmin();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 bg-[#16181A] text-[#FAF8F5] text-xs uppercase tracking-widest font-medium hover:bg-[#8C6D37] transition-colors flex items-center justify-center gap-2"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Store Owner Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

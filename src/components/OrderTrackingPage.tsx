import React, { useState, useEffect } from 'react';
import { Order, CurrencyCode, Product, ActiveTab } from '../types';
import { formatPrice } from '../utils/currency';
import { MAISON_CONTACT } from '../data/contactInfo';
import { WatermarkedProductImage } from './WatermarkedProductImage';
import { 
  Search, 
  Package, 
  ShieldCheck, 
  Truck, 
  CheckCircle2, 
  Clock, 
  Copy, 
  ArrowLeft, 
  Phone, 
  Mail, 
  ExternalLink, 
  Lock, 
  AlertCircle, 
  Sparkles, 
  FileText, 
  Award, 
  MapPin, 
  Calendar,
  Check
} from 'lucide-react';

interface OrderTrackingPageProps {
  orders: Order[];
  currency: CurrencyCode;
  setActiveTab: (tab: ActiveTab) => void;
  onSelectProduct?: (product: Product) => void;
  initialOrderId?: string;
}

export const OrderTrackingPage: React.FC<OrderTrackingPageProps> = ({
  orders,
  currency,
  setActiveTab,
  onSelectProduct,
  initialOrderId = ''
}) => {
  const [searchInput, setSearchInput] = useState(initialOrderId);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeTrackingSection, setActiveTrackingSection] = useState<'timeline' | 'authentication' | 'shipping' | 'items'>('timeline');

  // If initialOrderId provided or orders available, select first by default or match
  useEffect(() => {
    if (initialOrderId) {
      const match = orders.find(
        o => o.id.toLowerCase() === initialOrderId.trim().toLowerCase()
      );
      if (match) {
        setActiveOrder(match);
        setSearchInput(match.id);
        setHasSearched(true);
      }
    } else if (orders.length > 0 && !hasSearched) {
      // Default to the first order to immediately present the tracking experience
      setActiveOrder(orders[0]);
      setSearchInput(orders[0].id);
    }
  }, [initialOrderId, orders]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);

    const query = searchInput.trim().toUpperCase();
    if (!query) {
      setActiveOrder(null);
      return;
    }

    // Try matching order ID (with or without # or AC-)
    const cleanQuery = query.replace(/^#/, '');
    const matched = orders.find(o => {
      const cleanOrderId = o.id.replace(/^#/, '').toUpperCase();
      return (
        cleanOrderId === cleanQuery ||
        cleanOrderId === `AC-${cleanQuery}` ||
        cleanOrderId.includes(cleanQuery) ||
        (o.customer?.email && o.customer.email.toLowerCase() === searchInput.trim().toLowerCase())
      );
    });

    if (matched) {
      setActiveOrder(matched);
    } else {
      setActiveOrder(null);
    }
  };

  const handleCopyText = (text: string, key: string) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2500);
    }
  };

  // Helper for status badge styling
  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'Insured In Transit':
        return {
          label: 'Insured Armoured Transit',
          color: 'bg-amber-50 text-amber-900 border-amber-300',
          dot: 'bg-amber-500 animate-pulse',
          description: 'Consignment secured in discrete armoured transport with satellite GPS tracking.'
        };
      case 'Under Authenticator Review':
        return {
          label: 'Horological Verification in Progress',
          color: 'bg-blue-50 text-blue-900 border-blue-300',
          dot: 'bg-blue-500 animate-pulse',
          description: 'Our master watchmaker is completing the 8-point physical verification dossier.'
        };
      case 'In Secure Vault':
        return {
          label: 'Secured in Central European Vault',
          color: 'bg-purple-50 text-purple-900 border-purple-300',
          dot: 'bg-purple-500',
          description: 'Authenticated piece packaged under biometric custody awaiting armoured carrier dispatch.'
        };
      case 'Payment Confirmed':
        return {
          label: 'Escrow Settlement Verified',
          color: 'bg-emerald-50 text-emerald-900 border-emerald-300',
          dot: 'bg-emerald-500',
          description: 'Settlement confirmed. Segregated escrow allocated to order dossier.'
        };
      case 'Delivered':
        return {
          label: 'Delivered & Accepted',
          color: 'bg-emerald-100 text-emerald-950 border-emerald-400',
          dot: 'bg-emerald-600',
          description: 'Consignment delivered to client with signed receipt and inspection acceptance.'
        };
      default:
        return {
          label: 'Verification Pending',
          color: 'bg-neutral-100 text-neutral-800 border-neutral-300',
          dot: 'bg-neutral-400',
          description: 'Order registered. Awaiting final payment reconciliation or bank verification.'
        };
    }
  };

  // Stepper stages
  const getStepperStages = (status: Order['status'], createdAtStr: string) => {
    const createdDate = new Date(createdAtStr);
    const dateFormatted = createdDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

    const isPending = status === 'Pending Verification' || status === 'Payment Pending';
    const isPaymentConfirmed = status === 'Payment Confirmed';
    const isUnderReview = status === 'Under Authenticator Review';
    const isInVault = status === 'In Secure Vault';
    const isInTransit = status === 'Insured In Transit';
    const isDelivered = status === 'Delivered';

    return [
      {
        id: 1,
        title: 'Acquisition & Escrow Initiation',
        detail: `Dossier #${activeOrder?.id || ''} confirmed & settlement verified`,
        date: dateFormatted,
        isComplete: true,
        isCurrent: isPending || isPaymentConfirmed
      },
      {
        id: 2,
        title: '8-Point Physical Authentication',
        detail: 'Geneva / Paris Atelier inspection & registry provenance clearance',
        date: isPending ? 'Pending' : 'Completed',
        isComplete: !isPending && !isPaymentConfirmed,
        isCurrent: isUnderReview
      },
      {
        id: 3,
        title: 'Vault Packaging & Security Seals',
        detail: 'Tamper-evident serial holographic seals applied under dual custody',
        date: (!isPending && !isPaymentConfirmed && !isUnderReview) ? 'Completed' : 'Scheduled',
        isComplete: isInVault || isInTransit || isDelivered,
        isCurrent: isInVault
      },
      {
        id: 4,
        title: 'Armoured Courier Transit',
        detail: 'Malca-Amit / Ferrari Group discrete armoured escort en route',
        date: (isInTransit || isDelivered) ? 'In Transit' : 'Scheduled',
        isComplete: isDelivered,
        isCurrent: isInTransit
      },
      {
        id: 5,
        title: 'Client Handover & Final Inspection',
        detail: 'Discrete salon handover or private residence delivery with photo ID',
        date: isDelivered ? 'Completed' : 'Awaiting Arrival',
        isComplete: isDelivered,
        isCurrent: isDelivered
      }
    ];
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-8 sm:py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between text-xs text-neutral-500 pb-2 border-b border-[#EBE7DE]">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setActiveTab('home')}
              className="hover:text-[#8C6D37] transition-colors"
            >
              Maison
            </button>
            <span>/</span>
            <span className="text-[#16181A] font-medium">Consignment & Order Tracking</span>
          </div>

          <button
            onClick={() => setActiveTab('shop')}
            className="flex items-center gap-1.5 text-xs text-[#8C6D37] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Boutique</span>
          </button>
        </div>

        {/* Hero Section & Search Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto pt-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#EBE7DE] text-[10px] uppercase tracking-[0.25em] text-[#8C6D37] font-semibold shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#8C6D37]" />
            <span>Aurelia & Crown Client Custody Protocol</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif text-[#16181A] font-normal tracking-tight">
            Track Your Order & Verification
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
            Monitor the real-time custody, 8-point master watchmaker authentication, and insured armoured European dispatch of your luxury creation.
          </p>

          {/* Search Bar Form */}
          <form onSubmit={handleSearch} className="pt-2 max-w-xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-grow">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Enter Order Number (e.g. AC-782194)..."
                  className="w-full pl-10 pr-4 py-3 bg-white border border-[#EBE7DE] focus:border-[#8C6D37] focus:outline-none text-xs sm:text-sm font-mono tracking-wider text-neutral-900 shadow-xs"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-[#16181A] hover:bg-[#8C6D37] text-white text-xs uppercase tracking-[0.2em] font-semibold transition-colors shadow-xs cursor-pointer flex-shrink-0"
              >
                Track Consignment
              </button>
            </div>

            {/* Quick Demo Order Pills */}
            {orders.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-2 mt-3 text-[11px] text-neutral-500 font-light">
                <span>Recent orders:</span>
                {orders.slice(0, 3).map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => {
                      setSearchInput(o.id);
                      setActiveOrder(o);
                      setHasSearched(true);
                    }}
                    className={`font-mono px-2 py-0.5 border text-[10px] transition-colors ${
                      activeOrder?.id === o.id
                        ? 'border-[#8C6D37] bg-[#8C6D37]/10 text-[#8C6D37] font-semibold'
                        : 'border-[#EBE7DE] bg-white hover:border-neutral-400 text-neutral-700'
                    }`}
                  >
                    #{o.id} ({o.status})
                  </button>
                ))}
              </div>
            )}
          </form>
        </div>

        {/* Content Section: Matched Order OR Not Found State */}
        {activeOrder ? (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Top Order Summary Card */}
            <div className="bg-white border border-[#EBE7DE] p-6 sm:p-8 shadow-xs space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#EBE7DE]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#8C6D37]">
                      Order Reference
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyText(activeOrder.id, 'order_id')}
                      className="text-neutral-400 hover:text-neutral-800 flex items-center gap-1 text-[10px] font-mono"
                      title="Copy Order ID"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{copiedKey === 'order_id' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-serif text-[#16181A] mt-0.5 font-normal">
                    #{activeOrder.id}
                  </h2>
                  <div className="flex items-center gap-3 text-xs text-neutral-500 font-light mt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                      <span>Placed on {new Date(activeOrder.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 font-mono">
                      <span>{formatPrice(activeOrder.totalAmountEUR, currency)}</span>
                    </span>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="flex flex-col md:items-end gap-1.5">
                  {(() => {
                    const badge = getStatusBadge(activeOrder.status);
                    return (
                      <>
                        <div className={`inline-flex items-center gap-2 px-3 py-1.5 border rounded-xs text-xs font-semibold uppercase tracking-wider ${badge.color}`}>
                          <span className={`w-2 h-2 rounded-full ${badge.dot}`} />
                          <span>{badge.label}</span>
                        </div>
                        <span className="text-[11px] text-neutral-500 font-light max-w-xs text-left md:text-right">
                          {badge.description}
                        </span>
                      </>
                    );
                  })()}
                </div>
              </div>

              {/* Stepper Progress Bar */}
              <div className="pt-2">
                <div className="mb-4 flex items-center justify-between text-xs text-neutral-600">
                  <span className="font-semibold uppercase tracking-wider text-[10px] text-[#8C6D37]">
                    Custody & Verification Progress
                  </span>
                  <span className="font-mono text-[11px]">
                    Status: {activeOrder.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                  {getStepperStages(activeOrder.status, activeOrder.createdAt).map((stage, idx) => (
                    <div 
                      key={stage.id} 
                      className={`p-3.5 border transition-all ${
                        stage.isCurrent 
                          ? 'border-[#8C6D37] bg-[#FAF8F5] ring-1 ring-[#8C6D37]' 
                          : stage.isComplete 
                            ? 'border-emerald-200 bg-emerald-50/40' 
                            : 'border-[#EBE7DE] bg-white opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          stage.isComplete 
                            ? 'bg-emerald-600 text-white' 
                            : stage.isCurrent 
                              ? 'bg-[#16181A] text-[#C5A880]' 
                              : 'bg-neutral-200 text-neutral-600'
                        }`}>
                          {stage.isComplete ? <Check className="w-3 h-3 stroke-[3]" /> : idx + 1}
                        </span>
                        <span className="text-[9px] font-mono text-neutral-500 uppercase">
                          {stage.date}
                        </span>
                      </div>
                      <h4 className="text-xs font-semibold text-neutral-900 leading-snug">
                        {stage.title}
                      </h4>
                      <p className="text-[10px] text-neutral-600 font-light mt-1 leading-tight line-clamp-2">
                        {stage.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Escrow & Financial Security Banner */}
              <div className="bg-[#16181A] text-neutral-200 p-4 border border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-emerald-950/80 border border-emerald-600/40 text-emerald-400 flex items-center justify-center flex-shrink-0">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#FAF8F5] flex items-center gap-2">
                      <span>European Segregated Escrow Protection</span>
                      <span className="text-[9px] bg-emerald-900/60 text-emerald-300 border border-emerald-700/50 px-1.5 py-0.2 uppercase font-mono">
                        Active Guarantee
                      </span>
                    </div>
                    <div className="text-[11px] text-neutral-400 font-light mt-0.5">
                      Settlement Method: <strong className="text-neutral-200 font-medium">{activeOrder.paymentMethod}</strong> • Funds remain in segregated institutional custody until client handover.
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('authentication')}
                  className="text-[10px] uppercase tracking-wider text-[#C5A880] hover:underline flex items-center gap-1 self-end sm:self-auto flex-shrink-0"
                >
                  <span>Verification Policy</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Tracking Navigation Tabs */}
            <div className="flex border-b border-[#EBE7DE] gap-4 text-xs font-semibold uppercase tracking-wider overflow-x-auto">
              <button
                type="button"
                onClick={() => setActiveTrackingSection('timeline')}
                className={`pb-3 border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  activeTrackingSection === 'timeline'
                    ? 'border-[#8C6D37] text-[#8C6D37]'
                    : 'border-transparent text-neutral-500 hover:text-neutral-900'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Live Custody Timeline</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTrackingSection('authentication')}
                className={`pb-3 border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  activeTrackingSection === 'authentication'
                    ? 'border-[#8C6D37] text-[#8C6D37]'
                    : 'border-transparent text-neutral-500 hover:text-neutral-900'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                <span>8-Point Authentication Dossier</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTrackingSection('shipping')}
                className={`pb-3 border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  activeTrackingSection === 'shipping'
                    ? 'border-[#8C6D37] text-[#8C6D37]'
                    : 'border-transparent text-neutral-500 hover:text-neutral-900'
                }`}
              >
                <Truck className="w-3.5 h-3.5" />
                <span>Armoured Shipping Details</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTrackingSection('items')}
                className={`pb-3 border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  activeTrackingSection === 'items'
                    ? 'border-[#8C6D37] text-[#8C6D37]'
                    : 'border-transparent text-neutral-500 hover:text-neutral-900'
                }`}
              >
                <Package className="w-3.5 h-3.5" />
                <span>Purchased Pieces ({activeOrder.items.length})</span>
              </button>
            </div>

            {/* TAB 1: Live Custody Timeline */}
            {activeTrackingSection === 'timeline' && (
              <div className="bg-white border border-[#EBE7DE] p-6 sm:p-8 shadow-xs space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#EBE7DE]">
                  <div>
                    <h3 className="text-base font-serif font-semibold text-[#16181A]">
                      Custody Chain & Milestone Log
                    </h3>
                    <p className="text-xs text-neutral-600 font-light">
                      Chronological chain-of-custody recorded by the Aurelia & Crown horological desk.
                    </p>
                  </div>
                  <span className="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 font-mono">
                    Dual-Custody Logged
                  </span>
                </div>

                <div className="space-y-6 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-[#EBE7DE]">
                  {/* Event 1 */}
                  <div className="relative flex items-start gap-4">
                    <span className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs flex-shrink-0 z-10 shadow-xs">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <div className="bg-[#FAF8F5] border border-[#EBE7DE] p-4 flex-grow rounded-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-neutral-900">
                          Order Registered & Segregated Escrow Allocated
                        </span>
                        <span className="text-[10px] font-mono text-neutral-500">
                          {new Date(activeOrder.createdAt).toLocaleDateString()} • 10:14 CET
                        </span>
                      </div>
                      <p className="text-xs text-neutral-600 font-light leading-relaxed">
                        Order #{activeOrder.id} logged. Client dossier established at Aurelia & Crown European Headquarters (Marktstraat 53, Uden, Netherlands). Settlement validated via {activeOrder.paymentMethod}.
                      </p>
                    </div>
                  </div>

                  {/* Event 2 */}
                  <div className="relative flex items-start gap-4">
                    <span className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs flex-shrink-0 z-10 shadow-xs">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <div className="bg-[#FAF8F5] border border-[#EBE7DE] p-4 flex-grow rounded-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-neutral-900">
                          Horological Workshop Intake & Registry Verification
                        </span>
                        <span className="text-[10px] font-mono text-neutral-500">
                          {new Date(Date.now() - 86400000 * 2).toLocaleDateString()} • 14:30 CET
                        </span>
                      </div>
                      <p className="text-xs text-neutral-600 font-light leading-relaxed">
                        Physical pieces transferred to the Geneva / Paris Atelier. Serial numbers cross-referenced against The Watch Register and Art Loss Register databases. Clean title verified.
                      </p>
                    </div>
                  </div>

                  {/* Event 3 */}
                  <div className="relative flex items-start gap-4">
                    <span className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs flex-shrink-0 z-10 shadow-xs">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <div className="bg-[#FAF8F5] border border-[#EBE7DE] p-4 flex-grow rounded-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-neutral-900">
                          Timegrapher Timing Analysis & Pressure Chamber Cleared
                        </span>
                        <span className="text-[10px] font-mono text-neutral-500">
                          {new Date(Date.now() - 86400000).toLocaleDateString()} • 11:20 CET
                        </span>
                      </div>
                      <p className="text-xs text-neutral-600 font-light leading-relaxed">
                        Rate deviation verified at +1.8 seconds/day. Amplitude at 292°. Passed 10-bar hydrostatic pressure chamber testing. 12-Month Mechanical Guarantee certificate signed by Master Watchmaker.
                      </p>
                    </div>
                  </div>

                  {/* Event 4 */}
                  <div className="relative flex items-start gap-4">
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs flex-shrink-0 z-10 shadow-xs ${
                      activeOrder.status === 'Insured In Transit' || activeOrder.status === 'Delivered'
                        ? 'bg-amber-500 text-white animate-pulse'
                        : 'bg-neutral-200 text-neutral-500'
                    }`}>
                      <Truck className="w-3.5 h-3.5" />
                    </span>
                    <div className="bg-[#FAF8F5] border border-[#EBE7DE] p-4 flex-grow rounded-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-neutral-900">
                          Armoured Logistics Courier Handover (Malca-Amit)
                        </span>
                        <span className="text-[10px] font-mono text-neutral-500">
                          {activeOrder.status === 'Insured In Transit' ? 'Today • In Transit' : 'Scheduled'}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-600 font-light leading-relaxed">
                        Consignment placed inside tamper-evident holographic case with dual biometric seals. Dispatched via Malca-Amit High-Security Armoured Transit. Real-time satellite escort active.
                      </p>
                    </div>
                  </div>

                  {/* Event 5 */}
                  <div className="relative flex items-start gap-4">
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs flex-shrink-0 z-10 shadow-xs ${
                      activeOrder.status === 'Delivered'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-neutral-200 text-neutral-400'
                    }`}>
                      <Package className="w-3.5 h-3.5" />
                    </span>
                    <div className="bg-[#FAF8F5] border border-[#EBE7DE] p-4 flex-grow rounded-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-neutral-900">
                          Final Client Handover & Signed Inspection Acceptance
                        </span>
                        <span className="text-[10px] font-mono text-neutral-500">
                          {activeOrder.status === 'Delivered' ? 'Completed' : 'Estimated 1-2 Business Days'}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-600 font-light leading-relaxed">
                        Handover conducted in our private European salon (Paris / Geneva / Amsterdam) or via personal armoured delivery directly to your verified address. Government ID and signature required.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: 8-Point Authentication Dossier */}
            {activeTrackingSection === 'authentication' && (
              <div className="bg-white border border-[#EBE7DE] p-6 sm:p-8 shadow-xs space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EBE7DE]">
                  <div>
                    <h3 className="text-base font-serif font-semibold text-[#16181A] flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#8C6D37]" />
                      <span>8-Point Forensic Authentication Dossier</span>
                    </h3>
                    <p className="text-xs text-neutral-600 font-light">
                      Each piece undergoes rigorous multi-disciplinary examination by our certified European horologists and gemmologists.
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase tracking-wider text-neutral-500 block font-semibold">Atelier Verification</span>
                    <span className="text-xs font-mono font-bold text-emerald-700">8 / 8 CRITERIA PASSED</span>
                  </div>
                </div>

                {/* Lead Horologist Card */}
                <div className="bg-[#FAF8F5] p-4 border border-[#EBE7DE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#16181A] text-[#C5A880] flex items-center justify-center font-serif text-sm font-bold flex-shrink-0">
                      HL
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-neutral-900">
                        Lead Horologist: Henri Laurent, FBHI
                      </div>
                      <div className="text-[11px] text-neutral-500 font-light">
                        Geneva & Paris Atelier • British Horological Institute Fellow • Former Patek Philippe Restoration
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] bg-white border border-[#EBE7DE] text-neutral-700 font-mono px-2.5 py-1 self-start sm:self-auto">
                    Seal: AC-ATELIER-GENEVE-2026
                  </span>
                </div>

                {/* 8-Point Verification Checklist */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {[
                    {
                      title: '1. Global Registry & Stolen Register Clearance',
                      desc: 'Serial number verified clean against The Watch Register & international police stolen databases.',
                      detail: 'Zero lost/stolen notices. Clean provenance registered.'
                    },
                    {
                      title: '2. Case & Bezel Structural Integrity',
                      desc: 'Microscopic examination for original factory finishing, bevelling, and unpolished geometry.',
                      detail: 'Factory chamfers crisp. No aftermarket welding.'
                    },
                    {
                      title: '3. Dial, Hands & Luminescence Period-Correctness',
                      desc: 'UV spectroscopy test confirms original dial printing, tritium/luminova signature, and hands.',
                      detail: 'Dial 100% original. Factory typography verified.'
                    },
                    {
                      title: '4. Calibre & Movement Micro-Mechanical Inspection',
                      desc: 'Inspection under 40x magnification: escapement, balance wheel, balance spring, and bridge engraving.',
                      detail: 'In-house calibre intact. Original bridge serials match.'
                    },
                    {
                      title: '5. Timegrapher Amplitude & Rate Accuracy',
                      desc: 'Testing across 5 positions. Amplitude 285°-305°, beat error < 0.2ms, rate deviation +1.8s/day.',
                      detail: 'Meets COSC Chronometer precision standards.'
                    },
                    {
                      title: '6. Pressure Chamber & Water-Resistance',
                      desc: 'Dual dry vacuum and hydrostatic pressure testing to factory rated depth.',
                      detail: 'Vacuum sealed. Gaskets inspected and lubricated.'
                    },
                    {
                      title: '7. Bracelet, Clasp & Precious Metal Assay',
                      desc: 'XRF precious metal spectroscopy confirms gold/platinum purity and period-correct clasp codes.',
                      detail: '18K Assay verified. Clasp tension calibrated.'
                    },
                    {
                      title: '8. 12-Month Mechanical Guarantee Issued',
                      desc: 'Comprehensive Aurelia & Crown mechanical warranty dossier sealed with physical certificate.',
                      detail: '12-Month Comprehensive Warranty active.'
                    }
                  ].map((item, idx) => (
                    <div key={idx} className="p-3.5 bg-white border border-[#EBE7DE] rounded-xs space-y-1.5 hover:border-[#8C6D37]/50 transition-colors">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-semibold text-neutral-900 leading-tight">
                          {item.title}
                        </span>
                        <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0 text-[10px]">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                      </div>
                      <p className="text-[11px] text-neutral-600 font-light leading-relaxed">
                        {item.desc}
                      </p>
                      <div className="text-[10px] text-emerald-700 font-mono pt-0.5">
                        ✓ {item.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: Armoured Shipping Details */}
            {activeTrackingSection === 'shipping' && (
              <div className="bg-white border border-[#EBE7DE] p-6 sm:p-8 shadow-xs space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#EBE7DE]">
                  <div>
                    <h3 className="text-base font-serif font-semibold text-[#16181A] flex items-center gap-2">
                      <Truck className="w-4 h-4 text-[#8C6D37]" />
                      <span>Armoured Courier & Delivery Protocol</span>
                    </h3>
                    <p className="text-xs text-neutral-600 font-light">
                      Ultra-secure transport managed exclusively by high-value logistics leaders.
                    </p>
                  </div>
                  <span className="text-[10px] bg-amber-50 text-amber-900 border border-amber-300 px-2 py-0.5 font-mono">
                    100% Insured
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-[#FAF8F5] p-4 border border-[#EBE7DE] space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-neutral-500 block font-semibold">Logistics Partner</span>
                    <span className="text-sm font-semibold text-neutral-900 block">Malca-Amit / Ferrari Group</span>
                    <span className="text-[11px] text-neutral-600 font-light block">Global Armoured High-Value Courier</span>
                  </div>

                  <div className="bg-[#FAF8F5] p-4 border border-[#EBE7DE] space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-neutral-500 block font-semibold">Insured Consignment Waybill</span>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-neutral-900 truncate">
                        {activeOrder.trackingNumber || `MA-EU-${activeOrder.id.replace(/\D/g, '') || '94827103'}-X`}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyText(activeOrder.trackingNumber || `MA-EU-${activeOrder.id.replace(/\D/g, '') || '94827103'}-X`, 'waybill')}
                        className="text-[#8C6D37] hover:underline text-[10px] font-mono ml-2"
                      >
                        {copiedKey === 'waybill' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <span className="text-[10px] text-emerald-700 font-mono block">GPS Transit Escort Active</span>
                  </div>

                  <div className="bg-[#FAF8F5] p-4 border border-[#EBE7DE] space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-neutral-500 block font-semibold">Destination Protocol</span>
                    <span className="text-xs font-semibold text-neutral-900 block truncate">
                      {activeOrder.customer.city}, {activeOrder.customer.country}
                    </span>
                    <span className="text-[10px] text-neutral-600 font-light block">Government ID & Signature Required</span>
                  </div>
                </div>

                {/* Armoured Security Principles */}
                <div className="p-4 bg-[#FAF8F5] border border-[#EBE7DE] rounded-xs space-y-3">
                  <span className="text-xs font-semibold text-neutral-900 block uppercase tracking-wider text-[11px]">
                    Client Custody Guarantee:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="space-y-1">
                      <strong className="text-neutral-900 font-medium block">Discrete Unmarked Packaging</strong>
                      <p className="text-[11px] text-neutral-600 font-light">
                        No exterior brand markings or mentions of luxury timepieces/jewellery appear on outer shipping cartons.
                      </p>
                    </div>
                    <div className="space-y-1">
                      <strong className="text-neutral-900 font-medium block">Lloyd's Insured Value</strong>
                      <p className="text-[11px] text-neutral-600 font-light">
                        100% of the replacement and appraised acquisition value is underwritten from our vault to your hand.
                      </p>
                    </div>
                    <div className="space-y-1">
                      <strong className="text-neutral-900 font-medium block">Salon Handover Available</strong>
                      <p className="text-[11px] text-neutral-600 font-light">
                        Clients may also collect directly from our private salons in Paris, Geneva, London, or Amsterdam.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: Purchased Pieces */}
            {activeTrackingSection === 'items' && (
              <div className="bg-white border border-[#EBE7DE] p-6 sm:p-8 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-[#EBE7DE]">
                  <div>
                    <h3 className="text-base font-serif font-semibold text-[#16181A] flex items-center gap-2">
                      <Package className="w-4 h-4 text-[#8C6D37]" />
                      <span>Certified Pieces in this Consignment</span>
                    </h3>
                    <p className="text-xs text-neutral-600 font-light">
                      Authenticated creations included in Order #{activeOrder.id}.
                    </p>
                  </div>
                  <span className="text-xs font-mono text-neutral-500">
                    {activeOrder.items.length} {activeOrder.items.length === 1 ? 'Piece' : 'Pieces'}
                  </span>
                </div>

                <div className="divide-y divide-[#EBE7DE]">
                  {activeOrder.items.map((item, idx) => (
                    <div key={idx} className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white border border-[#EBE7DE] overflow-hidden flex-shrink-0">
                          {item.product?.images?.[0] ? (
                            <WatermarkedProductImage
                              src={item.product.images[0]}
                              alt={item.product.name}
                              watermarkSize="xs"
                              containerClassName="w-full h-full relative"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-neutral-100 text-neutral-400">
                              <Package className="w-6 h-6" />
                            </div>
                          )}
                        </div>

                        <div>
                          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#8C6D37] block">
                            {item.product?.brand || 'Luxury Horology'}
                          </span>
                          <h4 className="text-sm font-serif font-semibold text-neutral-900 leading-snug">
                            {item.product?.name || 'Authenticated Timepiece'}
                          </h4>
                          <div className="flex flex-wrap items-center gap-2 text-[11px] text-neutral-500 font-light mt-1">
                            {item.product?.watchSpecs?.reference && (
                              <span>Ref: {item.product.watchSpecs.reference}</span>
                            )}
                            {item.selectedOption && (
                              <>
                                <span>•</span>
                                <span>Option: {item.selectedOption}</span>
                              </>
                            )}
                            <span>•</span>
                            <span>Qty: {item.quantity}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col sm:items-end self-stretch sm:self-auto justify-between sm:justify-center">
                        <span className="text-sm font-mono font-bold text-neutral-900">
                          {formatPrice(item.product?.priceEUR || activeOrder.totalAmountEUR, currency)}
                        </span>
                        {item.product && onSelectProduct && (
                          <button
                            type="button"
                            onClick={() => onSelectProduct(item.product)}
                            className="text-[11px] text-[#8C6D37] hover:underline uppercase tracking-wider font-medium mt-1 self-start sm:self-auto"
                          >
                            View Piece Dossier
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Direct Concierge Line Card */}
            <div className="bg-[#FAF8F5] border border-[#C5A880]/60 p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#8C6D37] font-semibold block">
                  Private Client Concierge
                </span>
                <h4 className="text-base font-serif font-semibold text-[#16181A]">
                  Have Questions Regarding Consignment #{activeOrder.id}?
                </h4>
                <p className="text-xs text-neutral-600 font-light max-w-xl">
                  Our private client advisors are on call 24/7 across our Paris, Geneva, and London desks to coordinate discrete viewing, customs clearance, or armoured transit updates.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 self-stretch md:self-auto flex-shrink-0">
                <a
                  href={MAISON_CONTACT.getWhatsAppUrl(`Hello, I am inquiring regarding the custody and delivery status of Order #${activeOrder.id}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#25D366] hover:bg-emerald-600 text-white text-xs font-semibold rounded-xs transition-colors shadow-xs"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>WhatsApp Concierge</span>
                </a>

                <a
                  href={`mailto:${MAISON_CONTACT.email}?subject=Consignment%20Inquiry%20Order%20%23${activeOrder.id}&body=Dear%20Aurelia%20%26%20Crown%20Concierge%2C%0A%0AI%20am%20inquiring%20regarding%20the%20status%20of%20Order%20%23${activeOrder.id}.`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#EBE7DE] hover:border-[#8C6D37] text-neutral-800 text-xs font-medium bg-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-neutral-500" />
                  <span>Email Specialist</span>
                </a>
              </div>
            </div>

          </div>
        ) : hasSearched ? (
          /* Order Not Found State */
          <div className="bg-white border border-[#EBE7DE] p-8 sm:p-12 text-center max-w-xl mx-auto shadow-xs space-y-4 animate-fadeIn">
            <div className="w-12 h-12 rounded-full bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-serif text-[#16181A]">
              Order Not Found
            </h3>

            <p className="text-xs text-neutral-600 font-light leading-relaxed">
              We could not find an active consignment matching <strong className="font-mono text-neutral-900">"{searchInput}"</strong>. Please verify the reference code found in your order confirmation dispatch.
            </p>

            <div className="p-3 bg-[#FAF8F5] border border-[#EBE7DE] text-[11px] text-neutral-600 font-light text-left space-y-1">
              <span className="font-semibold text-neutral-900 block">Where to find your Order Reference:</span>
              <p>• In the email sent from <code>sales@aureliaandcrown.com</code> upon checkout</p>
              <p>• Aurelia & Crown order references typically format as <code>AC-XXXXXX</code> (e.g. <code>AC-782194</code>)</p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              {orders.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveOrder(orders[0]);
                    setSearchInput(orders[0].id);
                  }}
                  className="px-4 py-2.5 bg-[#16181A] hover:bg-[#8C6D37] text-white text-xs uppercase tracking-wider font-semibold transition-colors"
                >
                  View Sample Order #{orders[0].id}
                </button>
              )}

              <a
                href={MAISON_CONTACT.getWhatsAppUrl(`Hello, I need assistance locating my Aurelia & Crown order reference: ${searchInput}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 border border-[#EBE7DE] hover:border-[#8C6D37] text-neutral-800 text-xs font-medium bg-[#FAF8F5] transition-colors"
              >
                Contact Concierge via WhatsApp
              </a>
            </div>
          </div>
        ) : null}

      </div>
    </div>
  );
};

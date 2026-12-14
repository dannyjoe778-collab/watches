import React, { useState } from 'react';
import { Product, CurrencyCode } from '../types';
import { formatPrice, getCurrencyDisclaimer } from '../utils/currency';
import { calculatePaymentPlan, PAYMENT_PLAN_TENURES, PaymentPlanTenure } from '../utils/paymentPlan';
import { PaymentPlanModal } from './PaymentPlanModal';
import { WatermarkedProductImage } from './WatermarkedProductImage';
import { 
  ShieldCheck, 
  Award, 
  Truck, 
  Lock, 
  Heart, 
  ArrowLeft, 
  MessageSquare, 
  ShoppingBag, 
  CheckCircle, 
  AlertCircle,
  HelpCircle,
  FileText,
  Clock,
  Sparkles,
  Share2,
  Calendar,
  Phone,
  Calculator
} from 'lucide-react';
import { MAISON_CONTACT } from '../data/contactInfo';
import { WhatsAppIcon, WhatsAppClickButton } from './WhatsAppWidget';

interface ProductDetailViewProps {
  product: Product;
  currency: CurrencyCode;
  onBack: () => void;
  onAddToBag: (product: Product, selectedOption?: string, quantity?: number) => void;
  onBuyNow: (product: Product, selectedOption?: string, quantity?: number) => void;
  onRequestConsultation: (product: Product) => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onViewCart?: () => void;
  onOpenCurrencyConverter?: (amountEUR?: number, name?: string) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  currency,
  onBack,
  onAddToBag,
  onBuyNow,
  onRequestConsultation,
  isWishlisted,
  onToggleWishlist,
  onViewCart,
  onOpenCurrencyConverter
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedMaterial, setSelectedMaterial] = useState<string>(
    product.jewellerySpecs?.materialOptions?.[0] || product.jewellerySpecs?.material || ''
  );
  const [quantity, setQuantity] = useState(1);
  const [addedNotice, setAddedNotice] = useState(false);
  const [activeTab, setActiveTab] = useState<'specs' | 'provenance' | 'authentication' | 'shipping'>('specs');
  const [copiedLink, setCopiedLink] = useState(false);
  const [selectedPlanTenure, setSelectedPlanTenure] = useState<PaymentPlanTenure>(12);
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);

  const plan = calculatePaymentPlan(product.priceEUR, currency, selectedPlanTenure);

  const images = product.images.length > 0 ? product.images : ['https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=85'];
  const isSoldOrReserved = product.status === 'Sold' || product.status === 'Reserved';
  const isHighValue = product.isHighValuePrivateConsultationOnly || product.priceEUR >= 40000;

  // Dynamic SEO & Structured Data Injection
  React.useEffect(() => {
    const originalTitle = document.title;
    const pageTitle = product.seoTitle || `${product.brand} ${product.name} | Aurelia & Crown`;
    const metaDescContent = product.seoDescription || product.description || `Authenticated pre-owned ${product.brand} ${product.name}. Inspected and certified by Aurelia & Crown.`;
    
    document.title = pageTitle;

    // Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    const originalDesc = metaDesc.getAttribute('content') || '';
    metaDesc.setAttribute('content', metaDescContent.substring(0, 160));

    // OpenGraph
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', pageTitle);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', metaDescContent.substring(0, 160));
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage && images[0]) ogImage.setAttribute('content', images[0]);

    // Product & BreadcrumbList Schema.org JSON-LD (@graph)
    const scriptId = 'product-ld-json';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const productUrl = typeof window !== 'undefined' ? window.location.href : `https://aureliaandcrown.com/products/${product.slug || product.id}`;
    const domain = 'https://aureliaandcrown.com';

    const additionalProperties: Array<{ '@type': string; name: string; value: string }> = [];
    if (product.watchSpecs) {
      if (product.watchSpecs.reference) {
        additionalProperties.push({ '@type': 'PropertyValue', name: 'Reference Number', value: product.watchSpecs.reference });
      }
      if (product.watchSpecs.caseSize) {
        additionalProperties.push({ '@type': 'PropertyValue', name: 'Case Diameter', value: product.watchSpecs.caseSize });
      }
      if (product.watchSpecs.movement) {
        additionalProperties.push({ '@type': 'PropertyValue', name: 'Movement', value: product.watchSpecs.movement });
      }
      const scopeVal = (product.watchSpecs.box ? 'Original Box' : '') + (product.watchSpecs.box && product.watchSpecs.papers ? ' and ' : '') + (product.watchSpecs.papers ? 'Papers (Full Set)' : product.watchSpecs.box ? '(Box Only)' : 'Certified Piece');
      additionalProperties.push({ '@type': 'PropertyValue', name: 'Scope of Delivery', value: scopeVal });
    } else if (product.jewellerySpecs) {
      if (product.jewellerySpecs.material) {
        additionalProperties.push({ '@type': 'PropertyValue', name: 'Precious Material', value: product.jewellerySpecs.material });
      }
      if (product.jewellerySpecs.dimensions) {
        additionalProperties.push({ '@type': 'PropertyValue', name: 'Dimensions', value: product.jewellerySpecs.dimensions });
      }
    }
    additionalProperties.push({ '@type': 'PropertyValue', name: 'Authentication', value: '8-Point Workshop Verified (London & Geneva)' });

    const graphSchema = {
      "@context": "https://schema.org/",
      "@graph": [
        {
          "@type": "Product",
          "@id": `${productUrl}#product`,
          "name": `${product.brand} ${product.name}`,
          "image": images,
          "description": product.description,
          "sku": product.id,
          "mpn": product.watchSpecs?.reference || product.id,
          "category": `${product.type === 'watch' ? 'Luxury Watches > Pre-Owned Swiss Watches' : 'Fine Jewellery > Signed Luxury Jewellery'}`,
          "brand": {
            "@type": "Brand",
            "name": product.brand
          },
          "itemCondition": "https://schema.org/UsedCondition",
          "additionalProperty": additionalProperties,
          "offers": {
            "@type": "Offer",
            "url": productUrl,
            "priceCurrency": "EUR",
            "price": Number(product.priceEUR).toFixed(2),
            "priceValidUntil": "2027-12-31",
            "itemCondition": "https://schema.org/UsedCondition",
            "availability": (product.status === 'Sold' || product.status === 'Reserved') ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
            "seller": {
              "@type": "Organization",
              "name": "Aurelia & Crown",
              "url": domain
            },
            "hasMerchantReturnPolicy": {
              "@type": "MerchantReturnPolicy",
              "applicableCountry": ["NL", "FR", "DE", "CH", "GB"],
              "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
              "merchantReturnDays": 14,
              "returnMethod": "https://schema.org/ReturnByMail",
              "returnFees": "https://schema.org/FreeReturn"
            },
            "shippingDetails": {
              "@type": "OfferShippingDetails",
              "shippingRate": {
                "@type": "MonetaryAmount",
                "value": "0.00",
                "currency": "EUR"
              },
              "shippingDestination": [
                { "@type": "DefinedRegion", "addressCountry": "NL" },
                { "@type": "DefinedRegion", "addressCountry": "FR" },
                { "@type": "DefinedRegion", "addressCountry": "DE" },
                { "@type": "DefinedRegion", "addressCountry": "CH" },
                { "@type": "DefinedRegion", "addressCountry": "GB" }
              ],
              "deliveryTime": {
                "@type": "ShippingDeliveryTime",
                "handlingTime": {
                  "@type": "QuantitativeValue",
                  "minValue": 1,
                  "maxValue": 2,
                  "unitCode": "DAY"
                },
                "transitTime": {
                  "@type": "QuantitativeValue",
                  "minValue": 1,
                  "maxValue": 3,
                  "unitCode": "DAY"
                }
              }
            }
          }
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": `${domain}/`
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": product.type === 'watch' ? "Watches" : "Jewellery",
              "item": `${domain}/${product.type === 'watch' ? 'watches' : 'jewellery'}`
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": product.brand,
              "item": `${domain}/collections/${product.brand.toLowerCase().replace(/[^a-z0-9]/g, '-')}`
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": `${product.brand} ${product.name}`,
              "item": productUrl
            }
          ]
        }
      ]
    };

    scriptEl.textContent = JSON.stringify(graphSchema);

    return () => {
      document.title = originalTitle;
      if (metaDesc && originalDesc) metaDesc.setAttribute('content', originalDesc);
      const existingScript = document.getElementById(scriptId);
      if (existingScript) existingScript.remove();
    };
  }, [product, images]);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between pb-6 border-b border-[#EBE7DE] mb-8 text-xs">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-neutral-600 hover:text-[#8C6D37] transition-colors font-medium uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Catalogue</span>
          </button>

          <div className="flex items-center gap-4 text-neutral-500">
            <span className="hidden sm:inline font-mono text-[11px]">
              Item #{product.id.toUpperCase()}
            </span>
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 hover:text-[#16181A] transition-colors"
              title="Copy link"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copiedLink ? 'Link Copied' : 'Share'}</span>
            </button>
          </div>
        </div>

        {/* WooCommerce Added to Cart Alert Notice */}
        {addedNotice && (
          <div className="bg-white border-l-4 border-[#8C6D37] p-4 sm:p-5 text-xs text-[#16181A] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm mb-8 border border-[#EBE7DE]">
            <div className="flex items-center gap-2.5">
              <CheckCircle className="w-5 h-5 text-[#8C6D37] flex-shrink-0" />
              <span>
                <strong>&ldquo;{product.brand} {product.name}&rdquo;</strong> has been added to your cart.
              </span>
            </div>
            {onViewCart && (
              <button
                onClick={onViewCart}
                className="bg-[#16181A] hover:bg-[#8C6D37] text-white px-5 py-2.5 text-[11px] uppercase tracking-widest font-semibold transition-colors flex-shrink-0 text-center shadow-xs"
              >
                View cart
              </button>
            )}
          </div>
        )}

        {/* Sample Listing Disclaimer Banner if applicable */}
        {product.isSampleListing && (
          <div className="bg-amber-50 border border-amber-300 p-4 mb-8 flex items-start gap-3 text-xs text-amber-900">
            <AlertCircle className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
            <div>
              <strong>SAMPLE LISTING — VERIFY AVAILABILITY:</strong> This reference is maintained as a catalogue reference piece. Specific serial, provenance documents, and exact delivery timeframe will be confirmed upon private specialist inquiry prior to contract finalisation.
            </div>
          </div>
        )}

        {/* Main 2-Column Product Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-7 space-y-4">
            {/* Primary Main Viewport */}
            <div className="relative aspect-[4/3] bg-[#F5F2EB] border border-[#EBE7DE] overflow-hidden group">
              <WatermarkedProductImage
                src={images[selectedImageIndex]}
                alt={`${product.brand} ${product.name} large view`}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                watermarkSize="lg"
                watermarkPosition="bottom-right"
                priority={true}
              />

              {/* Badges on image */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                <span className="bg-[#16181A] text-[#E5D3B3] text-[10px] uppercase tracking-[0.2em] px-3 py-1 font-semibold border border-[#8C6D37]/40 shadow-sm">
                  {product.badge}
                </span>
                {product.status !== 'Available' && (
                  <span className="bg-white text-[#16181A] text-[10px] uppercase tracking-wider px-2.5 py-1 font-bold border border-neutral-300 shadow-sm">
                    Status: {product.status}
                  </span>
                )}
              </div>

              {/* Wishlist toggle */}
              <button
                onClick={() => onToggleWishlist(product.id)}
                className={`absolute top-4 right-4 p-3 rounded-full transition-all shadow-md ${
                  isWishlisted 
                    ? 'bg-[#8C6D37] text-white' 
                    : 'bg-white/90 text-[#16181A] hover:text-[#8C6D37]'
                }`}
                aria-label="Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Thumbnails Gallery */}
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative aspect-square border overflow-hidden transition-all ${
                      selectedImageIndex === idx 
                        ? 'border-[#8C6D37] ring-1 ring-[#8C6D37]' 
                        : 'border-[#EBE7DE] hover:border-neutral-400 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <WatermarkedProductImage
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                      watermarkSize="xs"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Guarantee Cards */}
            <div className="grid grid-cols-3 gap-3 pt-6 text-center text-xs">
              <div className="bg-white p-3.5 border border-[#EBE7DE]">
                <ShieldCheck className="w-5 h-5 text-[#8C6D37] mx-auto mb-1.5" />
                <span className="font-semibold text-[11px] block uppercase tracking-wider text-[#16181A]">
                  Verified Authenticity
                </span>
                <span className="text-[10px] text-neutral-500 font-light">
                  8-Point Workshop Review
                </span>
              </div>

              <div className="bg-white p-3.5 border border-[#EBE7DE]">
                <Truck className="w-5 h-5 text-[#8C6D37] mx-auto mb-1.5" />
                <span className="font-semibold text-[11px] block uppercase tracking-wider text-[#16181A]">
                  Insured Armoured Courier
                </span>
                <span className="text-[10px] text-neutral-500 font-light">
                  Direct European Dispatch
                </span>
              </div>

              <div className="bg-white p-3.5 border border-[#EBE7DE]">
                <Lock className="w-5 h-5 text-[#8C6D37] mx-auto mb-1.5" />
                <span className="font-semibold text-[11px] block uppercase tracking-wider text-[#16181A]">
                  Escrow Protection
                </span>
                <span className="text-[10px] text-neutral-500 font-light">
                  Bank & Escrow Settlement
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Product Information & Interactive Ordering */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              {/* Maison & Collection Tag */}
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#8C6D37]">
                  {product.brand}
                </span>
                <span className="text-neutral-500 uppercase tracking-wider text-[11px]">
                  {product.collection}
                </span>
              </div>

              {/* Title & Model */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#16181A] font-light leading-tight mb-2">
                {product.name}
              </h1>

              {product.watchSpecs?.reference && (
                <div className="inline-block bg-[#EBE7DE]/70 px-2.5 py-1 text-[11px] font-mono text-neutral-700 mb-4 border border-[#EBE7DE]">
                  Reference: <strong>{product.watchSpecs.reference}</strong>
                </div>
              )}

              {/* Price & Currency */}
              <div className="bg-white p-5 border border-[#EBE7DE] mb-5 space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl sm:text-3xl font-medium text-[#16181A] tracking-tight">
                    {formatPrice(product.priceEUR, currency)}
                  </span>
                  <span className="text-xs text-emerald-800 font-semibold uppercase tracking-wider">
                    ● {product.status}
                  </span>
                </div>
                <p className="text-[11px] text-neutral-500 font-light leading-relaxed">
                  {getCurrencyDisclaimer(currency)}
                </p>

                <div className="pt-2.5 pb-0.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#EBE7DE]/70 text-xs">
                  <button
                    type="button"
                    onClick={() => onOpenCurrencyConverter?.(product.priceEUR, `${product.brand} ${product.title}`)}
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#8C6D37] hover:underline"
                  >
                    <Calculator className="w-3.5 h-3.5" />
                    <span>Currency Converter Helper (8 Currencies)</span>
                  </button>
                  <span className="text-[10px] text-emerald-800 font-mono flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    ExchangeRate-API Live
                  </span>
                </div>

                {/* Maison 0% Payment Plan Widget */}
                {!isSoldOrReserved && (
                  <div className="pt-4 border-t border-[#EBE7DE] space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#16181A]">
                        <Sparkles className="w-3.5 h-3.5 text-[#8C6D37]" />
                        <span className="uppercase tracking-wider text-[11px]">Maison 0% Payment Plan</span>
                      </div>
                      <span className="text-[9px] bg-emerald-100 text-emerald-800 px-2 py-0.5 font-bold uppercase tracking-wider">
                        0% APR Guaranteed
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {PAYMENT_PLAN_TENURES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setSelectedPlanTenure(t)}
                          className={`flex-1 py-1.5 px-2 text-[11px] font-medium border transition-all text-center ${
                            selectedPlanTenure === t
                              ? 'border-[#8C6D37] bg-[#8C6D37]/15 text-[#16181A] font-semibold ring-1 ring-[#8C6D37]'
                              : 'border-[#EBE7DE] bg-neutral-50 text-neutral-600 hover:border-neutral-300'
                          }`}
                        >
                          {t} mo
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1">
                      <div className="text-neutral-800">
                        Monthly: <strong className="text-[#8C6D37] text-sm">{plan.formattedMonthly}</strong> / mo
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsPlanModalOpen(true)}
                        className="text-[10px] uppercase tracking-wider text-[#8C6D37] hover:underline font-semibold"
                      >
                        View Schedule & Terms →
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Material Selector for Jewellery with Options (e.g. Cartier Love Bracelet) */}
              {product.jewellerySpecs?.materialOptions && product.jewellerySpecs.materialOptions.length > 1 && (
                <div className="mb-6">
                  <label className="block text-xs uppercase tracking-wider font-semibold text-neutral-800 mb-2">
                    Select Precious Gold Alloy:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {product.jewellerySpecs.materialOptions.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setSelectedMaterial(opt)}
                        className={`py-2 px-3 text-xs border text-center transition-all ${
                          selectedMaterial === opt 
                            ? 'border-[#8C6D37] bg-[#8C6D37]/10 font-semibold text-[#16181A] ring-1 ring-[#8C6D37]' 
                            : 'border-[#EBE7DE] bg-white text-neutral-700 hover:border-neutral-400'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Description */}
              <div className="text-xs text-neutral-700 leading-relaxed font-light mb-6 space-y-2">
                <p>{product.description}</p>
              </div>

              {/* CTAs Section: Priority logic based on value & state */}
              <div className="space-y-3 pt-2">
                {isHighValue ? (
                  // For High-Value / Private Sale pieces (€40,000+ or designated)
                  <div className="space-y-3">
                    <button
                      id="cta-private-consultation-primary"
                      onClick={() => onRequestConsultation(product)}
                      className="w-full bg-[#16181A] hover:bg-[#8C6D37] text-[#FAF8F5] py-4 px-6 text-xs uppercase tracking-[0.2em] font-semibold transition-all flex items-center justify-center gap-3 shadow-lg"
                    >
                      <Sparkles className="w-4 h-4 text-[#8C6D37]" />
                      <span>REQUEST PRIVATE CONSULTATION</span>
                    </button>

                    <div className="text-center text-[11px] text-neutral-500 italic">
                      High horology & bespoke high jewellery acquisitions are accompanied by confidential specialist dossier and private viewing options.
                    </div>
                  </div>
                ) : (
                  // Standard Purchase Flow with WooCommerce quantity & Add to cart
                  <div className="space-y-4">
                    {!isSoldOrReserved ? (
                      <div className="space-y-3">
                        {/* Quantity + Add to cart row (WooCommerce layout) */}
                        <div className="flex flex-col sm:flex-row items-stretch gap-3">
                          {/* WooCommerce Quantity Stepper */}
                          <div className="flex items-center justify-between border border-[#16181A] bg-white px-2 py-2 sm:w-32 flex-shrink-0">
                            <span className="text-[10px] uppercase font-semibold text-neutral-500 sm:hidden">Quantity</span>
                            <div className="flex items-center w-full justify-between sm:justify-center">
                              <button
                                type="button"
                                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                                className="w-8 h-8 flex items-center justify-center text-neutral-600 hover:text-black hover:bg-neutral-100 transition-colors font-mono text-sm"
                                aria-label="Decrease quantity"
                              >
                                -
                              </button>
                              <span className="w-8 text-center text-xs font-mono font-bold text-[#16181A]">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => setQuantity(prev => prev + 1)}
                                className="w-8 h-8 flex items-center justify-center text-neutral-600 hover:text-black hover:bg-neutral-100 transition-colors font-mono text-sm"
                                aria-label="Increase quantity"
                              >
                                +
                              </button>
                            </div>
                          </div>

                          {/* WooCommerce Add to Cart Primary Button */}
                          <button
                            id="cta-add-to-bag"
                            onClick={() => {
                              onAddToBag(product, selectedMaterial, quantity);
                              setAddedNotice(true);
                            }}
                            className="flex-1 bg-[#16181A] hover:bg-[#8C6D37] text-[#FAF8F5] py-3.5 px-5 text-xs uppercase tracking-[0.18em] font-semibold transition-colors flex items-center justify-center gap-2 shadow-sm"
                          >
                            <ShoppingBag className="w-4 h-4 text-[#C5A880]" />
                            <span>ADD TO CART</span>
                          </button>
                        </div>

                        {/* Buy Now Direct Button */}
                        <button
                          id="cta-buy-now"
                          onClick={() => onBuyNow(product, selectedMaterial, quantity)}
                          className="w-full border border-[#8C6D37] hover:bg-[#8C6D37]/10 text-[#8C6D37] py-3 px-4 text-xs uppercase tracking-[0.18em] font-semibold transition-colors flex items-center justify-center gap-2 bg-transparent"
                        >
                          <span>INSTANT CHECKOUT</span>
                          <span>→</span>
                        </button>
                      </div>
                    ) : (
                      <div className="p-3.5 bg-neutral-100 text-neutral-600 text-xs text-center border border-neutral-300">
                        This piece is currently {product.status}. You may submit a sourcing request for an equivalent reference.
                      </div>
                    )}

                    {/* WooCommerce Product Meta block */}
                    <div className="pt-4 border-t border-[#EBE7DE] text-[11px] text-neutral-600 space-y-1.5 font-light">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-neutral-900 uppercase tracking-wider text-[10px]">SKU:</span>
                        <span className="font-mono text-neutral-700">{product.id.toUpperCase()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-neutral-900 uppercase tracking-wider text-[10px]">Category:</span>
                        <span className="text-neutral-700">{product.type === 'watch' ? 'Haute Horlogerie / Collectible Watches' : 'Certified Fine Jewellery'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-neutral-900 uppercase tracking-wider text-[10px]">Tags:</span>
                        <span className="text-neutral-700">Authenticated, Insured European Delivery, 12-Month Guarantee, Maison Provenance</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        onClick={() => onRequestConsultation(product)}
                        className="py-2.5 px-3 text-[11px] uppercase tracking-wider text-neutral-700 hover:text-[#8C6D37] border border-[#EBE7DE] hover:border-[#8C6D37] bg-white transition-colors flex items-center justify-center gap-1.5"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Private Consultation</span>
                      </button>

                      <button
                        onClick={() => onRequestConsultation(product)}
                        className="py-2.5 px-3 text-[11px] uppercase tracking-wider text-neutral-700 hover:text-[#8C6D37] border border-[#EBE7DE] hover:border-[#8C6D37] bg-white transition-colors flex items-center justify-center gap-1.5"
                      >
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>Request More Info</span>
                      </button>
                    </div>

                    {/* Direct WhatsApp Specialist Inquiry */}
                    <div className="pt-2">
                      <WhatsAppClickButton
                        label={`WhatsApp Specialist (${MAISON_CONTACT.phoneDisplay})`}
                        message={`Hello Aurelia & Crown, I am inquiring about the ${product.brand} ${product.name} (Ref: ${product.watchSpecs?.reference || product.id}). Could you confirm current availability and salon viewing options?`}
                        variant="emerald"
                        className="w-full text-[11px] py-2.5"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Structured Specifications & Provenance Tabs */}
            <div className="pt-8 border-t border-[#EBE7DE]">
              <div className="flex border-b border-[#EBE7DE] text-xs font-semibold uppercase tracking-wider">
                <button
                  onClick={() => setActiveTab('specs')}
                  className={`pb-3 pr-4 transition-colors ${
                    activeTab === 'specs' 
                      ? 'text-[#8C6D37] border-b-2 border-[#8C6D37]' 
                      : 'text-neutral-500 hover:text-[#16181A]'
                  }`}
                >
                  Technical Specifications
                </button>
                <button
                  onClick={() => setActiveTab('provenance')}
                  className={`pb-3 px-4 transition-colors ${
                    activeTab === 'provenance' 
                      ? 'text-[#8C6D37] border-b-2 border-[#8C6D37]' 
                      : 'text-neutral-500 hover:text-[#16181A]'
                  }`}
                >
                  Provenance & Box/Papers
                </button>
                <button
                  onClick={() => setActiveTab('shipping')}
                  className={`pb-3 pl-4 transition-colors ${
                    activeTab === 'shipping' 
                      ? 'text-[#8C6D37] border-b-2 border-[#8C6D37]' 
                      : 'text-neutral-500 hover:text-[#16181A]'
                  }`}
                >
                  Insured Transit
                </button>
              </div>

              {/* Tab 1: Specifications */}
              {activeTab === 'specs' && (
                <div className="py-4 text-xs space-y-2.5">
                  <div className="grid grid-cols-2 py-1.5 border-b border-[#EBE7DE]/60">
                    <span className="text-neutral-500">Maison / Brand</span>
                    <span className="font-semibold text-neutral-900">{product.brand}</span>
                  </div>
                  <div className="grid grid-cols-2 py-1.5 border-b border-[#EBE7DE]/60">
                    <span className="text-neutral-500">Model / Designation</span>
                    <span className="font-semibold text-neutral-900">{product.model}</span>
                  </div>

                  {product.watchSpecs && (
                    <>
                      <div className="grid grid-cols-2 py-1.5 border-b border-[#EBE7DE]/60">
                        <span className="text-neutral-500">Reference Number</span>
                        <span className="font-mono text-neutral-900 font-medium">{product.watchSpecs.reference}</span>
                      </div>
                      <div className="grid grid-cols-2 py-1.5 border-b border-[#EBE7DE]/60">
                        <span className="text-neutral-500">Condition Rating</span>
                        <span className="text-neutral-900 font-medium">{product.watchSpecs.condition}</span>
                      </div>
                      <div className="grid grid-cols-2 py-1.5 border-b border-[#EBE7DE]/60">
                        <span className="text-neutral-500">Production Year</span>
                        <span className="text-neutral-900">{product.watchSpecs.year}</span>
                      </div>
                      <div className="grid grid-cols-2 py-1.5 border-b border-[#EBE7DE]/60">
                        <span className="text-neutral-500">Movement Calibre</span>
                        <span className="text-neutral-900">{product.watchSpecs.movement}</span>
                      </div>
                      <div className="grid grid-cols-2 py-1.5 border-b border-[#EBE7DE]/60">
                        <span className="text-neutral-500">Case Material</span>
                        <span className="text-neutral-900">{product.watchSpecs.caseMaterial}</span>
                      </div>
                      <div className="grid grid-cols-2 py-1.5 border-b border-[#EBE7DE]/60">
                        <span className="text-neutral-500">Case Dimensions</span>
                        <span className="text-neutral-900">{product.watchSpecs.caseSize}</span>
                      </div>
                      {product.watchSpecs.dial && (
                        <div className="grid grid-cols-2 py-1.5 border-b border-[#EBE7DE]/60">
                          <span className="text-neutral-500">Dial Specification</span>
                          <span className="text-neutral-900">{product.watchSpecs.dial}</span>
                        </div>
                      )}
                      <div className="grid grid-cols-2 py-1.5 border-b border-[#EBE7DE]/60">
                        <span className="text-neutral-500">Bracelet & Clasp</span>
                        <span className="text-neutral-900">{product.watchSpecs.bracelet}</span>
                      </div>
                    </>
                  )}

                  {product.jewellerySpecs && (
                    <>
                      <div className="grid grid-cols-2 py-1.5 border-b border-[#EBE7DE]/60">
                        <span className="text-neutral-500">Precious Metal Alloy</span>
                        <span className="font-semibold text-neutral-900">{product.jewellerySpecs.material}</span>
                      </div>
                      {product.jewellerySpecs.dimensions && (
                        <div className="grid grid-cols-2 py-1.5 border-b border-[#EBE7DE]/60">
                          <span className="text-neutral-500">Dimensions / Sizing</span>
                          <span className="text-neutral-900">{product.jewellerySpecs.dimensions}</span>
                        </div>
                      )}

                      {/* 4Cs & Gemstone Disclosures */}
                      {product.jewellerySpecs.gemstoneSpecs && (
                        <>
                          <div className="grid grid-cols-2 py-1.5 border-b border-[#EBE7DE]/60">
                            <span className="text-neutral-500">Gemstone Carat Weight</span>
                            <span className="font-semibold text-neutral-900">{product.jewellerySpecs.gemstoneSpecs.carat || 'Documented'}</span>
                          </div>
                          {product.jewellerySpecs.gemstoneSpecs.cut && (
                            <div className="grid grid-cols-2 py-1.5 border-b border-[#EBE7DE]/60">
                              <span className="text-neutral-500">Cut & Shape</span>
                              <span className="text-neutral-900">{product.jewellerySpecs.gemstoneSpecs.cut}</span>
                            </div>
                          )}
                          {product.jewellerySpecs.gemstoneSpecs.colour && (
                            <div className="grid grid-cols-2 py-1.5 border-b border-[#EBE7DE]/60">
                              <span className="text-neutral-500">Colour Grade</span>
                              <span className="text-neutral-900">{product.jewellerySpecs.gemstoneSpecs.colour}</span>
                            </div>
                          )}
                          {product.jewellerySpecs.gemstoneSpecs.clarity && (
                            <div className="grid grid-cols-2 py-1.5 border-b border-[#EBE7DE]/60">
                              <span className="text-neutral-500">Clarity Grade</span>
                              <span className="text-neutral-900">{product.jewellerySpecs.gemstoneSpecs.clarity}</span>
                            </div>
                          )}
                          {product.jewellerySpecs.gemstoneSpecs.origin && (
                            <div className="grid grid-cols-2 py-1.5 border-b border-[#EBE7DE]/60">
                              <span className="text-neutral-500">Documented Origin</span>
                              <span className="text-neutral-900">{product.jewellerySpecs.gemstoneSpecs.origin}</span>
                            </div>
                          )}
                          {product.jewellerySpecs.gemstoneSpecs.certificateLab && (
                            <div className="grid grid-cols-2 py-1.5 border-b border-[#EBE7DE]/60">
                              <span className="text-neutral-500">Laboratory Report</span>
                              <span className="text-[#8C6D37] font-semibold">{product.jewellerySpecs.gemstoneSpecs.certificateLab}</span>
                            </div>
                          )}
                          {product.jewellerySpecs.gemstoneSpecs.treatment && (
                            <div className="grid grid-cols-2 py-1.5 border-b border-[#EBE7DE]/60">
                              <span className="text-neutral-500">Treatment Assessment</span>
                              <span className="text-neutral-900">{product.jewellerySpecs.gemstoneSpecs.treatment}</span>
                            </div>
                          )}
                        </>
                      )}
                    </>
                  )}
                </div>
              )}

              {/* Tab 2: Provenance & Box/Papers */}
              {activeTab === 'provenance' && (
                <div className="py-4 text-xs space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white p-3 border border-[#EBE7DE] flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#8C6D37]" />
                      <div>
                        <span className="block text-[10px] text-neutral-500 uppercase">Original Box</span>
                        <span className="font-semibold text-neutral-900">
                          {product.watchSpecs?.box || product.jewellerySpecs?.box ? 'Included & Inspected' : 'Specification varies by piece'}
                        </span>
                      </div>
                    </div>

                    <div className="bg-white p-3 border border-[#EBE7DE] flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#8C6D37]" />
                      <div>
                        <span className="block text-[10px] text-neutral-500 uppercase">Original Papers / Card</span>
                        <span className="font-semibold text-neutral-900">
                          {product.watchSpecs?.papers || product.jewellerySpecs?.papers ? 'Present & Verified' : 'Specification varies by piece'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-4 border border-[#EBE7DE] space-y-2">
                    <h5 className="font-semibold uppercase tracking-wider text-[11px] text-[#8C6D37]">
                      Provenance Record
                    </h5>
                    <p className="text-neutral-700 leading-relaxed font-light">
                      {product.watchSpecs?.provenanceNotes || product.jewellerySpecs?.provenanceNotes || 'Independently sourced through vetted European collector estates.'}
                    </p>
                    {product.watchSpecs?.certificate && (
                      <div className="text-[11px] text-neutral-600 pt-2 border-t border-[#EBE7DE]">
                        <strong>Documentation:</strong> {product.watchSpecs.certificate}
                      </div>
                    )}
                  </div>

                  <div className="text-[11px] text-neutral-500 italic">
                    Serial numbers are checked against manufacturer databases and police lost-and-stolen registers prior to cataloguing. Serial numbers are concealed in public listings for buyer privacy.
                  </div>
                </div>
              )}

              {/* Tab 3: Insured Shipping */}
              {activeTab === 'shipping' && (
                <div className="py-4 text-xs space-y-3 text-neutral-700 leading-relaxed font-light">
                  <p>
                    <strong>European Express Armoured Transit:</strong> High-value items are dispatched using specialized insured couriers (Ferrari Logistics, Malca-Amit, Brinks, or dedicated DHL Express Insured).
                  </p>
                  <ul className="list-disc pl-4 space-y-1 text-[11px]">
                    <li>Tamper-evident tamper seals applied in vault</li>
                    <li>Full replacement value insurance active throughout transit</li>
                    <li>Adult signature and photo ID required upon delivery</li>
                    <li>Complimentary insured delivery within France, Germany, Italy, Switzerland, UK & EU</li>
                  </ul>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>

      {/* Payment Plan Modal */}
      <PaymentPlanModal
        isOpen={isPlanModalOpen}
        onClose={() => setIsPlanModalOpen(false)}
        product={product}
        currency={currency}
        onSelectPlan={(tenure) => {
          setSelectedPlanTenure(tenure);
          setIsPlanModalOpen(false);
          onBuyNow(product, selectedMaterial);
        }}
      />

      {/* Mobile Sticky Bottom Action Bar for zero-friction conversion */}
      {!isSoldOrReserved && !isHighValue && (
        <div className="md:hidden fixed bottom-0 inset-x-0 bg-[#FAF8F5]/95 backdrop-blur-md border-t border-[#EBE7DE] p-3 z-30 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
          <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
            <div className="min-w-0">
              <div className="text-base font-semibold text-[#16181A] tracking-tight leading-tight">
                {formatPrice(product.priceEUR, currency)}
              </div>
              <div className="text-[10px] text-[#8C6D37] truncate font-medium">
                or {plan.formattedMonthly}/mo (0%)
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={() => onAddToBag(product, selectedMaterial)}
                className="py-2.5 px-3 min-h-[44px] border border-[#16181A] bg-transparent text-[#16181A] hover:bg-[#16181A] hover:text-white transition-colors text-[11px] uppercase tracking-wider font-semibold flex items-center gap-1.5"
                aria-label="Add to Bag"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Bag</span>
              </button>

              <button
                type="button"
                onClick={() => onBuyNow(product, selectedMaterial)}
                className="py-2.5 px-4 min-h-[44px] bg-[#16181A] hover:bg-[#8C6D37] text-white transition-colors text-[11px] uppercase tracking-wider font-semibold flex items-center gap-1.5 shadow-sm"
              >
                <span>Buy Now</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { CartItem, CurrencyCode, ActiveTab } from '../types';
import { formatPrice } from '../utils/currency';
import { calculatePaymentPlan } from '../utils/paymentPlan';
import { EU_COUNTRIES, OTHER_COUNTRIES, ALL_COUNTRIES } from '../data/countries';
import { PaymentPlanModal } from './PaymentPlanModal';
import { 
  Trash2, 
  ShieldCheck, 
  ArrowRight, 
  Truck, 
  Plus, 
  Minus, 
  Sparkles, 
  Lock, 
  Tag, 
  Check, 
  AlertCircle,
  Globe,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { WatermarkedProductImage } from './WatermarkedProductImage';
import { PaymentMethodBadges } from './PaymentMethodBadges';

interface CartPageProps {
  items: CartItem[];
  currency: CurrencyCode;
  onUpdateQuantity: (productId: string, quantity: number, selectedOption?: string) => void;
  onRemoveItem: (productId: string, selectedOption?: string) => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export const CartPage: React.FC<CartPageProps> = ({
  items,
  currency,
  onUpdateQuantity,
  onRemoveItem,
  setActiveTab
}) => {
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  
  // WooCommerce Coupon Code State
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountPercent?: number; discountAmountEUR?: number } | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponSuccess, setCouponSuccess] = useState<string | null>(null);

  // WooCommerce Shipping Calculator State
  const [showShippingCalc, setShowShippingCalc] = useState(false);
  const [shippingCountry, setShippingCountry] = useState('Netherlands');
  const [shippingCity, setShippingCity] = useState('');
  const [shippingPostcode, setShippingPostcode] = useState('');
  const [calcNotice, setCalcNotice] = useState<string | null>(null);

  const subtotalEUR = items.reduce((acc, item) => acc + item.product.priceEUR * item.quantity, 0);

  // Calculate discount
  let discountEUR = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountPercent) {
      discountEUR = subtotalEUR * (appliedCoupon.discountPercent / 100);
    } else if (appliedCoupon.discountAmountEUR) {
      discountEUR = Math.min(subtotalEUR, appliedCoupon.discountAmountEUR);
    }
  }

  const finalTotalEUR = Math.max(0, subtotalEUR - discountEUR);
  const plan12 = calculatePaymentPlan(finalTotalEUR, currency, 12);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    setCouponSuccess(null);

    const cleanCode = couponCode.trim().toUpperCase();
    if (!cleanCode) {
      setCouponError('Please enter a coupon code.');
      return;
    }

    if (cleanCode === 'AURELIA10' || cleanCode === 'ROYAL10') {
      setAppliedCoupon({ code: cleanCode, discountPercent: 10 });
      setCouponSuccess(`Coupon code "${cleanCode}" applied: 10% VIP inaugural discount.`);
      setCouponCode('');
    } else if (cleanCode === 'VIP500' || cleanCode === 'ROYAL500') {
      setAppliedCoupon({ code: cleanCode, discountAmountEUR: 500 });
      setCouponSuccess(`Coupon code "${cleanCode}" applied: €500 European Collector voucher.`);
      setCouponCode('');
    } else if (cleanCode === 'FREESHIP') {
      setAppliedCoupon({ code: cleanCode, discountPercent: 0 });
      setCouponSuccess(`Coupon code "${cleanCode}" applied: Priority Armoured Air Express upgrade.`);
      setCouponCode('');
    } else {
      setCouponError(`Coupon "${cleanCode}" does not exist or has expired.`);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponSuccess(null);
    setCouponError(null);
  };

  const handleUpdateShipping = (e: React.FormEvent) => {
    e.preventDefault();
    setCalcNotice(`Shipping rates updated for ${shippingCountry}${shippingCity ? ` (${shippingCity})` : ''}. Complimentary fully insured transit applied.`);
    setTimeout(() => setCalcNotice(null), 4000);
  };

  if (items.length === 0) {
    return (
      <div className="bg-[#FAF8F5] min-h-screen py-24 sm:py-32">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="w-16 h-16 rounded-full bg-[#EBE7DE]/70 flex items-center justify-center mx-auto mb-6 text-[#8C6D37]">
            <Lock className="w-8 h-8 stroke-[1.5]" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif text-[#16181A] mb-4">Your Cart is Currently Empty</h1>
          <p className="text-neutral-500 mb-8 max-w-md mx-auto text-xs leading-relaxed">
            Before proceeding to checkout, explore our curated vault of authenticated Haute Horlogerie timepieces and certified high jewellery.
          </p>
          <button
            onClick={() => setActiveTab('shop')}
            className="bg-[#16181A] hover:bg-[#8C6D37] text-white px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] transition-colors inline-block shadow-sm"
          >
            Return to Shop
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Breadcrumb / Title */}
        <div className="mb-8 border-b border-[#EBE7DE] pb-5">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#8C6D37] font-semibold block mb-1">
            Maison Cart Review
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif text-[#16181A] tracking-tight">Cart</h1>
        </div>

        {/* WooCommerce Notifications */}
        {couponSuccess && (
          <div className="mb-6 p-4 bg-[#F2F7F2] border border-[#4AB866] text-[#20502A] text-xs flex items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#4AB866] flex-shrink-0" />
              <span>{couponSuccess}</span>
            </div>
            <button
              onClick={handleRemoveCoupon}
              className="text-xs text-neutral-600 hover:text-red-700 underline font-medium"
            >
              [Remove]
            </button>
          </div>
        )}

        {couponError && (
          <div className="mb-6 p-4 bg-red-50 border border-red-300 text-red-900 text-xs flex items-center gap-2 shadow-xs">
            <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
            <span>{couponError}</span>
          </div>
        )}

        {calcNotice && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 text-blue-950 text-xs flex items-center gap-2 shadow-xs">
            <Truck className="w-4 h-4 text-blue-700 flex-shrink-0" />
            <span>{calcNotice}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          
          {/* Left: WooCommerce Cart Table (8 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white border border-[#EBE7DE] shadow-xs overflow-hidden">
              {/* Desktop Table Header */}
              <div className="hidden sm:grid grid-cols-12 gap-4 p-4.5 bg-[#FAF8F5] border-b border-[#EBE7DE] text-[10px] uppercase tracking-widest font-semibold text-neutral-600">
                <div className="col-span-1 text-center">&nbsp;</div>
                <div className="col-span-5">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Subtotal</div>
              </div>
              
              {/* Items Rows */}
              <div className="divide-y divide-[#EBE7DE]">
                {items.map((item, idx) => (
                  <div key={`${item.product.id}-${item.selectedOption || idx}`} className="p-4 sm:p-5 flex flex-col sm:grid sm:grid-cols-12 sm:items-center gap-4 relative">
                    
                    {/* Remove Action (Col 1) */}
                    <div className="col-span-1 hidden sm:flex items-center justify-center">
                      <button
                        onClick={() => onRemoveItem(item.product.id, item.selectedOption)}
                        className="w-6 h-6 rounded-full flex items-center justify-center text-neutral-400 hover:text-red-700 hover:bg-neutral-100 transition-colors font-bold text-sm"
                        title="Remove this item"
                        aria-label="Remove item"
                      >
                        ×
                      </button>
                    </div>

                    {/* Product & Thumbnail (Col 5) */}
                    <div className="col-span-5 flex gap-3.5 items-center">
                      {/* Mobile Remove Button */}
                      <button
                        onClick={() => onRemoveItem(item.product.id, item.selectedOption)}
                        className="p-1 text-neutral-400 hover:text-red-700 sm:hidden absolute top-4 right-4"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="w-18 h-18 sm:w-20 sm:h-20 border border-[#EBE7DE] overflow-hidden flex-shrink-0 bg-[#F5F2EB]">
                        <WatermarkedProductImage
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                          watermarkSize="xs"
                        />
                      </div>
                      <div className="flex flex-col justify-center min-w-0 pr-6 sm:pr-0">
                        <span className="text-[9px] uppercase tracking-[0.2em] font-semibold text-[#8C6D37]">
                          {item.product.brand}
                        </span>
                        <h4 className="text-xs sm:text-sm font-serif font-medium text-[#16181A] truncate hover:text-[#8C6D37] transition-colors cursor-pointer">
                          {item.product.name}
                        </h4>
                        {item.selectedOption && (
                          <span className="text-[11px] text-neutral-500">
                            Option: {item.selectedOption}
                          </span>
                        )}
                        {item.product.watchSpecs?.reference && (
                          <span className="text-[10px] text-neutral-400 font-mono">
                            Ref: {item.product.watchSpecs.reference}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {/* Unit Price (Col 2) */}
                    <div className="col-span-2 sm:text-center text-xs font-mono font-medium text-neutral-800">
                      <span className="sm:hidden text-neutral-500 mr-2">Price:</span>
                      {formatPrice(item.product.priceEUR, currency)}
                    </div>
                    
                    {/* Quantity (Col 2) */}
                    <div className="col-span-2 flex items-center justify-between sm:justify-center">
                      <span className="text-xs text-neutral-500 sm:hidden">Quantity:</span>
                      <div className="flex items-center border border-[#16181A] bg-white">
                        <button 
                          onClick={() => onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1), item.selectedOption)}
                          className="px-2.5 py-1 text-neutral-600 hover:text-black hover:bg-neutral-100 transition-colors text-xs font-semibold"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <input
                          type="number"
                          min="1"
                          max="99"
                          value={item.quantity}
                          onChange={(e) => onUpdateQuantity(item.product.id, Math.max(1, parseInt(e.target.value) || 1), item.selectedOption)}
                          className="w-8 text-center text-xs font-mono font-medium text-[#16181A] focus:outline-none border-x border-[#EBE7DE] py-1"
                        />
                        <button 
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1, item.selectedOption)}
                          className="px-2.5 py-1 text-neutral-600 hover:text-black hover:bg-neutral-100 transition-colors text-xs font-semibold"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    
                    {/* Subtotal (Col 2) */}
                    <div className="col-span-2 flex items-center justify-between sm:justify-end">
                      <span className="text-xs text-neutral-500 sm:hidden">Subtotal:</span>
                      <span className="text-xs sm:text-sm font-semibold text-[#16181A] font-mono">
                        {formatPrice(item.product.priceEUR * item.quantity, currency)}
                      </span>
                    </div>

                  </div>
                ))}
              </div>

              {/* WooCommerce Coupon & Cart Actions Row */}
              <div className="p-4 bg-[#FAF8F5] border-t border-[#EBE7DE] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <form onSubmit={handleApplyCoupon} className="flex items-center gap-2 flex-1 max-w-md">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Coupon code (e.g. ROYAL10)"
                      className="w-full bg-white border border-[#EBE7DE] pl-9 pr-3 py-2 text-xs text-[#16181A] focus:outline-none focus:border-[#8C6D37] uppercase placeholder:normal-case font-mono"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#16181A] hover:bg-[#8C6D37] text-white px-4 py-2 text-xs uppercase tracking-wider font-semibold transition-colors flex-shrink-0"
                  >
                    Apply coupon
                  </button>
                </form>

                <button
                  type="button"
                  onClick={() => {
                    setCalcNotice('Cart updated successfully.');
                    setTimeout(() => setCalcNotice(null), 3000);
                  }}
                  className="bg-white border border-[#EBE7DE] hover:border-neutral-400 text-neutral-700 px-4 py-2 text-xs uppercase tracking-wider font-semibold transition-colors"
                >
                  Update cart
                </button>
              </div>
            </div>
            
            {/* Escrow guarantee footer note */}
            <div className="flex items-center justify-center gap-2 text-[11px] text-neutral-500 font-light">
              <ShieldCheck className="w-4 h-4 text-[#8C6D37]" />
              <span>Protected by European Escrow & Insured Dispatch. 8-Point Authentication Dossier included.</span>
            </div>
          </div>
          
          {/* Right: WooCommerce Cart Totals (4 Cols) */}
          <div className="lg:col-span-4">
            <div className="bg-white border border-[#EBE7DE] shadow-xs p-6 space-y-5">
              <h2 className="text-xl font-serif text-[#16181A] border-b border-[#EBE7DE] pb-3">
                Cart totals
              </h2>
              
              <div className="space-y-4 text-xs">
                {/* Subtotal */}
                <div className="flex justify-between text-neutral-700 border-b border-[#EBE7DE] pb-3.5">
                  <span className="font-semibold uppercase tracking-wider text-[11px]">Subtotal</span>
                  <span className="font-mono font-medium text-[#16181A] text-sm">
                    {formatPrice(subtotalEUR, currency)}
                  </span>
                </div>

                {/* Coupon discount line if applied */}
                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-800 border-b border-[#EBE7DE] pb-3.5">
                    <span className="font-medium">Coupon: {appliedCoupon.code}</span>
                    <span className="font-mono font-semibold">
                      -{formatPrice(discountEUR, currency)}
                    </span>
                  </div>
                )}
                
                {/* Shipping Section & Interactive Calculator */}
                <div className="border-b border-[#EBE7DE] pb-4 space-y-2.5">
                  <div className="flex justify-between items-start text-neutral-700">
                    <span className="font-semibold uppercase tracking-wider text-[11px]">Shipping</span>
                    <div className="text-right space-y-0.5">
                      <span className="text-emerald-800 font-semibold flex items-center justify-end gap-1">
                        <Truck className="w-3.5 h-3.5 text-emerald-700" />
                        Free shipping
                      </span>
                      <span className="text-[10px] text-neutral-500 block">
                        Fully insured European express courier
                      </span>
                    </div>
                  </div>

                  <div className="text-right text-[11px] text-neutral-600">
                    Shipping to <strong>{shippingCountry}</strong>.
                  </div>

                  {/* WooCommerce "Calculate shipping" toggle */}
                  <div>
                    <button
                      type="button"
                      onClick={() => setShowShippingCalc(!showShippingCalc)}
                      className="text-[#8C6D37] hover:underline font-semibold text-[11px] flex items-center justify-end gap-1 w-full"
                    >
                      <span>Calculate shipping</span>
                      {showShippingCalc ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    {showShippingCalc && (
                      <form onSubmit={handleUpdateShipping} className="mt-3 p-3.5 bg-[#FAF8F5] border border-[#EBE7DE] space-y-2.5">
                        <div>
                          <label className="block text-[10px] uppercase tracking-wider text-neutral-600 mb-1">
                            Select EU Country / Region
                          </label>
                          <select
                            value={shippingCountry}
                            onChange={(e) => setShippingCountry(e.target.value)}
                            className="w-full bg-white border border-[#EBE7DE] p-2 text-xs text-[#16181A] focus:outline-none focus:border-[#8C6D37]"
                          >
                            <optgroup label="European Union (EU) Member States">
                              {EU_COUNTRIES.map((c) => (
                                <option key={c.code} value={c.name}>
                                  {c.name} {c.code === 'NL' ? '(HQ)' : ''}
                                </option>
                              ))}
                            </optgroup>
                            <optgroup label="Other European & Global Destinations">
                              {OTHER_COUNTRIES.map((c) => (
                                <option key={c.code} value={c.name}>
                                  {c.name}
                                </option>
                              ))}
                            </optgroup>
                          </select>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={shippingCity}
                            onChange={(e) => setShippingCity(e.target.value)}
                            placeholder="City / Town"
                            className="w-full bg-white border border-[#EBE7DE] p-2 text-xs text-[#16181A] focus:outline-none focus:border-[#8C6D37]"
                          />
                          <input
                            type="text"
                            value={shippingPostcode}
                            onChange={(e) => setShippingPostcode(e.target.value)}
                            placeholder="Postcode / ZIP"
                            className="w-full bg-white border border-[#EBE7DE] p-2 text-xs text-[#16181A] focus:outline-none focus:border-[#8C6D37]"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-[#16181A] hover:bg-[#8C6D37] text-white py-2 text-[10px] uppercase tracking-wider font-semibold transition-colors"
                        >
                          Update Totals
                        </button>
                      </form>
                    )}
                  </div>
                </div>
                
                {/* Total */}
                <div className="flex justify-between items-baseline text-[#16181A] pt-1">
                  <span className="text-base font-serif font-semibold uppercase">Total</span>
                  <span className="text-[#8C6D37] font-sans font-bold text-xl">
                    {formatPrice(finalTotalEUR, currency)}
                  </span>
                </div>
                {currency !== 'EUR' && (
                  <div className="text-[10px] text-neutral-500 font-light flex items-center justify-between">
                    <span>Live ExchangeRate-API rate applied</span>
                    <span className="font-mono">Base: €{Math.round(finalTotalEUR).toLocaleString('de-DE')}</span>
                  </div>
                )}

                {/* Maison 0% Payment Plan Box */}
                <div className="p-3.5 bg-[#8C6D37]/10 border border-[#8C6D37]/35 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#16181A]">
                    <span className="flex items-center gap-1.5 uppercase tracking-wider text-[10px] text-[#8C6D37]">
                      <Sparkles className="w-3.5 h-3.5" />
                      Maison 0% Payment Plan
                    </span>
                    <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 font-bold">
                      0% APR
                    </span>
                  </div>
                  <div className="text-xs text-neutral-800">
                    Split this total into 12 monthly payments of <strong className="text-[#8C6D37]">{plan12.formattedMonthly}</strong> with €0 fees.
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsPlanModalOpen(true)}
                    className="text-[10px] text-[#8C6D37] hover:underline uppercase tracking-wider font-semibold block pt-0.5"
                  >
                    View 3, 6, 12 & 24 Month Schedules →
                  </button>
                </div>
              </div>
              
              {/* Proceed to Checkout CTA */}
              <button
                id="cart-proceed-to-checkout-btn"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  setActiveTab('checkout');
                }}
                className="w-full bg-[#16181A] hover:bg-[#8C6D37] text-white py-4 px-6 text-xs uppercase tracking-widest font-semibold transition-colors flex items-center justify-center gap-2 shadow-md"
              >
                <Lock className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>Proceed to checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Accepted Settlement Badges */}
              <div className="pt-3 border-t border-[#EBE7DE] space-y-2">
                <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block text-center">
                  Accepted: Bank Transfer • USDT • BTC • USDC
                </span>
                <PaymentMethodBadges variant="light" size="sm" className="justify-center" />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Payment Plan Modal */}
      <PaymentPlanModal
        isOpen={isPlanModalOpen}
        onClose={() => setIsPlanModalOpen(false)}
        totalEUR={finalTotalEUR}
        currency={currency}
        onSelectPlan={() => {
          setIsPlanModalOpen(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          setActiveTab('checkout');
        }}
      />
    </div>
  );
};

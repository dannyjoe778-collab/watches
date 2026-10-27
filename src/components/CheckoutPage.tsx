import React, { useState } from 'react';
import { CartItem, CurrencyCode, Order } from '../types';
import { formatPrice } from '../utils/currency';
import { calculatePaymentPlan, PaymentPlanTenure } from '../utils/paymentPlan';
import { EU_COUNTRIES, OTHER_COUNTRIES, ALL_COUNTRIES } from '../data/countries';
import { 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  ArrowLeft, 
  CreditCard, 
  Sparkles, 
  Building2, 
  Smartphone, 
  FileText, 
  Zap, 
  Truck, 
  MapPin, 
  Check, 
  AlertCircle,
  Tag,
  ChevronDown,
  ChevronUp,
  User,
  ShoppingBag
} from 'lucide-react';
import { WatermarkedProductImage } from './WatermarkedProductImage';

interface CheckoutPageProps {
  items: CartItem[];
  currency: CurrencyCode;
  onOrderComplete: (order: Order) => void;
  onBackToCatalogue: () => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  currency,
  onOrderComplete,
  onBackToCatalogue
}) => {
  // WooCommerce Top Notice Accordions
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [showCouponPrompt, setShowCouponPrompt] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountPercent?: number; discountAmountEUR?: number } | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponSuccess, setCouponSuccess] = useState<string | null>(null);

  // Billing Details (WooCommerce standard fields)
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [country, setCountry] = useState('Netherlands');
  const [streetAddress1, setStreetAddress1] = useState('');
  const [streetAddress2, setStreetAddress2] = useState('');
  const [city, setCity] = useState('');
  const [stateProvince, setStateProvince] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [createAccount, setCreateAccount] = useState(false);

  // Ship to different address toggle & state
  const [shipToDifferentAddress, setShipToDifferentAddress] = useState(false);
  const [shipFirstName, setShipFirstName] = useState('');
  const [shipLastName, setShipLastName] = useState('');
  const [shipCountry, setShipCountry] = useState('Netherlands');
  const [shipStreetAddress1, setShipStreetAddress1] = useState('');
  const [shipStreetAddress2, setShipStreetAddress2] = useState('');
  const [shipCity, setShipCity] = useState('');
  const [shipStateProvince, setShipStateProvince] = useState('');
  const [shipPostalCode, setShipPostalCode] = useState('');

  // Shipping Method & Custody Options
  const [shippingMethod, setShippingMethod] = useState<'armoured' | 'netherlands-salon' | 'paris-salon' | 'geneva-salon'>('armoured');
  
  // Payment Gateway
  const [paymentMethod, setPaymentMethod] = useState<'sepa_wire' | 'credit_card' | 'apple_google_pay' | 'private_invoice' | 'payment_plan'>('sepa_wire');
  const [planTenure, setPlanTenure] = useState<PaymentPlanTenure>(12);

  // Credit card mock inputs for realistic checkout validation
  const [ccNumber, setCcNumber] = useState('');
  const [ccExpiry, setCcExpiry] = useState('');
  const [ccCvc, setCcCvc] = useState('');

  // Order notes & Terms acceptance
  const [orderNotes, setOrderNotes] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Processing & Confirmation
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  // Pricing calculations
  const subtotalEUR = items.reduce((acc, i) => acc + i.product.priceEUR * i.quantity, 0);
  
  let discountEUR = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountPercent) {
      discountEUR = subtotalEUR * (appliedCoupon.discountPercent / 100);
    } else if (appliedCoupon.discountAmountEUR) {
      discountEUR = Math.min(subtotalEUR, appliedCoupon.discountAmountEUR);
    }
  }

  const finalTotalEUR = Math.max(0, subtotalEUR - discountEUR);
  const plan = calculatePaymentPlan(finalTotalEUR, currency, planTenure);

  // WooCommerce Fast VIP 1-Click Autofill
  const handleExpressAutofill = () => {
    setFirstName('Willem-Alexander');
    setLastName('van Oranje');
    setCompanyName('Oranje Private Office');
    setCountry('Netherlands');
    setStreetAddress1('Marktstraat 53');
    setStreetAddress2('Private Suite 4B');
    setCity('Uden');
    setStateProvince('North Brabant');
    setPostalCode('5401 GG');
    setPhone('');
    setEmail('sales@aureliaandcrown.com');
    setValidationError(null);
  };

  // WooCommerce French VIP Autofill
  const handleFrenchVIPAutofill = () => {
    setFirstName('Jean-Philippe');
    setLastName('de Montmirail');
    setCompanyName('Montmirail Patrimoine');
    setCountry('France');
    setStreetAddress1('14 Place Vendôme');
    setStreetAddress2('Hôtel d’Évreux');
    setCity('Paris');
    setStateProvince('Île-de-France');
    setPostalCode('75001');
    setPhone('');
    setEmail('jp.montmirail@haute-horlogerie.fr');
    setValidationError(null);
  };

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
    } else {
      setCouponError(`Coupon "${cleanCode}" does not exist or has expired.`);
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    // Validate Required Billing Fields
    if (!firstName.trim() || !lastName.trim()) {
      setValidationError('Please provide both your First Name and Last Name.');
      return;
    }
    if (!streetAddress1.trim()) {
      setValidationError('Please provide your Street Address.');
      return;
    }
    if (!city.trim()) {
      setValidationError('Please provide your Town / City.');
      return;
    }
    if (!postalCode.trim()) {
      setValidationError('Please provide your Postcode / ZIP.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setValidationError('Please provide a valid Email Address for your order receipt and tracking dossier.');
      return;
    }
    if (!phone.trim()) {
      setValidationError('Please provide a Phone Number for secure courier handover authorization.');
      return;
    }
    if (!agreeTerms) {
      setValidationError('You must read and agree to the website terms and conditions to place your order.');
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      const orderId = `AC-${Math.floor(100000 + Math.random() * 900000)}`;
      const fullName = `${firstName} ${lastName}`.trim();
      
      const getPaymentLabel = () => {
        switch (paymentMethod) {
          case 'payment_plan': return `Maison 0% Flexible Payment Plan (${planTenure} Months)`;
          case 'sepa_wire': return 'Direct Bank Transfer (SEPA Instant Escrow)';
          case 'credit_card': return '3D-Secure Credit Card Settlement (Stripe/WooCommerce)';
          case 'apple_google_pay': return 'Apple Pay / Google Pay Instant Settlement';
          case 'private_invoice': return 'Private Client Invoiced Protocol';
        }
      };

      const finalAddress = shipToDifferentAddress && shipStreetAddress1
        ? `${shipStreetAddress1}${shipStreetAddress2 ? `, ${shipStreetAddress2}` : ''}`
        : `${streetAddress1}${streetAddress2 ? `, ${streetAddress2}` : ''}`;

      const finalCity = shipToDifferentAddress && shipCity ? shipCity : city;
      const finalCountry = shipToDifferentAddress && shipCountry ? shipCountry : country;
      const finalPostalCode = shipToDifferentAddress && shipPostalCode ? shipPostalCode : postalCode;

      const newOrder: Order = {
        id: orderId,
        items: [...items],
        totalAmountEUR: finalTotalEUR,
        currency,
        status: 'Pending Verification',
        createdAt: new Date().toISOString(),
        customer: {
          fullName,
          email,
          phone,
          address: shippingMethod === 'armoured' ? finalAddress : `Salon Handover: ${shippingMethod}`,
          city: shippingMethod === 'armoured' ? finalCity : 'Paris / Geneva / Netherlands Salon',
          country: shippingMethod === 'armoured' ? finalCountry : 'European Union',
          postalCode: shippingMethod === 'armoured' ? finalPostalCode : '5401 GG',
        },
        paymentMethod: getPaymentLabel(),
        paymentPlan: paymentMethod === 'payment_plan' ? {
          tenureMonths: planTenure,
          monthlyAmountEUR: plan.monthlyEUR,
          dueTodayEUR: plan.dueTodayEUR,
          interestRate: 0,
        } : undefined,
        notes: orderNotes
      };

      setCompletedOrder(newOrder);
      setIsProcessing(false);
      onOrderComplete(newOrder);
    }, 1200);
  };

  // WooCommerce "Order Received" Thank You Page View
  if (completedOrder) {
    return (
      <div className="bg-[#FAF8F5] min-h-screen py-12 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          {/* WooCommerce Green Success Banner */}
          <div className="bg-[#F2F7F2] border-t-4 border-[#4AB866] p-5 mb-8 shadow-xs border border-[#EBE7DE]">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-[#4AB866] flex-shrink-0" />
              <p className="text-sm font-medium text-[#20502A]">
                Thank you. Your order has been received.
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#EBE7DE] p-6 sm:p-10 shadow-xs space-y-8">
            
            {/* WooCommerce Order Meta Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-[#FAF8F5] border border-[#EBE7DE] text-xs">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block">Order number:</span>
                <strong className="font-mono text-neutral-900 text-sm">{completedOrder.id}</strong>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block">Date:</span>
                <strong className="text-neutral-900">{new Date(completedOrder.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</strong>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block">Total:</span>
                <strong className="text-[#8C6D37] font-bold text-sm">{formatPrice(completedOrder.totalAmountEUR, completedOrder.currency)}</strong>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block">Payment method:</span>
                <strong className="text-neutral-900 line-clamp-1">{completedOrder.paymentMethod}</strong>
              </div>
            </div>

            {/* SEPA Bank Details if selected */}
            {paymentMethod === 'sepa_wire' && (
              <div className="space-y-4 pt-2">
                <h3 className="text-base font-serif font-semibold text-[#16181A]">Our Bank Details</h3>
                <div className="bg-[#FAF8F5] border border-[#EBE7DE] p-5 space-y-3 text-xs">
                  <p className="text-neutral-700 leading-relaxed font-light">
                    Please transfer the invoice total directly to our Dutch escrow banking account. Use your <strong>Order Reference #{completedOrder.id}</strong> as the payment reference. Your order will not be shipped until the funds have cleared in our account.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-mono">
                    <div className="p-3 bg-white border border-[#EBE7DE]">
                      <span className="text-[10px] text-neutral-500 uppercase block font-sans">Account name:</span>
                      <strong>AURELIA & CROWN B.V.</strong>
                    </div>
                    <div className="p-3 bg-white border border-[#EBE7DE]">
                      <span className="text-[10px] text-neutral-500 uppercase block font-sans">Bank:</span>
                      <strong>ING Bank N.V. (Netherlands)</strong>
                    </div>
                    <div className="p-3 bg-white border border-[#EBE7DE]">
                      <span className="text-[10px] text-neutral-500 uppercase block font-sans">IBAN:</span>
                      <strong>NL82 INGB 0001 2345 67</strong>
                    </div>
                    <div className="p-3 bg-white border border-[#EBE7DE]">
                      <span className="text-[10px] text-neutral-500 uppercase block font-sans">BIC / SWIFT:</span>
                      <strong>INGBNL2A</strong>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Payment Plan Summary if selected */}
            {paymentMethod === 'payment_plan' && completedOrder.paymentPlan && (
              <div className="p-5 bg-[#16181A] text-[#FAF8F5] border border-[#8C6D37]/40 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A880] font-semibold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Maison 0% Installment Agreement Activated
                  </span>
                  <span className="text-[9px] bg-emerald-900 text-emerald-200 border border-emerald-500/50 px-2 py-0.5 font-mono uppercase">
                    0% APR Fixed
                  </span>
                </div>
                <p className="text-xs text-neutral-300 font-light leading-relaxed">
                  Initial allocation payment of <strong>{formatPrice(completedOrder.paymentPlan.dueTodayEUR, completedOrder.currency)}</strong> logged. The remaining {completedOrder.paymentPlan.tenureMonths - 1} monthly installments of <strong>{formatPrice(completedOrder.paymentPlan.monthlyAmountEUR, completedOrder.currency)}</strong> are scheduled with €0 finance charges.
                </p>
              </div>
            )}

            {/* WooCommerce Order details table */}
            <div className="space-y-4">
              <h3 className="text-base font-serif font-semibold text-[#16181A]">Order details</h3>
              <div className="border border-[#EBE7DE] overflow-hidden text-xs">
                <div className="grid grid-cols-12 p-3 bg-[#FAF8F5] border-b border-[#EBE7DE] font-semibold text-neutral-600 uppercase tracking-wider text-[10px]">
                  <div className="col-span-8">Product</div>
                  <div className="col-span-4 text-right">Total</div>
                </div>
                
                <div className="divide-y divide-[#EBE7DE]">
                  {completedOrder.items.map((item, idx) => (
                    <div key={idx} className="grid grid-cols-12 p-4 items-center">
                      <div className="col-span-8 flex items-center gap-3">
                        <div className="w-12 h-12 border border-[#EBE7DE] overflow-hidden flex-shrink-0">
                          <WatermarkedProductImage
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                            watermarkSize="xs"
                          />
                        </div>
                        <div>
                          <div className="font-medium text-neutral-900">
                            {item.product.brand} {item.product.name} <strong className="font-mono text-neutral-600">× {item.quantity}</strong>
                          </div>
                          {item.selectedOption && (
                            <span className="text-[11px] text-neutral-500 block">Option: {item.selectedOption}</span>
                          )}
                          {item.product.watchSpecs?.reference && (
                            <span className="text-[10px] text-neutral-400 font-mono block">Ref: {item.product.watchSpecs.reference}</span>
                          )}
                        </div>
                      </div>
                      <div className="col-span-4 text-right font-mono font-medium text-neutral-900">
                        {formatPrice(item.product.priceEUR * item.quantity, completedOrder.currency)}
                      </div>
                    </div>
                  ))}

                  {/* Subtotal Row */}
                  <div className="grid grid-cols-12 p-3.5 bg-neutral-50/50">
                    <div className="col-span-8 font-semibold text-neutral-700">Subtotal:</div>
                    <div className="col-span-4 text-right font-mono font-semibold text-neutral-900">
                      {formatPrice(subtotalEUR, completedOrder.currency)}
                    </div>
                  </div>

                  {/* Discount if applied */}
                  {discountEUR > 0 && (
                    <div className="grid grid-cols-12 p-3.5 bg-emerald-50/50 text-emerald-800">
                      <div className="col-span-8 font-medium">Coupon Discount:</div>
                      <div className="col-span-4 text-right font-mono font-bold">
                        -{formatPrice(discountEUR, completedOrder.currency)}
                      </div>
                    </div>
                  )}

                  {/* Shipping */}
                  <div className="grid grid-cols-12 p-3.5">
                    <div className="col-span-8 font-semibold text-neutral-700">Shipping:</div>
                    <div className="col-span-4 text-right text-emerald-800 font-medium">
                      Free shipping (Insured European Express)
                    </div>
                  </div>

                  {/* Payment method */}
                  <div className="grid grid-cols-12 p-3.5">
                    <div className="col-span-8 font-semibold text-neutral-700">Payment method:</div>
                    <div className="col-span-4 text-right text-neutral-800">
                      {completedOrder.paymentMethod}
                    </div>
                  </div>

                  {/* Total */}
                  <div className="grid grid-cols-12 p-4 bg-[#FAF8F5] text-sm">
                    <div className="col-span-8 font-serif font-bold text-neutral-900">Total:</div>
                    <div className="col-span-4 text-right font-bold text-[#8C6D37]">
                      {formatPrice(completedOrder.totalAmountEUR, completedOrder.currency)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Customer Addresses (Billing and Shipping cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="p-5 border border-[#EBE7DE] bg-white space-y-2">
                <h4 className="text-xs uppercase tracking-widest font-semibold text-neutral-900 pb-2 border-b border-[#EBE7DE]">
                  Billing address
                </h4>
                <address className="not-italic text-xs text-neutral-600 leading-relaxed font-light space-y-1">
                  <p className="font-semibold text-neutral-900">{completedOrder.customer.fullName}</p>
                  {companyName && <p>{companyName}</p>}
                  <p>{streetAddress1}</p>
                  {streetAddress2 && <p>{streetAddress2}</p>}
                  <p>{postalCode} {city}</p>
                  {stateProvince && <p>{stateProvince}</p>}
                  <p className="font-medium text-neutral-800">{country}</p>
                  <p className="pt-2 text-[11px] font-mono text-neutral-500">{phone}</p>
                  <p className="text-[11px] font-mono text-neutral-500">{email}</p>
                </address>
              </div>

              <div className="p-5 border border-[#EBE7DE] bg-white space-y-2">
                <h4 className="text-xs uppercase tracking-widest font-semibold text-neutral-900 pb-2 border-b border-[#EBE7DE]">
                  Shipping address
                </h4>
                <address className="not-italic text-xs text-neutral-600 leading-relaxed font-light space-y-1">
                  <p className="font-semibold text-neutral-900">{completedOrder.customer.fullName}</p>
                  <p>{completedOrder.customer.address}</p>
                  <p>{completedOrder.customer.postalCode} {completedOrder.customer.city}</p>
                  <p className="font-medium text-neutral-800">{completedOrder.customer.country}</p>
                  <div className="pt-2 text-[11px] text-emerald-800 flex items-center gap-1.5 font-medium">
                    <Truck className="w-3.5 h-3.5" />
                    <span>Armoured Courier Escort Included</span>
                  </div>
                </address>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-[#EBE7DE] flex justify-center">
              <button
                onClick={onBackToCatalogue}
                className="bg-[#16181A] hover:bg-[#8C6D37] text-white px-8 py-3.5 text-xs uppercase tracking-widest font-semibold transition-colors"
              >
                Return to Catalogue
              </button>
            </div>

          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Back Nav */}
        <div className="mb-6 flex items-center justify-between border-b border-[#EBE7DE] pb-4">
          <button
            onClick={onBackToCatalogue}
            className="flex items-center gap-2 text-xs uppercase tracking-wider text-neutral-600 hover:text-[#8C6D37] transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Shopping Bag / Catalogue</span>
          </button>

          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#8C6D37]">
            WooCommerce Checkout Protocol
          </span>
        </div>

        {/* WooCommerce Accordion Notices: Login & Coupon Prompts */}
        <div className="space-y-3 mb-8">
          
          {/* Returning customer login toggle */}
          <div className="bg-[#FAF8F5] border border-[#EBE7DE] text-xs">
            <div className="p-3.5 flex items-center justify-between text-neutral-700 bg-white">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#8C6D37]" />
                <span>Returning client or VIP patron?</span>
              </div>
              <button
                type="button"
                onClick={() => setShowLoginPrompt(!showLoginPrompt)}
                className="text-[#8C6D37] hover:underline font-semibold"
              >
                Click here to login / autofill credentials
              </button>
            </div>

            {showLoginPrompt && (
              <div className="p-5 border-t border-[#EBE7DE] bg-[#FAF8F5] space-y-3">
                <p className="text-xs text-neutral-600 font-light">
                  If you have shopped with us before or hold an accredited VIP collector profile, enter your details below or select a 1-click European profile.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleExpressAutofill}
                    className="bg-[#16181A] hover:bg-[#8C6D37] text-white px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-2"
                  >
                    <Zap className="w-3.5 h-3.5 text-[#C5A880]" />
                    <span>Autofill Dutch HQ Address (Uden, NL)</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleFrenchVIPAutofill}
                    className="bg-white hover:bg-neutral-100 text-neutral-800 border border-[#EBE7DE] px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <span>Autofill French Collector (Paris, FR)</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Have a coupon toggle */}
          <div className="bg-[#FAF8F5] border border-[#EBE7DE] text-xs">
            <div className="p-3.5 flex items-center justify-between text-neutral-700 bg-white">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-[#8C6D37]" />
                <span>Have a promotional voucher or concierge coupon?</span>
              </div>
              <button
                type="button"
                onClick={() => setShowCouponPrompt(!showCouponPrompt)}
                className="text-[#8C6D37] hover:underline font-semibold"
              >
                Click here to enter your code
              </button>
            </div>

            {showCouponPrompt && (
              <div className="p-5 border-t border-[#EBE7DE] bg-[#FAF8F5]">
                <form onSubmit={handleApplyCoupon} className="flex flex-col sm:flex-row items-stretch gap-2 max-w-md">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Coupon code (e.g. ROYAL10)"
                    className="flex-1 bg-white border border-[#EBE7DE] px-3.5 py-2 text-xs text-[#16181A] focus:outline-none focus:border-[#8C6D37] uppercase font-mono"
                  />
                  <button
                    type="submit"
                    className="bg-[#16181A] hover:bg-[#8C6D37] text-white px-5 py-2 text-xs uppercase tracking-wider font-semibold transition-colors flex-shrink-0"
                  >
                    Apply coupon
                  </button>
                </form>
                {couponSuccess && (
                  <p className="mt-2 text-xs text-emerald-700 font-medium">{couponSuccess}</p>
                )}
                {couponError && (
                  <p className="mt-2 text-xs text-red-700 font-medium">{couponError}</p>
                )}
              </div>
            )}
          </div>

        </div>

        {/* Validation Error Banner */}
        {validationError && (
          <div className="mb-8 p-4 bg-red-50 border-l-4 border-red-600 text-red-900 text-xs flex items-center gap-3 shadow-xs">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Main 2-Column WooCommerce Checkout Form */}
        <form onSubmit={handlePlaceOrder}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            
            {/* Left Column (7 Cols): Billing Details & Shipping */}
            <div className="lg:col-span-7 space-y-8">
              
              <div className="bg-white border border-[#EBE7DE] p-6 sm:p-8 shadow-xs space-y-6">
                <h2 className="text-xl font-serif text-[#16181A] border-b border-[#EBE7DE] pb-3">
                  Billing details
                </h2>

                <div className="space-y-4">
                  
                  {/* First Name & Last Name (2 Cols) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-700 mb-1">
                        First name <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="e.g. Willem-Alexander"
                        className="w-full bg-[#FAF8F5] border border-[#EBE7DE] focus:bg-white focus:border-[#8C6D37] p-3 text-xs text-[#16181A] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-700 mb-1">
                        Last name <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="e.g. van Oranje"
                        className="w-full bg-[#FAF8F5] border border-[#EBE7DE] focus:bg-white focus:border-[#8C6D37] p-3 text-xs text-[#16181A] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Company name (optional) */}
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-700 mb-1">
                      Company name <span className="text-neutral-400 font-normal normal-case">(optional)</span>
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g. Family Office / Private Holding"
                      className="w-full bg-[#FAF8F5] border border-[#EBE7DE] focus:bg-white focus:border-[#8C6D37] p-3 text-xs text-[#16181A] focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Country / Region Selector (Full EU list) */}
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-700 mb-1">
                      Country / Region <span className="text-red-600">*</span>
                    </label>
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full bg-[#FAF8F5] border border-[#EBE7DE] focus:bg-white focus:border-[#8C6D37] p-3 text-xs text-[#16181A] focus:outline-none transition-colors"
                    >
                      <optgroup label="European Union (EU) Member States — Free Insured Transit">
                        {EU_COUNTRIES.map((c) => (
                          <option key={c.code} value={c.name}>
                            {c.name} {c.code === 'NL' ? '(Maison Headquarters & Dutch Vault)' : ''}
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
                    <p className="mt-1 text-[10px] text-neutral-500">
                      We provide duty-free intra-community European Union delivery with full Lloyd&apos;s insurance cover.
                    </p>
                  </div>

                  {/* Street Address */}
                  <div className="space-y-2">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-700">
                      Street address <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={streetAddress1}
                      onChange={(e) => setStreetAddress1(e.target.value)}
                      placeholder="House number and street name (e.g. Marktstraat 53)"
                      className="w-full bg-[#FAF8F5] border border-[#EBE7DE] focus:bg-white focus:border-[#8C6D37] p-3 text-xs text-[#16181A] focus:outline-none transition-colors"
                    />
                    <input
                      type="text"
                      value={streetAddress2}
                      onChange={(e) => setStreetAddress2(e.target.value)}
                      placeholder="Apartment, suite, unit, floor, etc. (optional)"
                      className="w-full bg-[#FAF8F5] border border-[#EBE7DE] focus:bg-white focus:border-[#8C6D37] p-3 text-xs text-[#16181A] focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Town / City & State / Province & Postcode (3 Cols) */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-700 mb-1">
                        Town / City <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. Uden"
                        className="w-full bg-[#FAF8F5] border border-[#EBE7DE] focus:bg-white focus:border-[#8C6D37] p-3 text-xs text-[#16181A] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-700 mb-1">
                        State / County / Region
                      </label>
                      <input
                        type="text"
                        value={stateProvince}
                        onChange={(e) => setStateProvince(e.target.value)}
                        placeholder="e.g. North Brabant"
                        className="w-full bg-[#FAF8F5] border border-[#EBE7DE] focus:bg-white focus:border-[#8C6D37] p-3 text-xs text-[#16181A] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-700 mb-1">
                        Postcode / ZIP <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder="e.g. 5401 GG"
                        className="w-full bg-[#FAF8F5] border border-[#EBE7DE] focus:bg-white focus:border-[#8C6D37] p-3 text-xs text-[#16181A] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Phone & Email Address (2 Cols) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-700 mb-1">
                        Phone <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Country code & number"
                        className="w-full bg-[#FAF8F5] border border-[#EBE7DE] focus:bg-white focus:border-[#8C6D37] p-3 text-xs text-[#16181A] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-700 mb-1">
                        Email address <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. sales@aureliaandcrown.com"
                        className="w-full bg-[#FAF8F5] border border-[#EBE7DE] focus:bg-white focus:border-[#8C6D37] p-3 text-xs text-[#16181A] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* WooCommerce Create an Account Checkbox */}
                  <div className="pt-2">
                    <label className="flex items-center gap-2.5 text-xs text-neutral-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={createAccount}
                        onChange={(e) => setCreateAccount(e.target.checked)}
                        className="w-4 h-4 text-[#8C6D37] border-neutral-300 rounded focus:ring-[#8C6D37]"
                      />
                      <span>Create a permanent Maison Client Vault account?</span>
                    </label>
                  </div>

                </div>
              </div>

              {/* WooCommerce Ship to a Different Address Toggle */}
              <div className="bg-white border border-[#EBE7DE] p-6 sm:p-8 shadow-xs space-y-6">
                <div>
                  <label className="flex items-center gap-2.5 text-sm font-serif font-semibold text-[#16181A] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={shipToDifferentAddress}
                      onChange={(e) => setShipToDifferentAddress(e.target.checked)}
                      className="w-4 h-4 text-[#8C6D37] border-neutral-300 rounded focus:ring-[#8C6D37]"
                    />
                    <span>Ship to a different address?</span>
                  </label>
                </div>

                {shipToDifferentAddress && (
                  <div className="space-y-4 pt-2 border-t border-[#EBE7DE]">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-700 mb-1">
                          Recipient First name
                        </label>
                        <input
                          type="text"
                          value={shipFirstName}
                          onChange={(e) => setShipFirstName(e.target.value)}
                          className="w-full bg-[#FAF8F5] border border-[#EBE7DE] p-3 text-xs text-[#16181A] focus:outline-none focus:border-[#8C6D37]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-700 mb-1">
                          Recipient Last name
                        </label>
                        <input
                          type="text"
                          value={shipLastName}
                          onChange={(e) => setShipLastName(e.target.value)}
                          className="w-full bg-[#FAF8F5] border border-[#EBE7DE] p-3 text-xs text-[#16181A] focus:outline-none focus:border-[#8C6D37]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-700 mb-1">
                        Destination Country / Region
                      </label>
                      <select
                        value={shipCountry}
                        onChange={(e) => setShipCountry(e.target.value)}
                        className="w-full bg-[#FAF8F5] border border-[#EBE7DE] p-3 text-xs text-[#16181A] focus:outline-none focus:border-[#8C6D37]"
                      >
                        <optgroup label="European Union (EU) Member States">
                          {EU_COUNTRIES.map((c) => (
                            <option key={c.code} value={c.name}>
                              {c.name}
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

                    <div className="space-y-2">
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-700">
                        Shipping Street address
                      </label>
                      <input
                        type="text"
                        value={shipStreetAddress1}
                        onChange={(e) => setShipStreetAddress1(e.target.value)}
                        placeholder="House number and street name"
                        className="w-full bg-[#FAF8F5] border border-[#EBE7DE] p-3 text-xs text-[#16181A] focus:outline-none focus:border-[#8C6D37]"
                      />
                      <input
                        type="text"
                        value={shipStreetAddress2}
                        onChange={(e) => setShipStreetAddress2(e.target.value)}
                        placeholder="Apartment, suite, unit, etc."
                        className="w-full bg-[#FAF8F5] border border-[#EBE7DE] p-3 text-xs text-[#16181A] focus:outline-none focus:border-[#8C6D37]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-700 mb-1">
                          Town / City
                        </label>
                        <input
                          type="text"
                          value={shipCity}
                          onChange={(e) => setShipCity(e.target.value)}
                          className="w-full bg-[#FAF8F5] border border-[#EBE7DE] p-3 text-xs text-[#16181A] focus:outline-none focus:border-[#8C6D37]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-700 mb-1">
                          State / County
                        </label>
                        <input
                          type="text"
                          value={shipStateProvince}
                          onChange={(e) => setShipStateProvince(e.target.value)}
                          className="w-full bg-[#FAF8F5] border border-[#EBE7DE] p-3 text-xs text-[#16181A] focus:outline-none focus:border-[#8C6D37]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-700 mb-1">
                          Postcode / ZIP
                        </label>
                        <input
                          type="text"
                          value={shipPostalCode}
                          onChange={(e) => setShipPostalCode(e.target.value)}
                          className="w-full bg-[#FAF8F5] border border-[#EBE7DE] p-3 text-xs text-[#16181A] focus:outline-none focus:border-[#8C6D37]"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Order Notes */}
                <div className="pt-2">
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-700 mb-1">
                    Order notes <span className="text-neutral-400 font-normal normal-case">(optional)</span>
                  </label>
                  <textarea
                    rows={3}
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="Notes about your order, e.g. special delivery instructions or preferred handover date."
                    className="w-full bg-[#FAF8F5] border border-[#EBE7DE] focus:bg-white focus:border-[#8C6D37] p-3 text-xs text-[#16181A] focus:outline-none transition-colors"
                  />
                </div>
              </div>

            </div>

            {/* Right Column (5 Cols): Your Order & Payment Gateway */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#EBE7DE] p-6 sm:p-8 shadow-xs space-y-6">
                <h3 className="text-xl font-serif text-[#16181A] border-b border-[#EBE7DE] pb-3">
                  Your order
                </h3>

                {/* WooCommerce "Your Order" Review Table */}
                <div className="border border-[#EBE7DE] overflow-hidden text-xs">
                  <div className="grid grid-cols-12 p-3 bg-[#FAF8F5] border-b border-[#EBE7DE] font-semibold text-neutral-600 uppercase tracking-wider text-[10px]">
                    <div className="col-span-8">Product</div>
                    <div className="col-span-4 text-right">Subtotal</div>
                  </div>

                  <div className="divide-y divide-[#EBE7DE]">
                    {items.map((item, idx) => (
                      <div key={idx} className="grid grid-cols-12 p-3.5 items-center">
                        <div className="col-span-8 pr-2">
                          <span className="font-medium text-neutral-900 block leading-tight">
                            {item.product.brand} {item.product.name}
                          </span>
                          <span className="text-neutral-500 font-mono text-[11px]">
                            &nbsp;× {item.quantity}
                          </span>
                          {item.selectedOption && (
                            <span className="text-[10px] text-neutral-400 block">
                              Option: {item.selectedOption}
                            </span>
                          )}
                        </div>
                        <div className="col-span-4 text-right font-mono font-medium text-neutral-900">
                          {formatPrice(item.product.priceEUR * item.quantity, currency)}
                        </div>
                      </div>
                    ))}

                    {/* Subtotal */}
                    <div className="grid grid-cols-12 p-3.5 bg-neutral-50/50">
                      <div className="col-span-8 font-semibold text-neutral-700">Subtotal</div>
                      <div className="col-span-4 text-right font-mono font-semibold text-neutral-900">
                        {formatPrice(subtotalEUR, currency)}
                      </div>
                    </div>

                    {/* Coupon Discount Row if applied */}
                    {appliedCoupon && (
                      <div className="grid grid-cols-12 p-3.5 bg-emerald-50/50 text-emerald-800">
                        <div className="col-span-8 font-medium">Coupon: {appliedCoupon.code}</div>
                        <div className="col-span-4 text-right font-mono font-bold">
                          -{formatPrice(discountEUR, currency)}
                        </div>
                      </div>
                    )}

                    {/* Shipping Options */}
                    <div className="p-3.5 space-y-2 border-b border-[#EBE7DE]">
                      <span className="font-semibold text-neutral-700 block uppercase tracking-wider text-[10px]">
                        Shipping & Custody
                      </span>
                      <div className="space-y-2 text-xs">
                        <label className="flex items-start gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="shippingMethod"
                            checked={shippingMethod === 'armoured'}
                            onChange={() => setShippingMethod('armoured')}
                            className="mt-0.5 text-[#8C6D37] focus:ring-[#8C6D37]"
                          />
                          <div>
                            <span className="font-semibold text-neutral-900">Free shipping:</span>{' '}
                            <span className="text-neutral-600">Insured European Express Courier</span>
                          </div>
                        </label>

                        <label className="flex items-start gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="shippingMethod"
                            checked={shippingMethod === 'netherlands-salon'}
                            onChange={() => setShippingMethod('netherlands-salon')}
                            className="mt-0.5 text-[#8C6D37] focus:ring-[#8C6D37]"
                          />
                          <div>
                            <span className="font-semibold text-neutral-900">Maison Collection:</span>{' '}
                            <span className="text-neutral-600">Marktstraat 53, Uden (Netherlands HQ)</span>
                          </div>
                        </label>

                        <label className="flex items-start gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="shippingMethod"
                            checked={shippingMethod === 'paris-salon'}
                            onChange={() => setShippingMethod('paris-salon')}
                            className="mt-0.5 text-[#8C6D37] focus:ring-[#8C6D37]"
                          />
                          <div>
                            <span className="font-semibold text-neutral-900">Private Salon:</span>{' '}
                            <span className="text-neutral-600">Place Vendôme, Paris / Geneva</span>
                          </div>
                        </label>
                      </div>
                    </div>

                    {/* Total Row */}
                    <div className="grid grid-cols-12 p-4 bg-[#FAF8F5] text-sm items-baseline">
                      <div className="col-span-8 font-serif font-bold text-neutral-900 uppercase">Total</div>
                      <div className="col-span-4 text-right font-bold text-[#8C6D37] text-lg font-sans">
                        {formatPrice(finalTotalEUR, currency)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* WooCommerce Payment Gateways */}
                <div className="space-y-3 pt-2">
                  
                  {/* Gateway 1: Direct Bank Transfer (SEPA) */}
                  <div className={`border transition-all ${paymentMethod === 'sepa_wire' ? 'border-[#8C6D37] bg-[#FAF8F5]' : 'border-[#EBE7DE] bg-white'}`}>
                    <label className="p-3.5 flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="sepa_wire"
                          checked={paymentMethod === 'sepa_wire'}
                          onChange={() => setPaymentMethod('sepa_wire')}
                          className="text-[#8C6D37] focus:ring-[#8C6D37]"
                        />
                        <span className="text-xs font-semibold text-neutral-900">
                          Direct bank transfer (SEPA Escrow)
                        </span>
                      </div>
                      <Building2 className="w-4 h-4 text-neutral-500" />
                    </label>

                    {paymentMethod === 'sepa_wire' && (
                      <div className="p-3.5 bg-white border-t border-[#EBE7DE] text-[11px] text-neutral-600 leading-relaxed font-light space-y-1.5">
                        <p>
                          Make your payment directly into our Dutch bank account. Please use your Order ID as the payment reference. Your order will be shipped after the funds have cleared.
                        </p>
                        <div className="font-mono text-[10px] text-neutral-800 pt-1">
                          ING Bank N.V. • IBAN: NL82 INGB 0001 2345 67
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Gateway 2: Maison 0% Flexible Payment Plan */}
                  <div className={`border transition-all ${paymentMethod === 'payment_plan' ? 'border-[#8C6D37] bg-[#FAF8F5]' : 'border-[#EBE7DE] bg-white'}`}>
                    <label className="p-3.5 flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="payment_plan"
                          checked={paymentMethod === 'payment_plan'}
                          onChange={() => setPaymentMethod('payment_plan')}
                          className="text-[#8C6D37] focus:ring-[#8C6D37]"
                        />
                        <span className="text-xs font-semibold text-neutral-900 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-[#8C6D37]" />
                          Maison 0% Flexible Payment Plan
                        </span>
                      </div>
                      <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5">
                        0% APR
                      </span>
                    </label>

                    {paymentMethod === 'payment_plan' && (
                      <div className="p-4 bg-white border-t border-[#EBE7DE] space-y-3">
                        <div className="text-[11px] text-neutral-600 font-light">
                          Select installment tenure with zero interest, zero fees, and transparent monthly allocation:
                        </div>
                        <div className="grid grid-cols-4 gap-1.5">
                          {([3, 6, 12, 24] as PaymentPlanTenure[]).map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => setPlanTenure(t)}
                              className={`py-2 px-1 text-center border text-[11px] font-medium transition-all ${
                                planTenure === t
                                  ? 'border-[#8C6D37] bg-[#8C6D37]/10 text-neutral-900 font-bold ring-1 ring-[#8C6D37]'
                                  : 'border-[#EBE7DE] bg-[#FAF8F5] text-neutral-600 hover:border-neutral-400'
                              }`}
                            >
                              {t} Mo.
                            </button>
                          ))}
                        </div>
                        <div className="p-3 bg-[#FAF8F5] border border-[#EBE7DE] text-xs flex justify-between items-center">
                          <span className="text-neutral-600 font-medium">Monthly Installment:</span>
                          <span className="font-bold text-[#8C6D37] font-mono text-sm">{plan.formattedMonthly}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Gateway 3: Credit Card / 3D-Secure */}
                  <div className={`border transition-all ${paymentMethod === 'credit_card' ? 'border-[#8C6D37] bg-[#FAF8F5]' : 'border-[#EBE7DE] bg-white'}`}>
                    <label className="p-3.5 flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="credit_card"
                          checked={paymentMethod === 'credit_card'}
                          onChange={() => setPaymentMethod('credit_card')}
                          className="text-[#8C6D37] focus:ring-[#8C6D37]"
                        />
                        <span className="text-xs font-semibold text-neutral-900">
                          Credit Card (3D Secure 2.0)
                        </span>
                      </div>
                      <CreditCard className="w-4 h-4 text-neutral-500" />
                    </label>

                    {paymentMethod === 'credit_card' && (
                      <div className="p-4 bg-white border-t border-[#EBE7DE] space-y-3">
                        <div className="space-y-2">
                          <input
                            type="text"
                            value={ccNumber}
                            onChange={(e) => setCcNumber(e.target.value)}
                            placeholder="Card number (4000 1234 5678 9010)"
                            className="w-full bg-[#FAF8F5] border border-[#EBE7DE] p-2.5 text-xs font-mono text-[#16181A] focus:outline-none focus:border-[#8C6D37]"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={ccExpiry}
                              onChange={(e) => setCcExpiry(e.target.value)}
                              placeholder="MM / YY"
                              className="w-full bg-[#FAF8F5] border border-[#EBE7DE] p-2.5 text-xs font-mono text-[#16181A] focus:outline-none focus:border-[#8C6D37]"
                            />
                            <input
                              type="text"
                              value={ccCvc}
                              onChange={(e) => setCcCvc(e.target.value)}
                              placeholder="CVC / CVV"
                              className="w-full bg-[#FAF8F5] border border-[#EBE7DE] p-2.5 text-xs font-mono text-[#16181A] focus:outline-none focus:border-[#8C6D37]"
                            />
                          </div>
                        </div>
                        <div className="text-[10px] text-neutral-500 flex items-center gap-1">
                          <Lock className="w-3 h-3 text-emerald-700" />
                          <span>256-Bit TLS encryption through European banking rails.</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Gateway 4: Apple Pay / Google Pay */}
                  <div className={`border transition-all ${paymentMethod === 'apple_google_pay' ? 'border-[#8C6D37] bg-[#FAF8F5]' : 'border-[#EBE7DE] bg-white'}`}>
                    <label className="p-3.5 flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="apple_google_pay"
                          checked={paymentMethod === 'apple_google_pay'}
                          onChange={() => setPaymentMethod('apple_google_pay')}
                          className="text-[#8C6D37] focus:ring-[#8C6D37]"
                        />
                        <span className="text-xs font-semibold text-neutral-900">
                          Apple Pay / Google Pay
                        </span>
                      </div>
                      <Smartphone className="w-4 h-4 text-neutral-500" />
                    </label>
                  </div>

                  {/* Gateway 5: Private Invoice Protocol */}
                  <div className={`border transition-all ${paymentMethod === 'private_invoice' ? 'border-[#8C6D37] bg-[#FAF8F5]' : 'border-[#EBE7DE] bg-white'}`}>
                    <label className="p-3.5 flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="private_invoice"
                          checked={paymentMethod === 'private_invoice'}
                          onChange={() => setPaymentMethod('private_invoice')}
                          className="text-[#8C6D37] focus:ring-[#8C6D37]"
                        />
                        <span className="text-xs font-semibold text-neutral-900">
                          Private Client Invoiced Protocol
                        </span>
                      </div>
                      <FileText className="w-4 h-4 text-neutral-500" />
                    </label>
                  </div>

                </div>

                {/* Privacy Policy text */}
                <div className="text-[11px] text-neutral-500 leading-relaxed font-light pt-2">
                  Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our privacy policy.
                </div>

                {/* Terms and Conditions Checkbox */}
                <div className="pt-2 border-t border-[#EBE7DE]">
                  <label className="flex items-start gap-2.5 text-xs text-neutral-700 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="mt-0.5 w-4 h-4 text-[#8C6D37] border-neutral-300 rounded focus:ring-[#8C6D37]"
                    />
                    <span>
                      I have read and agree to the website <strong className="text-neutral-900 underline">terms and conditions</strong> <span className="text-red-600">*</span>
                    </span>
                  </label>
                </div>

                {/* Place Order CTA Button */}
                <button
                  type="submit"
                  id="place_order"
                  disabled={isProcessing}
                  className="w-full bg-[#16181A] hover:bg-[#8C6D37] disabled:bg-neutral-400 text-white py-4 px-6 text-xs uppercase tracking-[0.2em] font-semibold transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Processing Acquisition...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5 text-[#C5A880]" />
                      <span>Place order</span>
                    </>
                  )}
                </button>

                {/* Trust and Escrow badges */}
                <div className="pt-2 flex items-center justify-center gap-4 text-[10px] text-neutral-500 uppercase tracking-wider">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#8C6D37]" />
                    Maison Verified
                  </span>
                  <span>•</span>
                  <span>100% Insured</span>
                  <span>•</span>
                  <span>12-Mo Guarantee</span>
                </div>

              </div>
            </div>

          </div>
        </form>

      </div>
    </div>
  );
};

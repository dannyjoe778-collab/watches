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
  ShoppingBag,
  Copy,
  QrCode,
  ExternalLink
} from 'lucide-react';
import { WatermarkedProductImage } from './WatermarkedProductImage';
import { ACCEPTED_PAYMENT_METHODS } from '../data/paymentInfo';
import { MAISON_CONTACT } from '../data/contactInfo';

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
  
  // Payment Gateways: Bank transfer, USDT, BTC, USDC, plus Maison 0% Installments
  type CheckoutPaymentGateway = 'bank_transfer' | 'crypto_usdt' | 'crypto_btc' | 'crypto_usdc' | 'payment_plan';
  const [paymentMethod, setPaymentMethod] = useState<CheckoutPaymentGateway>('bank_transfer');
  const [usdtNetwork, setUsdtNetwork] = useState<'TRC20' | 'ERC20'>('TRC20');
  const [usdcNetwork, setUsdcNetwork] = useState<'ERC20' | 'SOL' | 'POL'>('ERC20');
  const [cryptoTxHash, setCryptoTxHash] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [planTenure, setPlanTenure] = useState<PaymentPlanTenure>(12);

  const handleCopyText = (text: string, key: string) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2500);
    }
  };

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
          case 'bank_transfer': return 'Direct Bank Transfer (SEPA / SWIFT Wire Escrow)';
          case 'crypto_usdt': return `USDT (Tether - ${usdtNetwork})`;
          case 'crypto_btc': return 'BTC (Bitcoin Network)';
          case 'crypto_usdc': return `USDC (USD Coin - ${usdcNetwork})`;
          default: return 'Direct Bank Transfer';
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
        notes: [
          orderNotes,
          cryptoTxHash ? `TXID: ${cryptoTxHash}` : ''
        ].filter(Boolean).join(' | ')
      };

      setCompletedOrder(newOrder);
      setIsProcessing(false);
      onOrderComplete(newOrder);
    }, 1200);
  };

  // Helper for crypto details on thank-you view
  const getCryptoDetails = () => {
    if (paymentMethod === 'crypto_usdt') {
      const address = usdtNetwork === 'TRC20' 
        ? 'TYg7Wb7N9uWb8P4D9rT8V8Y1ZqX5sK3mLa' 
        : '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D';
      return {
        name: 'USDT (Tether USD)',
        network: usdtNetwork === 'TRC20' ? 'Tron Network (TRC-20)' : 'Ethereum Network (ERC-20)',
        address,
        symbol: '₮ USDT',
        color: '#26A17B',
        note: 'Send exact invoice total in USDT. Fast blockchain verification within 1–3 minutes.'
      };
    }
    if (paymentMethod === 'crypto_btc') {
      return {
        name: 'BTC (Bitcoin)',
        network: 'Bitcoin Mainnet (Native SegWit)',
        address: 'bc1q9d8c4n7z5v2x3m0w9k6p1r8t4y7e2a9b3c4d5',
        symbol: '₿ BTC',
        color: '#F7931A',
        note: 'Send BTC to the address below. Escrow released upon 1 network confirmation.'
      };
    }
    if (paymentMethod === 'crypto_usdc') {
      const address = usdcNetwork === 'SOL'
        ? '7XwN5mB9vK1yP3zQ8rT4V8Y1ZqX5sK3mLa9B2c4D5e6F'
        : '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D';
      return {
        name: 'USDC (USD Coin)',
        network: usdcNetwork === 'ERC20' ? 'Ethereum (ERC-20)' : usdcNetwork === 'SOL' ? 'Solana (SPL)' : 'Polygon (PoS)',
        address,
        symbol: '$ USDC',
        color: '#2775CA',
        note: 'Fully regulated USD-pegged stablecoin escrow with 1:1 parity and zero volatility.'
      };
    }
    return null;
  };
  const activeCrypto = getCryptoDetails();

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

            {/* Bank Transfer Details if selected */}
            {paymentMethod === 'bank_transfer' && (
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-serif font-semibold text-[#16181A] flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#8C6D37]" />
                    <span>Our Bank Wire Details</span>
                  </h3>
                  <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 font-medium">
                    Segregated European Escrow
                  </span>
                </div>
                <div className="bg-[#FAF8F5] border border-[#EBE7DE] p-5 space-y-3 text-xs">
                  <p className="text-neutral-700 leading-relaxed font-light">
                    Please transfer the total of <strong className="text-neutral-900">{formatPrice(completedOrder.totalAmountEUR, completedOrder.currency)}</strong> directly into our European custody bank account. Use your <strong>Order Reference #{completedOrder.id}</strong> in the payment remarks/description. Your acquisition will be dispatched via insured armoured courier immediately after clearance.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-mono">
                    <div className="p-3 bg-white border border-[#EBE7DE]">
                      <span className="text-[10px] text-neutral-500 uppercase block font-sans">Account Beneficiary:</span>
                      <strong className="text-neutral-900">{ACCEPTED_PAYMENT_METHODS.bankTransfer.accountName}</strong>
                    </div>
                    <div className="p-3 bg-white border border-[#EBE7DE]">
                      <span className="text-[10px] text-neutral-500 uppercase block font-sans">Bank:</span>
                      <strong className="text-neutral-900">{ACCEPTED_PAYMENT_METHODS.bankTransfer.bankName}</strong>
                    </div>
                    <div className="p-3 bg-white border border-[#EBE7DE] relative">
                      <span className="text-[10px] text-neutral-500 uppercase block font-sans">IBAN:</span>
                      <strong className="text-neutral-900 select-all">{ACCEPTED_PAYMENT_METHODS.bankTransfer.iban}</strong>
                      <button
                        type="button"
                        onClick={() => handleCopyText(ACCEPTED_PAYMENT_METHODS.bankTransfer.iban, 'iban_comp')}
                        className="absolute right-2 top-2 text-[10px] text-[#8C6D37] hover:underline font-sans flex items-center gap-1"
                      >
                        {copiedKey === 'iban_comp' ? <span className="text-emerald-700 font-bold">Copied!</span> : <span>Copy</span>}
                      </button>
                    </div>
                    <div className="p-3 bg-white border border-[#EBE7DE] relative">
                      <span className="text-[10px] text-neutral-500 uppercase block font-sans">BIC / SWIFT:</span>
                      <strong className="text-neutral-900 select-all">{ACCEPTED_PAYMENT_METHODS.bankTransfer.swiftBic}</strong>
                      <button
                        type="button"
                        onClick={() => handleCopyText(ACCEPTED_PAYMENT_METHODS.bankTransfer.swiftBic, 'bic_comp')}
                        className="absolute right-2 top-2 text-[10px] text-[#8C6D37] hover:underline font-sans flex items-center gap-1"
                      >
                        {copiedKey === 'bic_comp' ? <span className="text-emerald-700 font-bold">Copied!</span> : <span>Copy</span>}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Digital Asset Escrow Settlement Details if selected */}
            {activeCrypto && (
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-serif font-semibold text-[#16181A] flex items-center gap-2">
                    <span 
                      className="w-5 h-5 rounded-full text-white flex items-center justify-center text-[10px] font-bold"
                      style={{ backgroundColor: activeCrypto.color }}
                    >
                      {activeCrypto.symbol.slice(0, 1)}
                    </span>
                    <span>{activeCrypto.name} Escrow Settlement</span>
                  </h3>
                  <span className="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 font-mono">
                    Network: {activeCrypto.network}
                  </span>
                </div>

                <div className="bg-[#FAF8F5] border border-[#EBE7DE] p-5 space-y-4 text-xs">
                  <p className="text-neutral-700 leading-relaxed font-light">
                    {activeCrypto.note} Please transfer the payment for Order <strong>#{completedOrder.id}</strong> to the segregated custody address below:
                  </p>

                  {/* Wallet address display with 1-click copy */}
                  <div className="p-3.5 bg-white border border-[#EBE7DE] rounded-sm space-y-2">
                    <div className="flex items-center justify-between text-[10px] text-neutral-500 uppercase tracking-wider font-semibold">
                      <span>Deposit {activeCrypto.name} Address ({activeCrypto.network}):</span>
                      <button
                        type="button"
                        onClick={() => handleCopyText(activeCrypto.address, 'crypto_comp')}
                        className="text-[#8C6D37] hover:underline flex items-center gap-1 font-mono normal-case"
                      >
                        <Copy className="w-3 h-3" />
                        {copiedKey === 'crypto_comp' ? <strong className="text-emerald-700">Address Copied!</strong> : 'Copy Address'}
                      </button>
                    </div>
                    <div className="font-mono text-xs sm:text-sm font-semibold text-neutral-900 break-all select-all bg-[#FAF8F5] p-2.5 border border-[#EBE7DE]">
                      {activeCrypto.address}
                    </div>
                  </div>

                  {/* Transaction verification status */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-1 border-t border-[#EBE7DE]">
                    <div className="text-[11px] text-neutral-600">
                      Payment Reference: <strong className="font-mono text-neutral-900">#{completedOrder.id}</strong>
                      {cryptoTxHash && (
                        <div className="text-[10px] text-emerald-800 pt-0.5 font-mono truncate max-w-xs">
                          TXID Logged: {cryptoTxHash}
                        </div>
                      )}
                    </div>
                    <a
                      href={MAISON_CONTACT.getWhatsAppUrl(`Hello, I have initiated a ${activeCrypto.name} payment for Order #${completedOrder.id}. Total: ${formatPrice(completedOrder.totalAmountEUR, completedOrder.currency)}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#25D366] hover:bg-emerald-600 text-white rounded-xs text-[11px] font-medium transition-colors"
                    >
                      <span>Notify Concierge on WhatsApp</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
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
                    <div className="p-4 bg-[#FAF8F5] text-sm">
                      <div className="flex justify-between items-baseline">
                        <span className="font-serif font-bold text-neutral-900 uppercase">Total</span>
                        <span className="font-bold text-[#8C6D37] text-lg font-sans">
                          {formatPrice(finalTotalEUR, currency)}
                        </span>
                      </div>
                      {currency !== 'EUR' && (
                        <div className="text-[10px] text-neutral-500 font-light pt-1.5 flex items-center justify-between border-t border-[#EBE7DE] mt-2">
                          <span>Live conversion via ExchangeRate-API</span>
                          <span className="font-mono">Base EUR: €{Math.round(finalTotalEUR).toLocaleString('de-DE')}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* WooCommerce Payment Gateways */}
                <div className="space-y-3 pt-2">
                  
                  {/* Gateway 1: Direct Bank Transfer */}
                  <div className={`border transition-all ${paymentMethod === 'bank_transfer' ? 'border-[#8C6D37] bg-[#FAF8F5]' : 'border-[#EBE7DE] bg-white'}`}>
                    <label className="p-3.5 flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="bank_transfer"
                          checked={paymentMethod === 'bank_transfer'}
                          onChange={() => setPaymentMethod('bank_transfer')}
                          className="text-[#8C6D37] focus:ring-[#8C6D37]"
                        />
                        <span className="text-xs font-semibold text-neutral-900">
                          Direct Bank Transfer (SEPA & SWIFT Wire)
                        </span>
                      </div>
                      <Building2 className="w-4 h-4 text-[#8C6D37]" />
                    </label>

                    {paymentMethod === 'bank_transfer' && (
                      <div className="p-3.5 bg-white border-t border-[#EBE7DE] text-[11px] text-neutral-600 leading-relaxed font-light space-y-2">
                        <p>
                          Transfer directly to our European client escrow custody account. Your order number will serve as your payment reference. Dispatched immediately upon funds clearance.
                        </p>
                        <div className="p-2.5 bg-[#FAF8F5] border border-[#EBE7DE] font-mono text-[10px] space-y-1 text-neutral-800">
                          <div><strong>Beneficiary:</strong> {ACCEPTED_PAYMENT_METHODS.bankTransfer.accountName}</div>
                          <div><strong>Bank:</strong> {ACCEPTED_PAYMENT_METHODS.bankTransfer.bankName}</div>
                          <div className="flex items-center justify-between">
                            <span><strong>IBAN:</strong> {ACCEPTED_PAYMENT_METHODS.bankTransfer.iban}</span>
                            <button
                              type="button"
                              onClick={() => handleCopyText(ACCEPTED_PAYMENT_METHODS.bankTransfer.iban, 'gw_iban')}
                              className="text-[#8C6D37] hover:underline font-sans text-[10px]"
                            >
                              {copiedKey === 'gw_iban' ? 'Copied!' : 'Copy'}
                            </button>
                          </div>
                          <div><strong>BIC/SWIFT:</strong> {ACCEPTED_PAYMENT_METHODS.bankTransfer.swiftBic}</div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Gateway 2: USDT (Tether) */}
                  <div className={`border transition-all ${paymentMethod === 'crypto_usdt' ? 'border-[#26A17B] bg-[#FAF8F5]' : 'border-[#EBE7DE] bg-white'}`}>
                    <label className="p-3.5 flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="crypto_usdt"
                          checked={paymentMethod === 'crypto_usdt'}
                          onChange={() => setPaymentMethod('crypto_usdt')}
                          className="text-[#26A17B] focus:ring-[#26A17B]"
                        />
                        <div className="flex items-center gap-2">
                          <span className="w-4 h-4 rounded-full bg-[#26A17B] text-white flex items-center justify-center text-[10px] font-bold">
                            ₮
                          </span>
                          <span className="text-xs font-semibold text-neutral-900">
                            USDT (Tether USD)
                          </span>
                        </div>
                      </div>
                      <span className="text-[9px] bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold px-1.5 py-0.5">
                        Instant Settlement
                      </span>
                    </label>

                    {paymentMethod === 'crypto_usdt' && (
                      <div className="p-4 bg-white border-t border-[#EBE7DE] space-y-3">
                        <div className="text-[11px] text-neutral-600 font-light">
                          Select your preferred transfer network:
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setUsdtNetwork('TRC20')}
                            className={`p-2 border text-left text-xs transition-all ${
                              usdtNetwork === 'TRC20'
                                ? 'border-[#26A17B] bg-emerald-50/40 ring-1 ring-[#26A17B]'
                                : 'border-[#EBE7DE] hover:border-neutral-400'
                            }`}
                          >
                            <div className="font-semibold text-neutral-900 flex items-center justify-between">
                              <span>Tron (TRC-20)</span>
                              <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1 py-0.2">Recommended</span>
                            </div>
                            <div className="text-[10px] text-neutral-500 font-light">Low fees • ~1 min settlement</div>
                          </button>

                          <button
                            type="button"
                            onClick={() => setUsdtNetwork('ERC20')}
                            className={`p-2 border text-left text-xs transition-all ${
                              usdtNetwork === 'ERC20'
                                ? 'border-[#26A17B] bg-emerald-50/40 ring-1 ring-[#26A17B]'
                                : 'border-[#EBE7DE] hover:border-neutral-400'
                            }`}
                          >
                            <div className="font-semibold text-neutral-900">Ethereum (ERC-20)</div>
                            <div className="text-[10px] text-neutral-500 font-light">Standard ERC20 • ~3 mins</div>
                          </button>
                        </div>

                        {/* Deposit address */}
                        <div className="p-3 bg-[#FAF8F5] border border-[#EBE7DE] space-y-1.5">
                          <div className="flex items-center justify-between text-[10px] text-neutral-500 font-semibold uppercase">
                            <span>USDT ({usdtNetwork}) Escrow Address:</span>
                            <button
                              type="button"
                              onClick={() => handleCopyText(
                                usdtNetwork === 'TRC20' 
                                  ? 'TYg7Wb7N9uWb8P4D9rT8V8Y1ZqX5sK3mLa' 
                                  : '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D',
                                'gw_usdt'
                              )}
                              className="text-[#26A17B] hover:underline flex items-center gap-1 font-mono normal-case"
                            >
                              <Copy className="w-3 h-3" />
                              {copiedKey === 'gw_usdt' ? 'Address Copied!' : 'Copy'}
                            </button>
                          </div>
                          <div className="font-mono text-xs font-bold text-neutral-900 break-all select-all bg-white p-2 border border-[#EBE7DE]">
                            {usdtNetwork === 'TRC20' ? 'TYg7Wb7N9uWb8P4D9rT8V8Y1ZqX5sK3mLa' : '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D'}
                          </div>
                        </div>

                        {/* Optional TXID input */}
                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-neutral-600 block mb-1">
                            Transaction Hash / TXID (optional, can be submitted after dispatch):
                          </label>
                          <input
                            type="text"
                            value={cryptoTxHash}
                            onChange={(e) => setCryptoTxHash(e.target.value)}
                            placeholder="e.g. 8a34b2c1f9... or leave blank to verify via Concierge"
                            className="w-full bg-[#FAF8F5] border border-[#EBE7DE] p-2 text-xs font-mono text-neutral-900 focus:outline-none focus:border-[#26A17B]"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Gateway 3: BTC (Bitcoin) */}
                  <div className={`border transition-all ${paymentMethod === 'crypto_btc' ? 'border-[#F7931A] bg-[#FAF8F5]' : 'border-[#EBE7DE] bg-white'}`}>
                    <label className="p-3.5 flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="crypto_btc"
                          checked={paymentMethod === 'crypto_btc'}
                          onChange={() => setPaymentMethod('crypto_btc')}
                          className="text-[#F7931A] focus:ring-[#F7931A]"
                        />
                        <div className="flex items-center gap-2">
                          <span className="w-4 h-4 rounded-full bg-[#F7931A] text-white flex items-center justify-center text-[10px] font-bold">
                            ₿
                          </span>
                          <span className="text-xs font-semibold text-neutral-900">
                            BTC (Bitcoin)
                          </span>
                        </div>
                      </div>
                      <span className="text-[9px] bg-amber-50 text-amber-800 border border-amber-200 font-bold px-1.5 py-0.5">
                        Digital Gold
                      </span>
                    </label>

                    {paymentMethod === 'crypto_btc' && (
                      <div className="p-4 bg-white border-t border-[#EBE7DE] space-y-3">
                        <div className="text-[11px] text-neutral-600 font-light">
                          Direct settlement on Bitcoin Mainnet (Native SegWit / Taproot):
                        </div>

                        {/* Deposit address */}
                        <div className="p-3 bg-[#FAF8F5] border border-[#EBE7DE] space-y-1.5">
                          <div className="flex items-center justify-between text-[10px] text-neutral-500 font-semibold uppercase">
                            <span>Bitcoin Native SegWit Address:</span>
                            <button
                              type="button"
                              onClick={() => handleCopyText('bc1q9d8c4n7z5v2x3m0w9k6p1r8t4y7e2a9b3c4d5', 'gw_btc')}
                              className="text-[#F7931A] hover:underline flex items-center gap-1 font-mono normal-case"
                            >
                              <Copy className="w-3 h-3" />
                              {copiedKey === 'gw_btc' ? 'Address Copied!' : 'Copy'}
                            </button>
                          </div>
                          <div className="font-mono text-xs font-bold text-neutral-900 break-all select-all bg-white p-2 border border-[#EBE7DE]">
                            bc1q9d8c4n7z5v2x3m0w9k6p1r8t4y7e2a9b3c4d5
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-neutral-600 block mb-1">
                            Transaction Hash / TXID (optional):
                          </label>
                          <input
                            type="text"
                            value={cryptoTxHash}
                            onChange={(e) => setCryptoTxHash(e.target.value)}
                            placeholder="e.g. 4a5e1e4baab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda33b"
                            className="w-full bg-[#FAF8F5] border border-[#EBE7DE] p-2 text-xs font-mono text-neutral-900 focus:outline-none focus:border-[#F7931A]"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Gateway 4: USDC (USD Coin) */}
                  <div className={`border transition-all ${paymentMethod === 'crypto_usdc' ? 'border-[#2775CA] bg-[#FAF8F5]' : 'border-[#EBE7DE] bg-white'}`}>
                    <label className="p-3.5 flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="crypto_usdc"
                          checked={paymentMethod === 'crypto_usdc'}
                          onChange={() => setPaymentMethod('crypto_usdc')}
                          className="text-[#2775CA] focus:ring-[#2775CA]"
                        />
                        <div className="flex items-center gap-2">
                          <span className="w-4 h-4 rounded-full bg-[#2775CA] text-white flex items-center justify-center text-[10px] font-bold">
                            $
                          </span>
                          <span className="text-xs font-semibold text-neutral-900">
                            USDC (USD Coin)
                          </span>
                        </div>
                      </div>
                      <span className="text-[9px] bg-blue-50 text-blue-800 border border-blue-200 font-bold px-1.5 py-0.5">
                        Zero Volatility
                      </span>
                    </label>

                    {paymentMethod === 'crypto_usdc' && (
                      <div className="p-4 bg-white border-t border-[#EBE7DE] space-y-3">
                        <div className="text-[11px] text-neutral-600 font-light">
                          Select your settlement chain:
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <button
                            type="button"
                            onClick={() => setUsdcNetwork('ERC20')}
                            className={`p-2 border text-center text-xs transition-all ${
                              usdcNetwork === 'ERC20'
                                ? 'border-[#2775CA] bg-blue-50/40 ring-1 ring-[#2775CA]'
                                : 'border-[#EBE7DE] hover:border-neutral-400'
                            }`}
                          >
                            <div className="font-semibold text-neutral-900">ERC-20</div>
                            <div className="text-[9px] text-neutral-500">Ethereum</div>
                          </button>

                          <button
                            type="button"
                            onClick={() => setUsdcNetwork('SOL')}
                            className={`p-2 border text-center text-xs transition-all ${
                              usdcNetwork === 'SOL'
                                ? 'border-[#2775CA] bg-blue-50/40 ring-1 ring-[#2775CA]'
                                : 'border-[#EBE7DE] hover:border-neutral-400'
                            }`}
                          >
                            <div className="font-semibold text-neutral-900">Solana</div>
                            <div className="text-[9px] text-neutral-500">SPL Token</div>
                          </button>

                          <button
                            type="button"
                            onClick={() => setUsdcNetwork('POL')}
                            className={`p-2 border text-center text-xs transition-all ${
                              usdcNetwork === 'POL'
                                ? 'border-[#2775CA] bg-blue-50/40 ring-1 ring-[#2775CA]'
                                : 'border-[#EBE7DE] hover:border-neutral-400'
                            }`}
                          >
                            <div className="font-semibold text-neutral-900">Polygon</div>
                            <div className="text-[9px] text-neutral-500">PoS Chain</div>
                          </button>
                        </div>

                        {/* Deposit address */}
                        <div className="p-3 bg-[#FAF8F5] border border-[#EBE7DE] space-y-1.5">
                          <div className="flex items-center justify-between text-[10px] text-neutral-500 font-semibold uppercase">
                            <span>USDC ({usdcNetwork}) Escrow Address:</span>
                            <button
                              type="button"
                              onClick={() => handleCopyText(
                                usdcNetwork === 'SOL'
                                  ? '7XwN5mB9vK1yP3zQ8rT4V8Y1ZqX5sK3mLa9B2c4D5e6F'
                                  : '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D',
                                'gw_usdc'
                              )}
                              className="text-[#2775CA] hover:underline flex items-center gap-1 font-mono normal-case"
                            >
                              <Copy className="w-3 h-3" />
                              {copiedKey === 'gw_usdc' ? 'Address Copied!' : 'Copy'}
                            </button>
                          </div>
                          <div className="font-mono text-xs font-bold text-neutral-900 break-all select-all bg-white p-2 border border-[#EBE7DE]">
                            {usdcNetwork === 'SOL' ? '7XwN5mB9vK1yP3zQ8rT4V8Y1ZqX5sK3mLa9B2c4D5e6F' : '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D'}
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-neutral-600 block mb-1">
                            Transaction Hash / TXID (optional):
                          </label>
                          <input
                            type="text"
                            value={cryptoTxHash}
                            onChange={(e) => setCryptoTxHash(e.target.value)}
                            placeholder="e.g. 0x5a1b... or Solana signature"
                            className="w-full bg-[#FAF8F5] border border-[#EBE7DE] p-2 text-xs font-mono text-neutral-900 focus:outline-none focus:border-[#2775CA]"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Gateway 5: Maison 0% Flexible Payment Plan */}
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

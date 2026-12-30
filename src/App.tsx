import React, { useState, useEffect } from 'react';
import { 
  Product, 
  CurrencyCode, 
  ActiveTab, 
  CartItem, 
  ConsultationRequest, 
  Order 
} from './types';
import { INITIAL_PRODUCTS as PRODUCTS } from './data/products';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustSection } from './components/TrustSection';
import { EditorialIntro } from './components/EditorialIntro';
import { FeaturedWatchesSection } from './components/FeaturedWatchesSection';
import { WatchEditorialBanner } from './components/WatchEditorialBanner';
import { JewelleryShowcaseSection } from './components/JewelleryShowcaseSection';
import { SignatureCollectionSection } from './components/SignatureCollectionSection';
import { BrandVaultShowcaseSection } from './components/BrandVaultShowcaseSection';
import { PrivateClientHomepageSection } from './components/PrivateClientHomepageSection';
import { AuthenticityProcessSection } from './components/AuthenticityProcessSection';
import { NewArrivalsCarousel } from './components/NewArrivalsCarousel';
import { CollectorsJournalSection } from './components/CollectorsJournalSection';
import { PrivateListNewsletter } from './components/PrivateListNewsletter';
import { FAQSection } from './components/FAQSection';
import { VerifiedReviewsSection } from './components/VerifiedReviewsSection';
import { NewArrivalsSection } from './components/NewArrivalsSection';
import { WatchesCatalogue } from './components/WatchesCatalogue';
import { JewelleryCatalogue } from './components/JewelleryCatalogue';
import { ShopCatalogue } from './components/ShopCatalogue';
import { CollectionsView } from './components/CollectionsView';
import { AuthenticationPage } from './components/AuthenticationPage';
import { PrivateClientServices } from './components/PrivateClientServices';
import { AboutUsPage } from './components/AboutUsPage';
import { ShippingGuidePage } from './components/ShippingGuidePage';
import { ContactPage } from './components/ContactPage';
import { TermsAndConditionsPage } from './components/TermsAndConditionsPage';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { ProductDetailView } from './components/ProductDetailView';
import { GuidesIndexPage } from './components/GuidesIndexPage';
import { GuideDetailView } from './components/GuideDetailView';
import { EDITORIAL_GUIDES } from './data/editorialGuides';
import { CartPage } from './components/CartPage';
import { CartDrawer } from './components/CartDrawer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { PaymentPlanModal } from './components/PaymentPlanModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { LiveSearchModal } from './components/LiveSearchModal';
import { CheckoutPage } from './components/CheckoutPage';
import { ConsultationModal } from './components/ConsultationModal';
import { submitForm } from './services/formService';
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { CurrencyConverterModal } from './components/CurrencyConverterModal';
import { OrderTrackingPage } from './components/OrderTrackingPage';
import { NotFoundPage } from './components/NotFoundPage';
import { fetchLiveExchangeRates } from './utils/currency';
import { parseRoute, navigateTo, getProductUrl, getTabUrl } from './utils/router';
import { Check, ShieldCheck, Sparkles } from 'lucide-react';

export default function App() {
  const CURRENT_CATALOG_VERSION = 'ac_v10_clear_hero_crest';

  // Products state (loads the full authenticated Aurelia & Crown catalog)
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const storedVersion = localStorage.getItem('ac_catalog_version');
      const saved = localStorage.getItem('ac_products');
      if (saved && storedVersion === CURRENT_CATALOG_VERSION) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length >= PRODUCTS.length) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Error reading stored products', e);
    }
    // Always fallback to latest PRODUCTS array containing all newly scraped products
    try {
      localStorage.setItem('ac_catalog_version', CURRENT_CATALOG_VERSION);
      localStorage.setItem('ac_products', JSON.stringify(PRODUCTS));
    } catch (e) {
      // ignore
    }
    return PRODUCTS;
  });

  // Initial route resolution: synchronous so direct links & page refreshes load directly without flash
  const initialRoute = parseRoute(
    typeof window !== 'undefined' ? window.location.pathname : '/',
    typeof window !== 'undefined' ? window.location.search : '',
    products
  );

  // Navigation & View States initialized directly from URL
  const [activeTab, setActiveTab] = useState<ActiveTab>(initialRoute.activeTab);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(initialRoute.selectedProduct);
  const [selectedCollectionId, setSelectedCollectionId] = useState<string | null>(initialRoute.selectedCollectionId);
  const [brandFilter, setBrandFilter] = useState<string>(initialRoute.brandFilter);
  const [jewelleryCategoryFilter, setJewelleryCategoryFilter] = useState<string>(initialRoute.jewelleryCategoryFilter);
  const [activeOrderId, setActiveOrderId] = useState<string | null>(initialRoute.orderId);
  const [selectedGuideSlug, setSelectedGuideSlug] = useState<string | null>(initialRoute.selectedGuideSlug);
  const [isNotFound, setIsNotFound] = useState<boolean>(initialRoute.isNotFound);

  const [currency, setCurrency] = useState<CurrencyCode>('EUR');
  const [isCurrencyModalOpen, setIsCurrencyModalOpen] = useState(false);
  const [currencyModalInitialEUR, setCurrencyModalInitialEUR] = useState<number | undefined>(undefined);
  const [currencyModalProductName, setCurrencyModalProductName] = useState<string | undefined>(undefined);

  // Initialize and pre-fetch real-time exchange rates via ExchangeRate-API
  useEffect(() => {
    fetchLiveExchangeRates();
  }, []);

  const handleOpenCurrencyConverter = (amountEUR?: number, name?: string) => {
    setCurrencyModalInitialEUR(amountEUR);
    setCurrencyModalProductName(name);
    setIsCurrencyModalOpen(true);
  };

  // Shopping Bag State
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('ac_cart');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  // Wishlist State
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('ac_wishlist');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0 && PRODUCTS.some(p => parsed.includes(p.id))) {
          return parsed;
        }
      } catch (e) {
        // fallback
      }
    }
    return [PRODUCTS[0]?.id || 'ac-w-01', PRODUCTS[1]?.id || 'ac-w-02'];
  });

  // Orders State
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('ac_orders');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [
      {
        id: 'AC-782194',
        items: [
          {
            product: PRODUCTS[0],
            quantity: 1,
            selectedOption: '18K White Gold'
          }
        ],
        totalAmountEUR: 32500,
        currency: 'EUR',
        status: 'Insured In Transit',
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        customer: {
          fullName: 'Baron Henri de Montmirail',
          email: 'h.montmirail@chateau.fr',
          phone: '',
          address: '8 Place Vendôme',
          city: 'Paris',
          country: 'France',
          postalCode: '75001'
        },
        paymentMethod: 'SEPA Escrow Wire Transfer'
      }
    ];
  });

  // Consultation Requests State
  const [consultations, setConsultations] = useState<ConsultationRequest[]>(() => {
    const saved = localStorage.getItem('ac_consultations');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [
      {
        id: 'CR-9041',
        productName: 'Patek Philippe Nautilus 5711/1A-010',
        fullName: 'Alexander von Berg',
        email: 'a.vonberg@munich-holdings.de',
        phone: '',
        country: 'Germany',
        interestedCategory: 'Private Rare Watch Sourcing',
        budget: '€100,000 – €250,000+',
        message: 'Interested in acquiring an unpolished 2018–2020 single-owner 5711/1A with archive papers.',
        status: 'In Progress',
        createdAt: new Date(Date.now() - 86400000 * 1).toISOString()
      }
    ];
  });

  // Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [consultationProduct, setConsultationProduct] = useState<Product | null>(null);
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [isPaymentPlanModalOpen, setIsPaymentPlanModalOpen] = useState(false);
  const [planModalAmountEUR, setPlanModalAmountEUR] = useState<number>(0);

  // Luxury Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Ensure returning users get latest imported Aurelia & Crown catalog automatically
  useEffect(() => {
    try {
      const storedVersion = localStorage.getItem('ac_catalog_version');
      const saved = localStorage.getItem('ac_products');
      if (storedVersion !== CURRENT_CATALOG_VERSION || !saved || JSON.parse(saved).length < PRODUCTS.length) {
        localStorage.setItem('ac_catalog_version', CURRENT_CATALOG_VERSION);
        localStorage.setItem('ac_products', JSON.stringify(PRODUCTS));
        setProducts(PRODUCTS);
      }
    } catch (e) {
      setProducts(PRODUCTS);
    }
  }, []);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('ac_products', JSON.stringify(products));
    localStorage.setItem('ac_catalog_version', CURRENT_CATALOG_VERSION);
  }, [products]);

  useEffect(() => {
    localStorage.setItem('ac_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('ac_wishlist', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    localStorage.setItem('ac_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('ac_consultations', JSON.stringify(consultations));
  }, [consultations]);

  // Route listener: synchronizes router state on browser back/forward and navigation events
  useEffect(() => {
    const handleLocationChange = () => {
      const route = parseRoute(window.location.pathname, window.location.search, products);
      setActiveTab(route.activeTab);
      setSelectedProduct(route.selectedProduct);
      setSelectedCollectionId(route.selectedCollectionId);
      setBrandFilter(route.brandFilter);
      setJewelleryCategoryFilter(route.jewelleryCategoryFilter);
      setActiveOrderId(route.orderId);
      setSelectedGuideSlug(route.selectedGuideSlug);
      setIsNotFound(route.isNotFound);
    };

    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, [products]);

  // Dynamic Page Title & Meta Description & Canonical URL for static pages
  useEffect(() => {
    if (selectedProduct) return; // Handled by ProductDetailView

    if (isNotFound) {
      document.title = 'Piece or Page Not Found | Aurelia & Crown';
      return;
    }

    const titles: Record<ActiveTab, { title: string; desc: string }> = {
      'home': {
        title: 'Aurelia & Crown | Authenticated Luxury Watches & Jewellery',
        desc: 'Discover certified pre-owned Rolex, Patek Philippe, and signed Cartier jewellery. Workshop-authenticated in London & Geneva with insured European delivery.'
      },
      'shop': {
        title: 'The Complete Luxury Collection | Aurelia & Crown',
        desc: 'Explore authenticated collectible timepieces and certified high jewellery curated by Aurelia & Crown.'
      },
      'watches': {
        title: 'Certified Pre-Owned Swiss Watches | Aurelia & Crown',
        desc: 'Shop authenticated pre-owned watches from Rolex, Patek Philippe, and Audemars Piguet. Every timepiece includes full provenance checks and a 12-month warranty.'
      },
      'jewellery': {
        title: 'Signed Fine & Pre-Owned Jewellery | Aurelia & Crown Europe',
        desc: 'Acquire authenticated pre-owned Cartier, Van Cleef & Arpels, and GIA or SSEF-certified gemstone jewellery. Verified hallmarks with insured European delivery.'
      },
      'collections': {
        title: 'Curated Heritage Collections | Aurelia & Crown',
        desc: 'Discover thematic collector vaults and curated brand portfolios.'
      },
      'new-arrivals': {
        title: 'New Arrivals & Fresh Acquisitions | Aurelia & Crown',
        desc: 'The latest pre-owned luxury timepieces and rare fine jewellery acquisitions certified in our European workshop.'
      },
      'authentication': {
        title: '8-Point Authentication Standard | Aurelia & Crown',
        desc: 'Learn about our horological laboratory inspection, serial registry verification, and master watchmaker certification.'
      },
      'private-clients': {
        title: 'Private Client Concierge & Advisory | Aurelia & Crown',
        desc: 'Bespoke rare timepiece sourcing, private salon viewings, and confidential family office acquisitions.'
      },
      'about': {
        title: 'The Maison Heritage & Values | Aurelia & Crown',
        desc: 'Discover the heritage of Aurelia & Crown, our European specialist ateliers, and our commitment to authenticity.'
      },
      'shipping': {
        title: 'Insured Armoured Transit & Delivery Guide | Aurelia & Crown',
        desc: 'Worldwide fully insured courier delivery with armed transit security and discretion.'
      },
      'contact': {
        title: 'Contact & Private Salons | Aurelia & Crown',
        desc: 'Book a confidential private viewing appointment at our registered headquarters in the Netherlands or partner salons across Europe.'
      },
      'terms': {
        title: 'Terms & Conditions | Aurelia & Crown',
        desc: 'Official terms of sale, 14-day inspection privilege, and client escrow protection policies.'
      },
      'privacy': {
        title: 'Privacy Policy & GDPR Compliance | Aurelia & Crown',
        desc: 'Data protection and strict confidentiality protocols for private client collectors.'
      },
      'cart': {
        title: 'Your Shopping Bag | Aurelia & Crown',
        desc: 'Review selected authenticated luxury timepieces and fine jewellery pieces.'
      },
      'checkout': {
        title: 'Secure Luxury Checkout | Aurelia & Crown',
        desc: 'Complete your order with Bank transfer, USDT, BTC, or USDC escrow settlement.'
      },
      'admin': {
        title: 'Inventory & Operations Desk | Aurelia & Crown',
        desc: 'Administrative catalog and client consultation management.'
      },
      'order-tracking': {
        title: 'Order Status & Tracking | Aurelia & Crown',
        desc: 'Track your insured European shipment and authentication progress.'
      },
      'product-detail': {
        title: 'Certified Luxury Creation | Aurelia & Crown',
        desc: 'Authenticated luxury timepiece or fine jewellery creation.'
      },
      'guides': {
        title: 'Horology Guides & Provenance Journal | Aurelia & Crown Europe',
        desc: 'Explore expert horological guides, watch authentication protocols, Cartier Love bracelet sizing, and fine gemstone reports by Aurelia & Crown London & Geneva.'
      },
      'guide-detail': {
        title: 'Horology Guide & Provenance | Aurelia & Crown',
        desc: 'Expert guide on luxury watch and jewellery authentication, provenance, and curation.'
      }
    };

    let title = (titles[activeTab] || titles['home']).title;
    let desc = (titles[activeTab] || titles['home']).desc;

    if (activeTab === 'collections' && selectedCollectionId === 'rolex') {
      title = 'Certified Pre-Owned Rolex Watches | Aurelia & Crown Europe';
      desc = 'Browse authenticated pre-owned Rolex Datejust, Submariner, and Explorer watches. Verified box and papers, 12-month warranty, and insured delivery across Europe.';
    }

    document.title = title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', desc);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', desc);
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', title);
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', desc);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      const pathname = activeTab === 'collections' && selectedCollectionId === 'rolex' 
        ? '/collections/rolex' 
        : window.location.pathname;
      canonical.setAttribute('href', `https://aureliaandcrown.com${pathname}`);
    }
  }, [activeTab, selectedProduct, isNotFound]);

  // Scroll to top on view change & Push History State
  const handleTabChange = (
    tab: ActiveTab, 
    opt?: { collectionId?: string; brand?: string; category?: string; orderId?: string }
  ) => {
    setSelectedProduct(null);
    setIsNotFound(false);
    if (opt?.collectionId !== undefined) setSelectedCollectionId(opt.collectionId || null);
    if (opt?.brand !== undefined) {
      setBrandFilter(opt.brand);
    } else if (tab === 'watches' || tab === 'shop') {
      setBrandFilter('all');
    }
    if (opt?.category !== undefined) setJewelleryCategoryFilter(opt.category);
    if (opt?.orderId !== undefined) setActiveOrderId(opt.orderId || null);
    setActiveTab(tab);

    const targetUrl = getTabUrl(tab, opt);
    navigateTo(targetUrl);
  };

  // Select Product for Detail View & Push History State
  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsNotFound(false);
    const prodUrl = getProductUrl(product);
    navigateTo(prodUrl);
  };

  // Add to Bag
  const handleAddToBag = (product: Product, selectedOption?: string, quantity: number = 1) => {
    const validQty = Math.max(1, quantity);
    setCartItems(prev => {
      const existing = prev.find(
        i => i.product.id === product.id && i.selectedOption === selectedOption
      );
      if (existing) {
        return prev.map(i => 
          i.product.id === product.id && i.selectedOption === selectedOption
            ? { ...i, quantity: i.quantity + validQty }
            : i
        );
      }
      return [...prev, { product, quantity: validQty, selectedOption }];
    });

    showToast(`Added "${product.brand} ${product.name}" to your shopping bag.`);
    setIsCartOpen(true);
  };

  // Buy Now (Immediate Checkout)
  const handleBuyNow = (product: Product, selectedOption?: string, quantity: number = 1) => {
    handleAddToBag(product, selectedOption, quantity);
    setSelectedProduct(null);
    setActiveTab('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Update Cart Item Quantity
  const handleUpdateQuantity = (productId: string, quantity: number, selectedOption?: string) => {
    if (quantity <= 0) {
      handleRemoveFromBag(productId, selectedOption);
      return;
    }
    setCartItems(prev => prev.map(i => 
      i.product.id === productId && i.selectedOption === selectedOption
        ? { ...i, quantity }
        : i
    ));
  };

  // Remove from Bag
  const handleRemoveFromBag = (productId: string, selectedOption?: string) => {
    setCartItems(prev => prev.filter(i => 
      !(i.product.id === productId && i.selectedOption === selectedOption)
    ));
  };

  // Toggle Wishlist
  const handleToggleWishlist = (productId: string) => {
    setWishlistIds(prev => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed piece from your saved collection.');
        return prev.filter(id => id !== productId);
      } else {
        showToast('Saved piece to your private portfolio.');
        return [...prev, productId];
      }
    });
  };

  // Request Consultation
  const handleOpenConsultationModal = (product?: Product) => {
    setConsultationProduct(product || null);
    setIsConsultationModalOpen(true);
  };

  // Submit Consultation Request
  const handleSubmitConsultation = (requestData: Omit<ConsultationRequest, 'id' | 'createdAt' | 'status'>) => {
    const newRequest: ConsultationRequest = {
      ...requestData,
      id: `CR-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'New',
      createdAt: new Date().toISOString()
    };
    setConsultations(prev => [newRequest, ...prev]);
    showToast('Consultation request transmitted confidentially to our European desk.');

    // Dispatch via Zoho Mail / Vercel Serverless Form Handler
    submitForm('consultation', newRequest).then(res => {
      if (res.success) {
        console.log('[App] Consultation dossier delivered via Zoho Mail:', res.messageId);
      } else {
        console.warn('[App] Zoho Mail delivery notice:', res.error);
      }
    });
  };

  // Complete Order from Checkout
  const handleOrderComplete = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    setCartItems([]);
    showToast(`Order #${order.id} registered successfully.`);

    // Dispatch Order via Zoho Mail / Vercel Serverless Form Handler
    submitForm('order', order).then(res => {
      if (res.success) {
        console.log('[App] Order confirmation delivered via Zoho Mail:', res.messageId);
      } else {
        console.warn('[App] Zoho Mail order notice:', res.error);
      }
    });
  };

  // Admin Actions
  const handleUpdateProduct = (updated: Product) => {
    setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
    showToast(`Inventory updated for ${updated.name}`);
  };

  const handleAddProduct = (newProd: Product) => {
    setProducts(prev => [newProd, ...prev]);
    showToast(`Published ${newProd.name} to catalogue.`);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    showToast('Item removed from catalogue.');
  };

  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
    showToast(`Order #${orderId} status updated to: ${status}`);
  };

  const handleUpdateConsultationStatus = (id: string, status: ConsultationRequest['status']) => {
    setConsultations(prev => prev.map(c => c.id === id ? { ...c, status } : c));
    showToast(`Consultation inquiry marked as: ${status}`);
  };

  // Wishlisted Products objects
  const wishlistProducts = products.filter(p => wishlistIds.includes(p.id));

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#16181A] flex flex-col justify-between selection:bg-[#8C6D37]/20 selection:text-[#111315] font-sans antialiased">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#16181A] text-[#FAF8F5] px-5 py-3.5 border border-[#8C6D37] shadow-2xl flex items-center gap-3 text-xs animate-slide-up">
          <Sparkles className="w-4 h-4 text-[#8C6D37]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        currency={currency}
        setCurrency={setCurrency}
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAdmin={() => handleTabChange('admin')}
        onOpenCurrencyConverter={() => handleOpenCurrencyConverter()}
      />

      {/* Main Content Area */}
      <main className="flex-grow pb-20 lg:pb-0">
        {isNotFound ? (
          /* 404 Luxury Not Found View */
          <NotFoundPage onReturnHome={() => handleTabChange('home')} />
        ) : selectedProduct ? (
          /* Product Detail View */
          <ProductDetailView
            product={selectedProduct}
            currency={currency}
            onBack={() => {
              if (window.history.length > 1) {
                window.history.back();
              } else {
                handleTabChange('shop');
              }
            }}
            onAddToBag={handleAddToBag}
            onBuyNow={handleBuyNow}
            onViewCart={() => {
              setSelectedProduct(null);
              handleTabChange('cart');
            }}
            onRequestConsultation={(prod) => handleOpenConsultationModal(prod)}
            isWishlisted={wishlistIds.includes(selectedProduct.id)}
            onToggleWishlist={handleToggleWishlist}
            onOpenCurrencyConverter={handleOpenCurrencyConverter}
          />
        ) : activeTab === 'cart' ? (
          /* Shopping Cart Page */
          <CartPage
            items={cartItems}
            currency={currency}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveFromBag}
            setActiveTab={handleTabChange}
            onSelectProduct={handleSelectProduct}
          />
        ) : activeTab === 'home' ? (
          /* Ultra-Luxury Homepage Layout */
          <div>
            {/* 1. Hero Section */}
            <Hero 
              currency={currency}
              setActiveTab={handleTabChange}
              onSelectProduct={handleSelectProduct}
            />

            {/* 2. Trust Strip */}
            <TrustSection setActiveTab={handleTabChange} />

            {/* 3. Editorial Introduction Spread */}
            <EditorialIntro setActiveTab={handleTabChange} />

            {/* 4. The Watch Collection (Featured Watches) */}
            <FeaturedWatchesSection
              products={products}
              currency={currency}
              onSelectProduct={handleSelectProduct}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              setActiveTab={handleTabChange}
            />

            {/* 5. Watch Editorial Banner (The Art of Mechanical Time) */}
            <WatchEditorialBanner setActiveTab={handleTabChange} />

            {/* 6. The Signature Collection (Rare Watches / High Jewellery / Gemstones) */}
            <SignatureCollectionSection setActiveTab={handleTabChange} />

            {/* 7. Private Client Section (Beyond The Collection) */}
            <PrivateClientHomepageSection
              onOpenConsultation={() => handleOpenConsultationModal()}
              setActiveTab={handleTabChange}
            />

            {/* 8. Authenticity Section (Authenticity is Everything) */}
            <AuthenticityProcessSection setActiveTab={handleTabChange} />

            {/* 9. The Collector's Journal Editorial Section */}
            <CollectorsJournalSection />

            {/* 10. Verified Collector Reviews */}
            <VerifiedReviewsSection />

            {/* 11. Frequently Asked Questions */}
            <FAQSection />

            {/* 11. The Private List Newsletter Section */}
            <PrivateListNewsletter />
          </div>
        ) : activeTab === 'shop' ? (
          /* Aurelia & Crown Complete Shop Catalogue (Watches & Fine Jewellery) */
          <ShopCatalogue
            products={products}
            currency={currency}
            onSelectProduct={handleSelectProduct}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onQuickAddToBag={handleAddToBag}
            onRequestConsultation={handleOpenConsultationModal}
            initialBrandFilter={brandFilter !== 'all' ? brandFilter : undefined}
          />
        ) : activeTab === 'watches' ? (
          /* Watches Catalogue */
          <WatchesCatalogue
            products={products}
            currency={currency}
            onSelectProduct={handleSelectProduct}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onQuickAddToBag={handleAddToBag}
            onRequestConsultation={handleOpenConsultationModal}
            initialBrandFilter={brandFilter !== 'all' ? brandFilter : undefined}
          />
        ) : activeTab === 'jewellery' ? (
          /* Jewellery Catalogue */
          <JewelleryCatalogue
            products={products}
            currency={currency}
            onSelectProduct={handleSelectProduct}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onQuickAddToBag={handleAddToBag}
            onRequestConsultation={handleOpenConsultationModal}
            initialCategoryFilter={jewelleryCategoryFilter !== 'all' ? jewelleryCategoryFilter : undefined}
          />
        ) : activeTab === 'collections' ? (
          /* Curated Collections Hub */
          <CollectionsView
            products={products}
            currency={currency}
            onSelectProduct={handleSelectProduct}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onQuickAddToBag={handleAddToBag}
            onRequestConsultation={handleOpenConsultationModal}
            selectedCollectionId={selectedCollectionId}
            onClearCollectionFilter={() => setSelectedCollectionId(null)}
          />
        ) : activeTab === 'new-arrivals' ? (
          /* Standalone New Arrivals Page */
          <NewArrivalsSection
            products={products}
            currency={currency}
            onSelectProduct={handleSelectProduct}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onQuickAddToBag={handleAddToBag}
            onRequestConsultation={handleOpenConsultationModal}
            isStandalonePage={true}
          />
        ) : activeTab === 'authentication' ? (
          /* Authentication Page */
          <AuthenticationPage setActiveTab={handleTabChange} />
        ) : activeTab === 'private-clients' ? (
          /* Private Client Services Page */
          <PrivateClientServices onSubmitConsultation={handleSubmitConsultation} />
        ) : activeTab === 'about' ? (
          /* About Us Page */
          <AboutUsPage setActiveTab={handleTabChange} />
        ) : activeTab === 'shipping' ? (
          /* Insured Shipping Guide Page */
          <ShippingGuidePage setActiveTab={handleTabChange} />
        ) : activeTab === 'contact' ? (
          /* Contact & Private Salons Page */
          <ContactPage onSubmitConsultation={handleSubmitConsultation} />
        ) : activeTab === 'terms' ? (
          /* Terms & Conditions Page */
          <TermsAndConditionsPage setActiveTab={handleTabChange} />
        ) : activeTab === 'privacy' ? (
          /* Privacy Policy Page */
          <PrivacyPolicyPage setActiveTab={handleTabChange} />
        ) : activeTab === 'checkout' ? (
          /* Secure Luxury Checkout Page */
          <CheckoutPage
            items={cartItems}
            currency={currency}
            onBackToCatalogue={() => handleTabChange('watches')}
            onOrderComplete={handleOrderComplete}
          />
        ) : activeTab === 'admin' ? (
          /* Admin / Store Owner Dashboard */
          <AdminDashboard
            products={products}
            orders={orders}
            consultations={consultations}
            currency={currency}
            onUpdateProduct={handleUpdateProduct}
            onAddProduct={handleAddProduct}
            onDeleteProduct={handleDeleteProduct}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onUpdateConsultationStatus={handleUpdateConsultationStatus}
            onClose={() => handleTabChange('home')}
          />
        ) : activeTab === 'order-tracking' ? (
          /* Order Status & Verification Tracking Page */
          <OrderTrackingPage
            orders={orders}
            currency={currency}
            setActiveTab={handleTabChange}
            onSelectProduct={handleSelectProduct}
            initialOrderId={activeOrderId || undefined}
          />
        ) : activeTab === 'guides' ? (
          /* Horology Guides & Provenance Journal Index */
          <GuidesIndexPage />
        ) : activeTab === 'guide-detail' ? (
          /* Individual Horology Guide Detail View */
          (() => {
            const guide = EDITORIAL_GUIDES.find(g => g.slug === selectedGuideSlug) || EDITORIAL_GUIDES[0];
            return (
              <GuideDetailView
                guide={guide}
                products={products}
                onSelectProduct={handleSelectProduct}
              />
            );
          })()
        ) : null}
      </main>

      {/* Slide-Over Quick Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        currency={currency}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromBag}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setActiveTab('checkout');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onViewFullCart={() => {
          setIsCartOpen(false);
          setActiveTab('cart');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenPaymentPlanModal={(total) => {
          setPlanModalAmountEUR(total);
          setIsPaymentPlanModalOpen(true);
        }}
      />

      {/* Global Payment Plan Modal */}
      <PaymentPlanModal
        isOpen={isPaymentPlanModalOpen}
        onClose={() => setIsPaymentPlanModalOpen(false)}
        totalEUR={planModalAmountEUR || cartItems.reduce((acc, i) => acc + i.product.priceEUR * i.quantity, 0) || 15000}
        currency={currency}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        currency={currency}
        onToggleWishlist={handleToggleWishlist}
        onSelectProduct={handleSelectProduct}
        onMoveToBag={handleAddToBag}
      />

      {/* Live Predictive Search Modal */}
      <LiveSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={products}
        currency={currency}
        onSelectProduct={handleSelectProduct}
      />

      {/* Confidential Consultation Modal */}
      <ConsultationModal
        product={consultationProduct}
        currency={currency}
        isOpen={isConsultationModalOpen}
        onClose={() => {
          setIsConsultationModalOpen(false);
          setConsultationProduct(null);
        }}
        onSubmitConsultation={handleSubmitConsultation}
      />

      {/* Real-Time ExchangeRate-API Currency Converter Helper Modal */}
      <CurrencyConverterModal
        isOpen={isCurrencyModalOpen}
        onClose={() => setIsCurrencyModalOpen(false)}
        activeCurrency={currency}
        onSelectCurrency={(newCode) => {
          setCurrency(newCode);
          showToast(`Catalogue pricing converted to ${newCode}`);
        }}
        initialAmountEUR={currencyModalInitialEUR}
        productContextName={currencyModalProductName}
      />

      {/* Footer */}
      <Footer setActiveTab={handleTabChange} />

      {/* Mobile Bottom Bar for High-Performance Navigation */}
      <MobileBottomNav
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenConsultation={() => handleOpenConsultationModal()}
      />

      {/* Floating Luxury WhatsApp Concierge Widget */}
      <WhatsAppWidget onOpenConsultation={() => handleOpenConsultationModal()} />

    </div>
  );
}

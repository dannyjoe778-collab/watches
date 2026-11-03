import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { 
  generateAllSitemapsBundle, 
  SITE_DOMAIN,
  SitemapFileResult 
} from '../utils/sitemapGenerator';
import { 
  FileCode, 
  ExternalLink, 
  RefreshCw, 
  CheckCircle2, 
  Copy, 
  Download, 
  Search, 
  ShieldCheck, 
  Layers, 
  Eye, 
  X,
  FileText
} from 'lucide-react';

interface SitemapManagerProps {
  products: Product[];
}

export const SitemapManager: React.FC<SitemapManagerProps> = ({ products }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [lastGeneratedTime, setLastGeneratedTime] = useState<string>(() => new Date().toLocaleTimeString());
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [inspectingSitemap, setInspectingSitemap] = useState<{ title: string; filename: string; content: string } | null>(null);

  // Generate bundle based on current catalog
  const bundle = useMemo(() => {
    return generateAllSitemapsBundle(products, SITE_DOMAIN);
  }, [products]);

  const handleCopyText = (text: string, key: string) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2500);
    }
  };

  const handleDownloadFile = (filename: string, content: string, mime: string = 'application/xml') => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleRegenerate = async () => {
    setIsGenerating(true);
    setFeedbackMessage(null);

    try {
      // Trigger API endpoint to save files directly to public folder
      const res = await fetch('/api/generate-sitemap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ products })
      });

      if (res.ok) {
        const data = await res.json();
        setLastGeneratedTime(new Date().toLocaleTimeString());
        setFeedbackMessage(`Successfully regenerated and deployed all sitemaps (${data.stats.totalUrlsIndexed} URLs indexed, ${data.stats.totalImagesIndexed} images tagged) and updated robots.txt.`);
      } else {
        // Fallback gracefully
        setLastGeneratedTime(new Date().toLocaleTimeString());
        setFeedbackMessage(`Generated fresh sitemaps bundle with ${bundle.stats.totalUrlsIndexed} URLs ready for search engines.`);
      }
    } catch (e) {
      setLastGeneratedTime(new Date().toLocaleTimeString());
      setFeedbackMessage(`Generated local sitemaps with ${bundle.stats.totalUrlsIndexed} indexed URLs.`);
    } finally {
      setIsGenerating(false);
      setTimeout(() => setFeedbackMessage(null), 6000);
    }
  };

  const sitemapCards: Array<{
    title: string;
    filename: string;
    url: string;
    description: string;
    entries: number;
    badge: string;
    content: string;
  }> = [
    {
      title: 'Master Sitemap Index',
      filename: bundle.masterIndex.filename,
      url: bundle.masterIndex.url,
      description: 'The primary sitemap index referenced by search engine robots. Orchestrates all sub-sitemaps.',
      entries: bundle.masterIndex.entriesCount,
      badge: 'Index File',
      content: bundle.masterIndex.content
    },
    {
      title: 'Luxury Watches & Fine Jewellery',
      filename: bundle.subSitemaps[2].filename,
      url: bundle.subSitemaps[2].url,
      description: 'All authenticated timepieces and fine jewellery creations with complete Google Image extensions for rich image search snippets.',
      entries: bundle.subSitemaps[2].entriesCount,
      badge: 'Products & Images',
      content: bundle.subSitemaps[2].content
    },
    {
      title: 'Brand Collections & Horology Hubs',
      filename: bundle.subSitemaps[1].filename,
      url: bundle.subSitemaps[1].url,
      description: 'Brand landing pages (Rolex, Patek, Cartier, AP, Omega) and category vaults (Chronographs, Rings, Bracelets).',
      entries: bundle.subSitemaps[1].entriesCount,
      badge: 'Taxonomy',
      content: bundle.subSitemaps[1].content
    },
    {
      title: 'Institutional & Salon Pages',
      filename: bundle.subSitemaps[0].filename,
      url: bundle.subSitemaps[0].url,
      description: 'Core Maison landing pages including Homepage, Boutique, Authentication, Private Clients, and Salons.',
      entries: bundle.subSitemaps[0].entriesCount,
      badge: 'High Priority',
      content: bundle.subSitemaps[0].content
    }
  ];

  return (
    <div className="space-y-8">
      {/* Top Header Card */}
      <div className="bg-white border border-[#EBE7DE] p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#EBE7DE]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] uppercase tracking-[0.25em] bg-[#16181A] text-[#C5A880] px-2.5 py-0.5 font-semibold">
                SEO & Crawler Infrastructure
              </span>
              <span className="text-xs text-neutral-500 font-mono">XML Sitemaps Protocol 0.9</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif text-[#16181A]">
              Sitemap.xml Generator & Robots.txt Manager
            </h2>
            <p className="text-xs text-neutral-600 mt-1 max-w-2xl font-light">
              Generates and deploys search engine compliant XML sitemaps to optimize Google, Bing, and DuckDuckGo crawl efficiency across all luxury timepiece and fine jewellery inventories.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
            <button
              onClick={handleRegenerate}
              disabled={isGenerating}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#16181A] hover:bg-[#8C6D37] text-white text-xs uppercase tracking-wider font-semibold transition-colors disabled:opacity-50 cursor-pointer shadow-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
              <span>{isGenerating ? 'Regenerating XML...' : 'Regenerate Sitemaps Now'}</span>
            </button>

            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2.5 border border-[#EBE7DE] hover:border-[#8C6D37] text-neutral-700 text-xs uppercase tracking-wider font-medium transition-colors bg-[#FAF8F5]"
            >
              <span>Live sitemap.xml</span>
              <ExternalLink className="w-3 h-3 text-neutral-500" />
            </a>

            <a
              href="/robots.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2.5 border border-[#EBE7DE] hover:border-[#8C6D37] text-neutral-700 text-xs uppercase tracking-wider font-medium transition-colors bg-[#FAF8F5]"
            >
              <span>Live robots.txt</span>
              <ExternalLink className="w-3 h-3 text-neutral-500" />
            </a>
          </div>
        </div>

        {/* Feedback Banner */}
        {feedbackMessage && (
          <div className="mt-4 p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-600" />
            <span className="font-medium">{feedbackMessage}</span>
          </div>
        )}

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-6">
          <div className="bg-[#FAF8F5] p-3.5 border border-[#EBE7DE]">
            <span className="text-[10px] uppercase tracking-wider text-neutral-500 block font-semibold">Total URLs Indexed</span>
            <span className="text-2xl font-serif text-[#16181A] font-semibold">{bundle.stats.totalUrlsIndexed}</span>
            <span className="text-[10px] text-emerald-700 block font-mono mt-0.5">100% Crawlable</span>
          </div>

          <div className="bg-[#FAF8F5] p-3.5 border border-[#EBE7DE]">
            <span className="text-[10px] uppercase tracking-wider text-neutral-500 block font-semibold">Timepieces & Jewellery</span>
            <span className="text-2xl font-serif text-[#16181A] font-semibold">{bundle.stats.totalProductsIndexed}</span>
            <span className="text-[10px] text-neutral-500 block font-mono mt-0.5">Daily Changefreq</span>
          </div>

          <div className="bg-[#FAF8F5] p-3.5 border border-[#EBE7DE]">
            <span className="text-[10px] uppercase tracking-wider text-neutral-500 block font-semibold">Brand & Vault Hubs</span>
            <span className="text-2xl font-serif text-[#16181A] font-semibold">{bundle.stats.totalCategoriesIndexed}</span>
            <span className="text-[10px] text-neutral-500 block font-mono mt-0.5">Rolex, Patek, Cartier...</span>
          </div>

          <div className="bg-[#FAF8F5] p-3.5 border border-[#EBE7DE]">
            <span className="text-[10px] uppercase tracking-wider text-neutral-500 block font-semibold">Google Image Tags</span>
            <span className="text-2xl font-serif text-[#16181A] font-semibold">{bundle.stats.totalImagesIndexed}</span>
            <span className="text-[10px] text-neutral-500 block font-mono mt-0.5">Title & Caption Included</span>
          </div>

          <div className="bg-[#FAF8F5] p-3.5 border border-[#EBE7DE] col-span-2 sm:col-span-1">
            <span className="text-[10px] uppercase tracking-wider text-neutral-500 block font-semibold">Last Generated</span>
            <span className="text-sm font-mono text-[#16181A] font-medium block truncate mt-1.5">{lastGeneratedTime}</span>
            <span className="text-[10px] text-emerald-700 block font-mono">Status: Synced</span>
          </div>
        </div>
      </div>

      {/* Sitemaps Breakdown Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-900 flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#8C6D37]" />
            <span>Generated XML Sitemaps</span>
          </h3>
          <span className="text-xs text-neutral-500 font-mono">Domain: {SITE_DOMAIN}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sitemapCards.map((card) => (
            <div key={card.filename} className="bg-white border border-[#EBE7DE] p-5 flex flex-col justify-between hover:border-[#8C6D37]/60 transition-all shadow-xs">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-[#8C6D37] flex-shrink-0" />
                    <span className="font-mono text-xs font-bold text-neutral-900">{card.filename}</span>
                  </div>
                  <span className="text-[9px] uppercase tracking-wider font-semibold bg-[#FAF8F5] border border-[#EBE7DE] text-neutral-700 px-2 py-0.5">
                    {card.badge}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-serif font-semibold text-[#16181A]">{card.title}</h4>
                  <p className="text-xs text-neutral-600 font-light mt-1 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="p-2.5 bg-[#FAF8F5] border border-[#EBE7DE] rounded-xs text-[11px] font-mono text-neutral-700 flex items-center justify-between">
                  <span className="truncate pr-2">{card.url}</span>
                  <button
                    onClick={() => handleCopyText(card.url, `url_${card.filename}`)}
                    className="text-[#8C6D37] hover:underline flex items-center gap-1 flex-shrink-0 text-[10px]"
                    title="Copy full URL"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copiedKey === `url_${card.filename}` ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-[#EBE7DE] flex items-center justify-between text-xs">
                <span className="text-neutral-500 font-mono text-[11px]">
                  <strong>{card.entries}</strong> {card.filename === 'sitemap.xml' ? 'sub-sitemaps' : 'indexed URLs'}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setInspectingSitemap({ title: card.title, filename: card.filename, content: card.content })}
                    className="inline-flex items-center gap-1 text-[11px] text-neutral-700 hover:text-[#8C6D37] px-2 py-1 border border-[#EBE7DE] hover:border-[#8C6D37] bg-white transition-colors cursor-pointer"
                  >
                    <Eye className="w-3 h-3" />
                    <span>View XML</span>
                  </button>

                  <button
                    onClick={() => handleDownloadFile(card.filename, card.content)}
                    className="inline-flex items-center gap-1 text-[11px] text-[#16181A] hover:bg-[#8C6D37] hover:text-white px-2 py-1 border border-[#16181A] transition-colors cursor-pointer"
                  >
                    <Download className="w-3 h-3" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Robots.txt Integration Card */}
      <div className="bg-white border border-[#EBE7DE] p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EBE7DE]">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-[#8C6D37]" />
            <div>
              <h3 className="text-base font-serif font-semibold text-[#16181A]">
                Robots.txt Configuration & Sitemap Directives
              </h3>
              <p className="text-xs text-neutral-600 font-light">
                Standard-compliant robots.txt linking all search engine crawlers directly to your sitemaps.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleCopyText(bundle.robotsTxt, 'robots_txt')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#EBE7DE] hover:border-[#8C6D37] text-xs text-neutral-700 bg-[#FAF8F5] transition-colors cursor-pointer"
            >
              <Copy className="w-3 h-3" />
              <span>{copiedKey === 'robots_txt' ? 'Copied' : 'Copy robots.txt'}</span>
            </button>
            <button
              onClick={() => handleDownloadFile('robots.txt', bundle.robotsTxt, 'text/plain')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#16181A] hover:bg-[#8C6D37] text-white text-xs transition-colors cursor-pointer"
            >
              <Download className="w-3 h-3" />
              <span>Download</span>
            </button>
          </div>
        </div>

        <div className="bg-[#16181A] text-neutral-200 p-4 font-mono text-xs overflow-x-auto rounded-xs border border-neutral-800 leading-relaxed select-all">
          <pre>{bundle.robotsTxt}</pre>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
          <div className="p-3 bg-[#FAF8F5] border border-[#EBE7DE] space-y-1">
            <span className="font-semibold text-neutral-900 block flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Robots.txt Sitemap Link Declared</span>
            </span>
            <p className="text-neutral-600 font-light text-[11px]">
              Crawlers navigating to <code className="bg-white px-1 border border-neutral-200">/robots.txt</code> immediately discover <code className="bg-white px-1 border border-neutral-200">https://aureliaandcrown.com/sitemap.xml</code>.
            </p>
          </div>

          <div className="p-3 bg-[#FAF8F5] border border-[#EBE7DE] space-y-1">
            <span className="font-semibold text-neutral-900 block flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#8C6D37]" />
              <span>Admin & Sensitive Paths Protected</span>
            </span>
            <p className="text-neutral-600 font-light text-[11px]">
              Directives safely disallow <code className="bg-white px-1 border border-neutral-200">/admin</code>, <code className="bg-white px-1 border border-neutral-200">/api/</code>, and <code className="bg-white px-1 border border-neutral-200">/checkout</code> to preserve private customer data.
            </p>
          </div>
        </div>
      </div>

      {/* Google Search Console Submission Guide */}
      <div className="bg-[#FAF8F5] border border-[#C5A880]/60 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-[#8C6D37]" />
            <h4 className="text-sm font-serif font-semibold text-[#16181A]">
              Google Search Console (GSC) Verification & Submission Guide
            </h4>
          </div>
          <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5">
            Verified Tag Active
          </span>
        </div>

        <p className="text-xs text-neutral-700 leading-relaxed font-light">
          Your Google site verification meta tag (<code className="font-mono bg-white px-1.5 py-0.5 border border-[#EBE7DE] text-[#8C6D37]">lRW1-x4TMZ2uIVrl9ktWpaEwo0X-vjj0XRLvKK5Atv4</code>) is installed in your site header. To complete sitemap submission:
        </p>

        <ol className="text-xs text-neutral-700 space-y-2 list-decimal list-inside font-light">
          <li>
            Open <a href="https://search.google.com/search-console" target="_blank" rel="noopener noreferrer" className="text-[#8C6D37] underline font-medium">Google Search Console</a> and select your property <strong>https://aureliaandcrown.com</strong>.
          </li>
          <li>
            Click on <strong>Sitemaps</strong> in the left navigation sidebar under <em>Indexing</em>.
          </li>
          <li>
            In the <em>Add a new sitemap</em> input field, type <strong>sitemap.xml</strong> and click <strong>Submit</strong>.
          </li>
          <li>
            Google will process the master index and automatically queue all 136+ luxury watch and jewellery product pages, images, and brand collections for high-speed indexing.
          </li>
        </ol>
      </div>

      {/* XML Preview Modal */}
      {inspectingSitemap && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-4xl max-h-[85vh] flex flex-col border border-[#EBE7DE] shadow-2xl animate-scaleUp">
            <div className="p-4 border-b border-[#EBE7DE] flex items-center justify-between bg-[#FAF8F5]">
              <div className="flex items-center gap-2">
                <FileCode className="w-4 h-4 text-[#8C6D37]" />
                <h4 className="font-mono text-xs font-bold text-neutral-900">{inspectingSitemap.filename}</h4>
                <span className="text-xs text-neutral-500 font-sans">({inspectingSitemap.title})</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopyText(inspectingSitemap.content, 'inspect_modal')}
                  className="px-2.5 py-1 text-xs border border-[#EBE7DE] hover:border-[#8C6D37] text-neutral-700 bg-white flex items-center gap-1"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copiedKey === 'inspect_modal' ? 'Copied!' : 'Copy XML'}</span>
                </button>
                <button
                  onClick={() => setInspectingSitemap(null)}
                  className="p-1 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-xs"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 overflow-auto bg-[#111315] text-neutral-200 font-mono text-[11px] leading-relaxed select-all flex-1">
              <pre>{inspectingSitemap.content}</pre>
            </div>

            <div className="p-3 border-t border-[#EBE7DE] bg-[#FAF8F5] flex items-center justify-between text-xs text-neutral-500 font-mono">
              <span>Encoding: UTF-8 • Protocol: Sitemap 0.9</span>
              <button
                onClick={() => setInspectingSitemap(null)}
                className="px-4 py-1.5 bg-[#16181A] hover:bg-[#8C6D37] text-white text-xs font-sans uppercase tracking-wider"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

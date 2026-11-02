import React, { useState } from 'react';
import { MessageSquare, Phone, X, Send, Sparkles, Clock, ShieldCheck, Check } from 'lucide-react';
import { MAISON_CONTACT } from '../data/contactInfo';
import siteIcon from '../assets/images/site_icon.jpg';

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className} 
    aria-hidden="true"
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M9.11 7.33C8.94 7.33 8.66 7.4 8.42 7.66C8.18 7.92 7.5 8.56 7.5 9.87C7.5 11.18 8.45 12.45 8.58 12.63C8.72 12.8 10.45 15.46 13.1 16.61C13.73 16.88 14.22 17.04 14.61 17.16C15.24 17.36 15.82 17.33 16.27 17.27C16.78 17.19 17.82 16.64 18.04 16.03C18.25 15.41 18.25 14.88 18.19 14.77C18.12 14.66 17.95 14.6 17.69 14.47C17.43 14.34 16.17 13.72 15.94 13.63C15.7 13.55 15.54 13.51 15.37 13.76C15.2 14.02 14.73 14.57 14.59 14.73C14.44 14.9 14.3 14.92 14.05 14.79C13.79 14.66 12.97 14.39 12 13.53C11.24 12.86 10.73 12.03 10.58 11.77C10.43 11.51 10.56 11.38 10.69 11.25C10.81 11.13 10.95 10.95 11.08 10.79C11.21 10.63 11.25 10.51 11.34 10.34C11.42 10.17 11.38 10.02 11.32 9.9C11.25 9.77 10.74 8.5 10.53 7.97C10.32 7.47 10.11 7.53 9.95 7.53C9.8 7.53 9.63 7.51 9.46 7.51C9.28 7.51 9.11 7.33 9.11 7.33Z" />
  </svg>
);

interface WhatsAppWidgetProps {
  onOpenConsultation?: () => void;
}

export const WhatsAppWidget: React.FC<WhatsAppWidgetProps> = ({ onOpenConsultation }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState('');
  const [showTooltip, setShowTooltip] = useState(true);

  const presets = [
    { label: 'Rolex & Patek Philippe Inquiries', query: 'Hello Aurelia & Crown, I am inquiring about rare timepiece allocations and catalogue availability.' },
    { label: 'Fine Jewellery & Bespoke Gems', query: 'Hello Aurelia & Crown, I would like to speak with a high jewellery advisor regarding bespoke pieces.' },
    { label: 'Private Salon Viewing Appointment', query: 'Hello Aurelia & Crown, I would like to reserve a discreet private viewing at one of your European salons.' },
    { label: 'Consignment & Valuation Desk', query: 'Hello Aurelia & Crown, I am interested in consigning or valuing an exceptional piece from my personal collection.' },
  ];

  const handleOpenWhatsApp = (text?: string) => {
    const messageToSend = text || customMessage.trim() || 'Hello Aurelia & Crown, I would like to inquire about your private collection and client services.';
    const url = MAISON_CONTACT.getWhatsAppUrl(messageToSend);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* Floating Trigger Button & Tooltip (Positioned above MobileBottomNav on mobile) */}
      <div className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5">
        
        {/* Subtle Luxury Invitation Pill (can be dismissed) */}
        {!isOpen && showTooltip && (
          <div className="hidden sm:flex items-center gap-2.5 bg-[#16181A] text-[#FAF8F5] py-2 px-3.5 shadow-2xl border border-[#C5A880]/50 rounded-full animate-fade-in text-xs max-w-xs transition-all hover:border-[#C5A880]">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
            <button 
              onClick={() => { setIsOpen(true); setShowTooltip(false); }}
              className="text-left font-light tracking-wide hover:text-[#C5A880] transition-colors"
            >
              <span className="font-semibold text-[#C5A880] block text-[11px] uppercase tracking-wider">Direct WhatsApp Line</span>
              <span className="text-[11px] text-neutral-300">{MAISON_CONTACT.phoneDisplay}</span>
            </button>
            <button 
              onClick={() => setShowTooltip(false)} 
              className="text-neutral-400 hover:text-white p-0.5 ml-1"
              aria-label="Dismiss notice"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Main Floating Trigger Button */}
        <button
          onClick={() => {
            setIsOpen(!isOpen);
            setShowTooltip(false);
          }}
          className={`relative group flex items-center justify-center p-3.5 sm:p-4 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.3)] transition-all duration-300 transform hover:scale-105 ${
            isOpen 
              ? 'bg-[#16181A] text-[#C5A880] border border-[#C5A880]' 
              : 'bg-[#25D366] hover:bg-[#20ba5a] text-white border-2 border-white/80'
          }`}
          aria-label={isOpen ? 'Close WhatsApp Concierge' : 'Open WhatsApp Concierge'}
          title="Direct WhatsApp Concierge: +31 970 1025 7455"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <div className="relative">
              <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
              {/* Online pulsing dot */}
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-300 border-2 border-white rounded-full animate-ping" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full" />
            </div>
          )}
        </button>
      </div>

      {/* Interactive Luxury Concierge Drawer / Card */}
      {isOpen && (
        <div className="fixed bottom-36 right-4 sm:bottom-24 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 max-w-sm bg-[#FAF8F5] border border-[#EBE7DE] shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          
          {/* Card Header: Aurelia & Crown Brand & Online Indicator */}
          <div className="bg-[#111315] text-[#FAF8F5] p-4 border-b border-[#2A2D32] relative">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-[#C5A880]/70 bg-[#16181A] flex-shrink-0 shadow-sm">
                  <img src={siteIcon} alt="Aurelia & Crown Crest" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-sm font-serif tracking-[0.12em] uppercase text-[#FAF8F5] font-light leading-snug">
                    AURELIA & CROWN
                  </h4>
                  <p className="text-[10px] uppercase tracking-wider text-[#C5A880] font-medium">
                    Private Client Concierge
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="text-neutral-400 hover:text-white p-1 transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Live Status Row */}
            <div className="mt-3 pt-2.5 border-t border-[#2A2D32]/80 flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Desk Active • Typically replies instantly</span>
              </div>
              <span className="text-[#C5A880] font-mono text-[10px]">{MAISON_CONTACT.phoneDisplay}</span>
            </div>
          </div>

          {/* Card Body: Chat Simulation & Instant Starters */}
          <div className="p-4 bg-[#F5F2EB]/50 space-y-3.5 max-h-[65vh] overflow-y-auto">
            
            {/* Salon Message Bubble */}
            <div className="bg-white p-3.5 border border-[#EBE7DE] shadow-xs text-xs space-y-1.5 rounded-br-lg rounded-tr-lg rounded-tl-lg">
              <div className="flex items-center justify-between text-[10px] text-neutral-400 uppercase tracking-wider font-semibold">
                <span className="text-[#8C6D37]">Senior Curator Desk</span>
                <span>Just Now</span>
              </div>
              <p className="text-neutral-700 leading-relaxed font-light">
                Welcome to Aurelia & Crown. How may our European horology & high jewellery curators assist your acquisition today?
              </p>
              <div className="pt-1 flex items-center gap-2 text-[10px] text-neutral-500">
                <ShieldCheck className="w-3 h-3 text-[#8C6D37]" />
                <span>Discreet encrypted advisory under GDPR</span>
              </div>
            </div>

            {/* Presets Quick Buttons */}
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase tracking-widest text-[#8C6D37] font-semibold block px-0.5">
                Quick Inquiries:
              </span>
              <div className="grid grid-cols-1 gap-1.5">
                {presets.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleOpenWhatsApp(preset.query)}
                    className="w-full text-left text-xs bg-white hover:bg-[#FAF8F5] hover:border-[#8C6D37] border border-[#EBE7DE] p-2.5 transition-all text-neutral-800 flex items-center justify-between group"
                  >
                    <span className="font-light text-[11px] group-hover:text-[#16181A]">{preset.label}</span>
                    <WhatsAppIcon className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#25D366] transition-colors flex-shrink-0" />
                  </button>
                ))}
              </div>
            </div>

            {/* Direct Message Input */}
            <div className="pt-2 border-t border-[#EBE7DE] space-y-2">
              <label className="block text-[10px] uppercase tracking-wider text-neutral-600 font-semibold">
                Or Send a Custom Inquiry:
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleOpenWhatsApp();
                    }
                  }}
                  placeholder="e.g. Inquiring about Daytona 116500LN..."
                  className="flex-1 bg-white border border-[#EBE7DE] px-3 py-2 text-xs text-[#16181A] placeholder-neutral-400 focus:outline-none focus:border-[#8C6D37]"
                />
                <button
                  type="button"
                  onClick={() => handleOpenWhatsApp()}
                  className="bg-[#25D366] hover:bg-[#20ba5a] text-white p-2.5 transition-colors flex-shrink-0 flex items-center justify-center shadow-xs"
                  aria-label="Send WhatsApp"
                  title="Send via WhatsApp"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Direct Action Buttons Footer */}
            <div className="pt-2 border-t border-[#EBE7DE] flex flex-col gap-2">
              <button
                type="button"
                onClick={() => handleOpenWhatsApp()}
                className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white py-2.5 px-4 text-xs uppercase tracking-widest font-semibold transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Open WhatsApp ({MAISON_CONTACT.phoneDisplay})</span>
              </button>

              <div className="flex items-center justify-between text-[11px] px-1 text-neutral-600 pt-1">
                <a
                  href={MAISON_CONTACT.phoneTelLink}
                  className="flex items-center gap-1.5 hover:text-[#8C6D37] transition-colors"
                >
                  <Phone className="w-3 h-3 text-[#8C6D37]" />
                  <span>Call: <strong className="text-neutral-900">{MAISON_CONTACT.phoneDisplay}</strong></span>
                </a>

                {onOpenConsultation && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onOpenConsultation();
                    }}
                    className="text-[#8C6D37] hover:underline uppercase tracking-wider text-[10px] font-semibold"
                  >
                    Private Dossier Form →
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export const WhatsAppClickButton: React.FC<{
  message?: string;
  variant?: 'gold' | 'emerald' | 'outline' | 'compact';
  label?: string;
  className?: string;
}> = ({
  message,
  variant = 'emerald',
  label = 'Chat on WhatsApp',
  className = ''
}) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const url = MAISON_CONTACT.getWhatsAppUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (variant === 'compact') {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center gap-1.5 text-xs text-[#25D366] hover:underline font-medium ${className}`}
        title={`WhatsApp: ${MAISON_CONTACT.phoneDisplay}`}
      >
        <WhatsAppIcon className="w-3.5 h-3.5 flex-shrink-0" />
        <span>{label}</span>
      </button>
    );
  }

  if (variant === 'gold') {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={`bg-[#8C6D37] hover:bg-[#16181A] text-white py-2.5 px-4 text-xs uppercase tracking-widest font-semibold transition-colors flex items-center justify-center gap-2 shadow-xs ${className}`}
      >
        <WhatsAppIcon className="w-4 h-4 text-white" />
        <span>{label}</span>
      </button>
    );
  }

  if (variant === 'outline') {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={`border border-[#25D366] text-[#1c9649] hover:bg-[#25D366] hover:text-white py-2.5 px-4 text-xs uppercase tracking-wider font-semibold transition-colors flex items-center justify-center gap-2 bg-transparent ${className}`}
      >
        <WhatsAppIcon className="w-4 h-4" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`bg-[#25D366] hover:bg-[#20ba5a] text-white py-3 px-5 text-xs uppercase tracking-widest font-semibold transition-colors flex items-center justify-center gap-2 shadow-sm ${className}`}
    >
      <WhatsAppIcon className="w-4 h-4" />
      <span>{label}</span>
    </button>
  );
};

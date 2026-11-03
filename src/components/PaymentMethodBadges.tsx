import React from 'react';

interface PaymentMethodBadgeProps {
  className?: string;
  variant?: 'dark' | 'light' | 'mono';
  size?: 'sm' | 'md' | 'lg';
  showLabels?: boolean;
}

export const PaymentMethodBadges: React.FC<PaymentMethodBadgeProps> = ({
  className = '',
  variant = 'dark',
  size = 'md',
  showLabels = true
}) => {
  const sizeClasses = {
    sm: 'h-6 px-2 text-[10px]',
    md: 'h-7 px-2.5 text-[11px]',
    lg: 'h-8 px-3 text-xs'
  }[size];

  const containerBg = variant === 'dark'
    ? 'bg-[#1A1D20] border-[#2E3238] text-neutral-300'
    : 'bg-white border-neutral-200 text-neutral-800 shadow-xs';

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {/* Bank Transfer (SEPA / SWIFT) */}
      <div 
        title="Direct Bank Transfer (SEPA & SWIFT Wire)"
        className={`inline-flex items-center justify-center rounded-sm border font-semibold ${sizeClasses} ${containerBg} hover:border-[#C5A880]/60 transition-colors`}
      >
        <svg className="w-3.5 h-3.5 mr-1.5 text-[#C5A880] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 21h18"/>
          <path d="M3 10h18"/>
          <path d="M5 6l7-3 7 3"/>
          <path d="M4 10v11"/>
          <path d="M20 10v11"/>
          <path d="M8 14v4"/>
          <path d="M12 14v4"/>
          <path d="M16 14v4"/>
        </svg>
        <span className="font-medium tracking-tight">Bank Transfer</span>
        <span className="text-[9px] uppercase tracking-wider text-neutral-400 ml-1 font-mono">SEPA/SWIFT</span>
      </div>

      {/* USDT (Tether) */}
      <div 
        title="USDT (Tether USD - TRC20 / ERC20)"
        className={`inline-flex items-center justify-center rounded-sm border font-semibold ${sizeClasses} ${containerBg} hover:border-[#26A17B]/60 transition-colors`}
      >
        <span className="w-4 h-4 rounded-full bg-[#26A17B] text-white flex items-center justify-center text-[9px] font-black mr-1.5 flex-shrink-0 font-sans shadow-xs">
          ₮
        </span>
        <span className="font-bold text-[#26A17B] tracking-tight">USDT</span>
        {showLabels && <span className="text-[9px] text-neutral-400 ml-1 font-mono">TRC/ERC</span>}
      </div>

      {/* BTC (Bitcoin) */}
      <div 
        title="BTC (Bitcoin Native)"
        className={`inline-flex items-center justify-center rounded-sm border font-semibold ${sizeClasses} ${containerBg} hover:border-[#F7931A]/60 transition-colors`}
      >
        <span className="w-4 h-4 rounded-full bg-[#F7931A] text-white flex items-center justify-center text-[10px] font-black mr-1.5 flex-shrink-0 font-serif shadow-xs">
          ₿
        </span>
        <span className="font-bold text-[#F7931A] tracking-tight">BTC</span>
        {showLabels && <span className="text-[9px] text-neutral-400 ml-1 font-mono">Bitcoin</span>}
      </div>

      {/* USDC (USD Coin) */}
      <div 
        title="USDC (USD Coin - ERC20 / Solana)"
        className={`inline-flex items-center justify-center rounded-sm border font-semibold ${sizeClasses} ${containerBg} hover:border-[#2775CA]/60 transition-colors`}
      >
        <span className="w-4 h-4 rounded-full bg-[#2775CA] text-white flex items-center justify-center text-[9px] font-black mr-1.5 flex-shrink-0 font-sans shadow-xs">
          $
        </span>
        <span className="font-bold text-[#2775CA] tracking-tight">USDC</span>
        {showLabels && <span className="text-[9px] text-neutral-400 ml-1 font-mono">USD Coin</span>}
      </div>

      {/* Encrypted Escrow Seal */}
      <div 
        title="Institutional Escrow & Multi-Signature Protection"
        className={`inline-flex items-center justify-center rounded-sm border border-emerald-900/60 bg-emerald-950/20 text-emerald-400 ${sizeClasses}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse" />
        <span className="text-[9px] uppercase tracking-wider font-medium">Escrow Protected</span>
      </div>
    </div>
  );
};

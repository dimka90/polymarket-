import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, BarChart2 } from 'lucide-react';

interface Market {
  condition_id: string;
  question?: string;
  description?: string;
  active: boolean;
  closed: boolean;
  image?: string;
  outcomePrices?: string[];
}

interface MarketCardProps {
  market: Market;
}

const MarketCard: React.FC<MarketCardProps> = ({ market }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card hover-glow flex flex-col h-full bg-white/[0.02] border-white/5 overflow-hidden"
    >
      {/* Visual Header / Type */}
      <div className="h-1.5 w-full bg-gradient-to-r from-accent-primary to-accent-secondary opacity-60" />
      
      <div className="p-5 flex flex-col h-full gap-4">
        {/* Top Info */}
        <div className="flex justify-between items-center">
          <div className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-tight uppercase ${market.active ? 'bg-success/10 text-success border border-success/20' : 'bg-white/5 text-secondary border border-white/10'}`}>
            {market.active ? 'Live' : 'Closed'}
          </div>
          <div className="flex items-center gap-1.5 text-secondary opacity-60">
            <BarChart2 size={12} />
            <span className="text-[10px] font-mono">{market.condition_id.slice(0, 8)}...</span>
          </div>
        </div>

        {/* Question */}
        <div className="flex-grow">
          <h3 className="text-base font-semibold leading-snug line-clamp-2 text-white/90 group-hover:text-white transition-colors">
            {market.question || "Market Identification Pending"}
          </h3>
          <p className="text-xs text-secondary mt-2 line-clamp-2 leading-relaxed opacity-80">
            {market.description || "Detailed analysis for this market is currently being processed."}
          </p>
        </div>

        {/* Pricing & Footer */}
        <div className="pt-4 border-t border-white/5 flex items-end justify-between">
          <div className="flex flex-col gap-0.5">
            <span className="text-[9px] uppercase tracking-widest text-secondary font-medium">Outcome Price</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-black font-mono tracking-tighter text-accent-primary">
                {market.outcomePrices ? (parseFloat(market.outcomePrices[0]) * 100).toFixed(1) : '00.0'}
              </span>
              <span className="text-[10px] font-bold text-accent-primary opacity-70">%</span>
            </div>
          </div>
          
          <button className="bg-white/5 hover:bg-white/10 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg border border-white/10 transition-all flex items-center gap-1.5">
            Details <TrendingUp size={10} className="text-accent-secondary" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default MarketCard;

import { useState } from 'react';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { LayoutGrid, RefreshCcw, Search, Info } from 'lucide-react';
import MarketCard from './components/MarketCard';
import './index.css';

const queryClient = new QueryClient();

const MOCK_MARKETS = [
  {
    condition_id: 'btc-100k',
    question: 'Will Bitcoin reach $100k in 2026?',
    description: 'This market resolves to Yes if Bitcoin (BTC) reaches a price of $100,000 USD at any point in 2026.',
    active: true,
    closed: false,
    outcomePrices: ['0.65', '0.35']
  },
  {
    condition_id: 'eth-shanghai',
    question: 'Ethereum Layer 2 TVL to exceed $100B?',
    description: 'Resolves to Yes if the total value locked in Ethereum Layer 2 solutions exceeds $100B.',
    active: true,
    closed: false,
    outcomePrices: ['0.42', '0.58']
  },
  {
    condition_id: 'poly-clob',
    question: 'Polymarket CLOB to handle 1M trades today?',
    description: 'Resolves to Yes if the total trade count on the CLOB exceeds 1,000,000 within a 24-hour period.',
    active: true,
    closed: false,
    outcomePrices: ['0.88', '0.12']
  },
  {
    condition_id: 'solana-fire',
    question: 'Solana to flip Ethereum in Monthly DEX Volume?',
    description: 'Resolves to Yes if Solana monthly DEX volume exceeds Ethereum monthly DEX volume in 2026.',
    active: true,
    closed: false,
    outcomePrices: ['0.30', '0.70']
  },
  {
    condition_id: 'fed-rates',
    question: 'Fed to cut interest rates in Q1 2026?',
    description: 'Resolves to Yes if the Federal Reserve announces at least one rate cut in the first quarter of 2026.',
    active: true,
    closed: false,
    outcomePrices: ['0.55', '0.45']
  },
  {
    condition_id: 'ai-agi',
    question: 'OpenAI to release a GPT-5 model by June?',
    description: 'Resolves to Yes if OpenAI officially releases or announces a model named GPT-5 by June 30, 2026.',
    active: true,
    closed: false,
    outcomePrices: ['0.72', '0.28']
  },
  {
    condition_id: 'spacex-starship',
    question: 'SpaceX Starship to successfully land on Mars?',
    description: 'Resolves to Yes if a SpaceX Starship completes a landing on Mars in 2026.',
    active: true,
    closed: false,
    outcomePrices: ['0.15', '0.85']
  },
  {
    condition_id: 'apple-vr',
    question: 'Apple Vision Pro 2 announced in 2026?',
    description: 'Resolves to Yes if Apple officially announces the second generation of Vision Pro.',
    active: true,
    closed: false,
    outcomePrices: ['0.48', '0.52']
  },
  {
    condition_id: 'tesla-robotaxi',
    question: 'Tesla Robotaxi service live in 3+ US cities?',
    description: 'Resolves to Yes if Tesla launches a public Robotaxi service in at least 3 US cities by end of 2026.',
    active: true,
    closed: false,
    outcomePrices: ['0.25', '0.75']
  },
  {
    condition_id: 'world-cup',
    question: 'Brazil to win the 2026 FIFA World Cup?',
    description: 'Resolves to Yes if Brazil wins the FIFA World Cup final in 2026.',
    active: true,
    closed: false,
    outcomePrices: ['0.20', '0.80']
  }
];

function MarketDashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const { data: markets, isLoading, isError, refetch } = useQuery({
    queryKey: ['markets'],
    queryFn: async () => {
      try {
        const response = await axios.get('/api/markets', {
          params: { limit: 100 } // Increasing limit for better pagination variety
        });
        const marketsData = response.data.data || response.data;
        return Array.isArray(marketsData) && marketsData.length > 0 ? marketsData : MOCK_MARKETS;
      } catch (err) {
        console.warn("Failed to fetch markets, using fallback data", err);
        return MOCK_MARKETS;
      }
    },
  });

  const filteredMarkets = (markets || MOCK_MARKETS).filter((m: any) => 
    m.question?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredMarkets.length / itemsPerPage);
  const paginatedMarkets = filteredMarkets.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="min-h-screen p-6 md:p-12 max-w-7xl mx-auto">
      {/* Header */}
      <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-accent-primary">
            <LayoutGrid size={24} />
            <span className="text-xs font-bold uppercase tracking-[0.2em] opacity-80">Institutional Terminal</span>
          </div>
          <h1 className="text-5xl font-black tracking-tight leading-none">
            Prediction <span className="gradient-text">CLOB</span>
          </h1>
          <p className="text-secondary max-w-md text-sm leading-relaxed opacity-60">
            A high-performance algorithmic interface for real-time market prediction and liquidity analysis.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
          <div className="relative group w-full sm:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary group-focus-within:text-accent-primary transition-colors" size={16} />
            <input 
              type="text" 
              placeholder="Search assets..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-white/[0.03] border border-white/10 rounded-xl py-3 pl-12 pr-6 outline-none focus:border-accent-primary/30 focus:bg-white/[0.05] transition-all w-full text-sm font-medium"
            />
          </div>
          <button 
            onClick={() => refetch()}
            className="bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl px-6 py-3 text-sm font-bold flex items-center justify-center gap-2 transition-all w-full sm:w-auto"
          >
            <RefreshCcw size={16} /> Sync
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-80 gap-6">
            <div className="w-10 h-10 border-2 border-accent-primary/20 border-t-accent-primary rounded-full animate-spin" />
            <p className="text-secondary text-sm font-medium tracking-wide animate-pulse">Establishing Connection...</p>
          </div>
        ) : isError ? (
          <div className="glass-card p-12 text-center flex flex-col items-center gap-6 border-red-500/10 max-w-xl mx-auto">
            <div className="bg-red-500/5 p-5 rounded-full text-red-400">
              <Info size={32} />
            </div>
            <div className="space-y-2">
              <p className="text-lg font-bold text-white/90">Gateway Timeout</p>
              <p className="text-sm text-secondary">Unable to synchronize with the CLOB network. Please verify your network configuration.</p>
            </div>
            <button onClick={() => refetch()} className="btn-primary px-8 py-3">Retry Reconnection</button>
          </div>
        ) : (
          <>
            <div className="market-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {paginatedMarkets.map((market: any) => (
                <MarketCard key={market.condition_id} market={market} />
              ))}
            </div>

            {filteredMarkets.length === 0 && (
              <div className="py-32 text-center space-y-4 opacity-40">
                <Search size={48} className="mx-auto text-accent-secondary" />
                <p className="text-lg font-medium">No results matched your parameters.</p>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-16 flex items-center justify-center gap-2">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg bg-white/5 border border-white/10 disabled:opacity-20 hover:bg-white/10 transition-colors"
                >
                  <RefreshCcw size={16} className="-scale-x-100" />
                </button>
                <div className="flex items-center gap-1 mx-4">
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${currentPage === i + 1 ? 'bg-accent-primary text-black' : 'bg-white/5 text-secondary hover:bg-white/10'}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg bg-white/5 border border-white/10 disabled:opacity-20 hover:bg-white/10 transition-colors"
                >
                  <RefreshCcw size={16} />
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-secondary opacity-40">
        <p>System Status: Operational • v2.1.0-Institutional</p>
        <p>© 2026 Prediction Terminal • All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MarketDashboard />
    </QueryClientProvider>
  );
}

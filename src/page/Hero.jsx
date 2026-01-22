import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import Dashboard from '../components/Dashboard';
import { useAccount, useBalance } from 'wagmi'; // Added for Phase 2
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, ShieldCheck, Zap, Globe,
  Terminal, Activity, Lock, Cpu, ChevronDown
} from 'lucide-react';

// --- ANIMATION VARIANTS ---
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  // Phase 2 State Logic
  const { address, isConnected } = useAccount();
  const { data: balance } = useBalance({ address });

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-sans">

      {/* --- LIVE TICKER --- */}
      <div className="h-10 bg-neutral-900 border-b border-white/10 flex items-center overflow-hidden whitespace-nowrap relative z-50">
        <div className="flex animate-marquee hover:pause">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-12 px-6">
              <TickerItem symbol="BTC" price="$64,231.40" change="+2.4%" />
              <TickerItem symbol="ETH" price="$3,452.12" change="+1.8%" />
              <TickerItem symbol="SOL" price="$148.90" change="-0.5%" down />
              <TickerItem symbol="UNI" price="$12.40" change="+4.2%" />
              <TickerItem symbol="AAVE" price="$98.20" change="+1.1%" />
              <TickerItem symbol="LINK" price="$18.40" change="+0.9%" />
            </div>
          ))}
        </div>
      </div>

      {/* --- NAVBAR --- */}
      <nav className="sticky top-0 z-40 border-b border-white/5 bg-black/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white flex items-center justify-center rounded-sm">
              <Terminal className="w-5 h-5 text-black" />
            </div>
            <span className="text-lg font-bold tracking-tight">NEXUS<span className="text-neutral-500">PRO</span></span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-xs font-medium uppercase tracking-widest text-neutral-400">
            {['Protocol', 'Governance', 'Developers', 'Community'].map((link) => (
              <a key={link} href="#" className="hover:text-white transition-colors">
                {link}
              </a>
            ))}
          </div>

          <ConnectButton accountStatus="address" showBalance={false} />
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <div className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="relative max-w-7xl mx-auto px-6 pt-32 pb-40 grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left Column (Dynamic Content) */}
          <AnimatePresence mode="wait">
            {!isConnected ? (
              <motion.div key="marketing" variants={fadeUp} className="space-y-10 z-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-[1px] bg-white/50" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">Decentralized Infrastructure</span>
                </div>
                <h1 className="text-7xl md:text-9xl font-medium tracking-tighter leading-[0.85] mix-blend-exclusion">PURE <br /> LIQUIDITY</h1>
                <p className="text-xl text-neutral-400 max-w-md leading-relaxed font-light">The institutional standard for on-chain trading. Zero slippage. Audited security. Total sovereignty.</p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <ConnectButton.Custom>
                    {({ openConnectModal }) => (
                      <button onClick={openConnectModal} className="px-8 py-4 bg-white text-black text-sm font-bold flex items-center gap-3 hover:bg-neutral-200 transition-colors">
                        INITIALIZE TRADING <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </ConnectButton.Custom>
                </div>
              </motion.div>
            ) : (
              <motion.div key="dashboard" variants={fadeUp} className="z-10 w-full">
                <Dashboard address={address} balance={balance} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Right Column: The "Monolith" Visual (Dynamic Content) */}
          <motion.div style={{ y: y1 }} className="relative hidden lg:block h-[600px] perspective-1000">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[500px] bg-[#0A0A0A] border border-white/20 z-30 shadow-2xl flex flex-col justify-between p-8 group hover:-translate-y-4 transition-transform duration-500">
              <div className="flex justify-between items-start">
                <Activity className={`${isConnected ? 'text-green-500' : 'text-white'} w-8 h-8`} />
                <div className="text-right">
                  <p className="text-xs text-neutral-500 uppercase tracking-wider">{isConnected ? 'Wallet Balance' : 'Net APY'}</p>
                  <p className="text-3xl font-mono">
                    {isConnected ? `${parseFloat(balance?.formatted || '0').toFixed(3)} ${balance?.symbol}` : '12.4%'}
                  </p>
                </div>
              </div>

              <div className="h-32 flex items-end gap-1 border-b border-white/10 pb-4">
                {[40, 65, 50, 80, 55, 90, 100].map((h, i) => (
                  <div key={i} style={{ height: `${h}%` }} className={`flex-1 transition-colors ${isConnected ? 'bg-green-500/20 hover:bg-green-500' : 'bg-white/10 hover:bg-white'}`} />
                ))}
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500">{isConnected ? 'Network' : 'ETH / USDC'}</span>
                  <span className="font-mono text-xs">{isConnected ? 'Ethereum Mainnet' : '$24,000,000 Vol'}</span>
                </div>
                <button className={`w-full py-3 transition-colors text-xs font-bold uppercase tracking-wider ${isConnected ? 'bg-white text-black hover:bg-neutral-200' : 'bg-white/10 hover:bg-white hover:text-black'}`}>
                  {isConnected ? 'Execute Trade' : 'Connect to Start'}
                </button>
              </div>
            </div>

            <div className="absolute top-1/2 left-1/2 -translate-x-[45%] -translate-y-[48%] w-[350px] h-[500px] bg-neutral-900 border border-white/10 z-20 opacity-60" />
            <div className="absolute top-1/2 left-1/2 -translate-x-[40%] -translate-y-[46%] w-[350px] h-[500px] bg-neutral-800 border border-white/5 z-10 opacity-30" />
          </motion.div>
        </motion.div>
      </div>

      {/* --- STATS STRIP --- */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-white/10 bg-black">
        <StatBox label="Total Volume" value="$42B+" />
        <StatBox label="Trades (24h)" value="1.2M" />
        <StatBox label="Active Wallets" value="850K" />
        <StatBox label="Integrations" value="140+" last />
      </div>

      {/* --- EDUCATION / ABOUT SECTION --- */}
      <section className="py-32 bg-black relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20">
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight mb-6">BUILT FOR <span className="text-neutral-600">SOVEREIGNTY.</span></h2>
            <p className="text-xl text-neutral-400 max-w-2xl font-light">We believe financial systems should be open, transparent, and accessible. NexusPro removes the intermediaries between you and the market.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-px bg-white/10 border border-white/10">
            <EducationCard icon={<ShieldCheck />} title="Immutable Security" desc="Contracts are non-upgradable and audited. Code is law." />
            <EducationCard icon={<Cpu />} title="Algorithmic Execution" desc="AMMs allow for instant liquidity without order books." />
            <EducationCard icon={<Globe />} title="Permissionless" desc="No KYC. No region locking. The protocol is open to all." />
          </div>
        </div>
      </section>
    </div >
  );
}

// Sub-components remain the same to maintain UI consistency
function TickerItem({ symbol, price, change, down }) {
  return (
    <div className="flex items-center gap-3 text-xs font-mono font-medium">
      <span className="text-white">{symbol}</span>
      <span className="text-neutral-400">{price}</span>
      <span className={down ? "text-red-500" : "text-green-500"}>{change}</span>
    </div>
  );
}

function StatBox({ label, value, last }) {
  return (
    <div className={`p-10 border-r border-white/10 ${last ? 'border-r-0' : ''} hover:bg-neutral-900 transition-colors group cursor-default`}>
      <h4 className="text-4xl font-mono font-light text-white group-hover:scale-105 transition-transform origin-left">{value}</h4>
      <p className="text-xs text-neutral-500 uppercase tracking-widest mt-2">{label}</p>
    </div>
  );
}

function EducationCard({ icon, title, desc }) {
  return (
    <div className="bg-black p-12 group hover:bg-neutral-900/50 transition-colors">
      <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center mb-8 text-white group-hover:bg-white group-hover:text-black transition-colors">
        {React.cloneElement(icon, { strokeWidth: 1 })}
      </div>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <p className="text-neutral-400 font-light leading-relaxed">{desc}</p>
    </div>
  );
}
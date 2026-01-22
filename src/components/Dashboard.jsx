import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Copy, ExternalLink, ArrowUpRight, ArrowDownLeft,
    RefreshCw, History, Wallet, ChevronRight
} from 'lucide-react';

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
};

export default function Dashboard({ address, balance, onDisconnect }) {
    const [copied, setCopied] = useState(false);

    const copyAddress = () => {
        navigator.clipboard.writeText(address);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // Mock Transactions
    const transactions = [
        { type: 'Receive', amount: '+0.5 ETH', from: '0xabc...ef12', time: '2 mins ago', status: 'Confirmed' },
        { type: 'Swap', amount: '0.1 ETH → USDC', from: 'Uniswap', time: '4 hrs ago', status: 'Confirmed' },
        { type: 'Send', amount: '-0.05 ETH', from: '0x123...4567', time: '1 day ago', status: 'Pending' },
    ];

    return (
        <div className="w-full max-w-2xl mx-auto space-y-6">

            {/* --- MAIN WALLET CARD --- */}
            <motion.div
                variants={itemVariants}
                className="bg-neutral-900/50 border border-white/10 p-8 relative overflow-hidden group"
            >
                <div className="absolute top-0 right-0 p-4 opacity-50">
                    <Wallet className="w-24 h-24 text-white/5" />
                </div>

                <div className="relative z-10">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <p className="text-neutral-500 text-xs font-bold tracking-widest uppercase mb-2">Total Balance</p>
                            <h2 className="text-5xl font-mono font-medium tracking-tight">
                                {parseFloat(balance?.formatted || '1000').toFixed(4)} <span className="text-neutral-500 text-2xl">{balance?.symbol}</span>
                            </h2>
                            <p className="text-neutral-400 mt-2 font-mono text-sm">
                                ≈ ${(parseFloat(balance?.formatted || '1000') * 3452.12).toLocaleString(undefined, { maximumFractionDigits: 2 })} USD
                            </p>
                        </div>
                        <div className="flex items-center gap-2 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                            <span className="text-green-500 text-xs font-bold uppercase tracking-wider">Mainnet</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex-1 bg-black/50 border border-white/5 p-3 flex items-center justify-between group/address cursor-pointer hover:border-white/20 transition-colors" onClick={copyAddress}>
                            <div className="flex items-center gap-3">
                                <div className={`w-2 h-2 rounded-full ${copied ? 'bg-green-500' : 'bg-neutral-500'}`} />
                                <span className="font-mono text-sm text-neutral-300">
                                    {address}
                                </span>
                            </div>
                            {copied ? <span className="text-xs text-green-500 font-bold">COPIED</span> : <Copy className="w-4 h-4 text-neutral-500 group-hover/address:text-white transition-colors" />}
                        </div>
                        <button className="p-3 border border-white/10 hover:bg-white hover:text-black transition-colors">
                            <ExternalLink className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </motion.div>

            {/* --- QUICK ACTIONS --- */}
            <div className="grid grid-cols-3 gap-4">
                {[
                    { label: 'Deposit', icon: ArrowDownLeft },
                    { label: 'Send', icon: ArrowUpRight },
                    { label: 'Swap', icon: RefreshCw },
                ].map((action, i) => (
                    <motion.button
                        key={action.label}
                        variants={itemVariants}
                        className="h-24 bg-neutral-900/30 border border-white/10 flex flex-col items-center justify-center gap-3 hover:bg-white hover:text-black transition-all group"
                    >
                        <action.icon className="w-6 h-6 text-neutral-400 group-hover:text-black transition-colors" />
                        <span className="text-xs font-bold uppercase tracking-widest">{action.label}</span>
                    </motion.button>
                ))}
            </div>

            {/* --- RECENT ACTIVITY --- */}
            <motion.div variants={itemVariants} className="border border-white/10 bg-black">
                <div className="p-4 border-b border-white/10 flex justify-between items-center bg-neutral-900/20">
                    <h3 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                        <History className="w-4 h-4" /> Recent Activity
                    </h3>
                    <button className="text-xs text-neutral-500 hover:text-white transition-colors">View All</button>
                </div>
                <div>
                    {transactions.map((tx, i) => (
                        <div key={i} className="flex items-center justify-between p-4 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className={`w-8 h-8 flex items-center justify-center border ${tx.type === 'Receive' ? 'border-green-500/30 bg-green-500/10 text-green-500' : 'border-neutral-700 bg-neutral-900 text-neutral-400'}`}>
                                    {tx.type === 'Receive' ? <ArrowDownLeft className="w-4 h-4" /> : tx.type === 'Send' ? <ArrowUpRight className="w-4 h-4" /> : <RefreshCw className="w-3 h-3" />}
                                </div>
                                <div>
                                    <p className="text-sm font-medium">{tx.type}</p>
                                    <p className="text-xs text-neutral-500 font-mono">{tx.time}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-mono">{tx.amount}</p>
                                <p className={`text-[10px] uppercase font-bold tracking-wider ${tx.status === 'Confirmed' ? 'text-green-500' : 'text-amber-500'}`}>{tx.status}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}

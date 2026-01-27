import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import UrlInput from '../components/UrlInput';
import ResultCard from '../components/ResultCard';
import BlockingOverlay from '../components/BlockingOverlay';
import { analyzeUrl } from '../services/api';
import { Globe, ShieldCheck, Zap, Lock, Database, Search, ArrowRight } from 'lucide-react';

const Home = () => {
    const [result, setResult] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleAnalyze = async (url) => {
        setIsLoading(true);
        setError(null);
        setResult(null);
        try {
            const data = await analyzeUrl(url);
            setResult(data);
        } catch (err) {
            setError('Could not connect. Please check your internet and try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleClear = () => {
        setResult(null);
    };

    return (
        <div className="min-h-screen bg-slate-50/50 pb-32">
            {/* Minimal Sub-Header */}
            <div className="bg-white border-b border-slate-100 mb-20">
                <div className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center border border-blue-100">
                            <Globe className="text-blue-600" size={20} />
                        </div>
                        <div>
                            <h2 className="text-base font-bold text-slate-900 tracking-tight">Link Checker</h2>
                            <p className="text-slate-400 text-[11px] font-bold uppercase tracking-wider">Scrubbing Web Addresses</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6">
                {/* Safe Block Screen */}
                {result?.is_blocked && (
                    <BlockingOverlay result={result} onBack={handleClear} />
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                    {/* Simplified Left Text */}
                    <div className="lg:col-span-6 space-y-10">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-[0.9] tracking-tighter mb-8">
                                Check before <br />
                                <span className="text-blue-600">you click.</span>
                            </h1>
                            <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-lg">
                                Don't risk your login info on fake sites. Paste a link below and our AI will sniff out any tricks instantly.
                            </p>
                        </motion.div>

                        <div className="flex flex-wrap gap-4">
                            <div className="px-5 py-3 bg-white border border-slate-100 rounded-2xl flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow">
                                <Search size={18} className="text-blue-500" />
                                <span className="text-sm font-bold text-slate-700">Scan Instantly</span>
                            </div>
                            <div className="px-5 py-3 bg-white border border-slate-100 rounded-2xl flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow">
                                <ShieldCheck size={18} className="text-emerald-500" />
                                <span className="text-sm font-bold text-slate-700">Stay Protected</span>
                            </div>
                        </div>
                    </div>

                    {/* Scanner Input */}
                    <div className="lg:col-span-6 relative">
                        {/* Decoration decoration */}
                        <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-100/30 blur-[100px] rounded-full pointer-events-none" />

                        <div className="relative z-10">
                            <UrlInput onAnalyze={handleAnalyze} isLoading={isLoading} />

                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="mt-8 p-6 bg-red-50 border border-red-100 text-red-600 rounded-3xl text-center text-sm font-bold shadow-lg shadow-red-500/5 transition-all"
                                >
                                    {error}
                                </motion.div>
                            )}
                        </div>
                    </div>
                </div>

                <AnimatePresence>
                    {!result?.is_blocked && result && (
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="mt-20 max-w-4xl mx-auto"
                        >
                            <ResultCard result={result} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Home;

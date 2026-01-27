import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import UrlInput from '../components/UrlInput';
import ResultCard from '../components/ResultCard';
import BlockingOverlay from '../components/BlockingOverlay';
import { analyzeUrl } from '../services/api';
import { Globe, ShieldCheck, Zap, Activity, Info, Lock } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, desc, color }) => (
    <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-shadow group">
        <div className={`w-12 h-12 rounded-2xl bg-${color}-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
            <Icon className={`text-${color}-600`} size={24} />
        </div>
        <h3 className="font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-500 text-sm font-medium leading-relaxed">{desc}</p>
    </div>
);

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

            // Save to Local History
            const newEntry = {
                id: Date.now(),
                type: 'url',
                content: url,
                result: data.prediction,
                risk_score: data.risk_score,
                timestamp: new Date().toISOString()
            };
            const existingHistory = JSON.parse(localStorage.getItem('scanHistory') || '[]');
            localStorage.setItem('scanHistory', JSON.stringify([newEntry, ...existingHistory]));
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
            {/* Safe Block Screen */}
            {result?.is_blocked && (
                <BlockingOverlay result={result} onBack={handleClear} />
            )}

            {/* Premium Header Section */}
            <div className="bg-white border-b border-slate-100 sticky top-0 z-30 backdrop-blur-md bg-white/80">
                <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/20">
                            <ShieldCheck className="text-white" size={24} />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-slate-900 tracking-tight">URL Defense Console</h1>
                            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Advanced Phishing Detection</p>
                        </div>
                    </div>
                    <div className="hidden md:flex items-center gap-6">
                        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-full border border-emerald-100">
                            <Activity size={16} className="text-emerald-600" />
                            <span className="text-xs font-bold text-emerald-700 uppercase tracking-wide">System Operational</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-6 mt-16">
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 font-bold text-[10px] uppercase tracking-[0.2em] mb-6"
                    >
                        <Zap size={12} fill="currentColor" />
                        AI-Powered Analysis
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">
                        Verify links instantly.
                    </h2>
                    <p className="text-slate-500 text-lg font-medium max-w-2xl mx-auto leading-relaxed">
                        Paste any suspicious URL below. Our hybrid engine will analyze domain reputation, visual patterns, and hidden threats in milliseconds.
                    </p>
                </div>

                {/* Scanner Section */}
                <div className="relative mb-24">
                    <div className="absolute -inset-4 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-[3rem] blur-xl opacity-50" />
                    <UrlInput onAnalyze={handleAnalyze} isLoading={isLoading} />

                    {error && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="mt-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-center text-sm font-bold flex items-center justify-center gap-2"
                        >
                            <Info size={16} />
                            {error}
                        </motion.div>
                    )}
                </div>

                {/* Live Results Area */}
                <AnimatePresence>
                    {!result?.is_blocked && result && (
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="mb-20"
                        >
                            <ResultCard result={result} />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Features Grid (Only show when not showing results to reduce clutter? Or keep below) */}
                {!result && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-6"
                    >
                        <FeatureCard
                            icon={Globe}
                            title="Domain Intelligence"
                            desc="Checks against global blacklists and reputation engines to spot known offenders."
                            color="blue"
                        />
                        <FeatureCard
                            icon={Lock}
                            title="Pattern Recognition"
                            desc="Detects subtle character substitutions and brand spoofing attempts."
                            color="indigo"
                        />
                        <FeatureCard
                            icon={ShieldCheck}
                            title="Real-time Protection"
                            desc="Instant analysis of redirect chains relative to current threat data."
                            color="emerald"
                        />
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Home;

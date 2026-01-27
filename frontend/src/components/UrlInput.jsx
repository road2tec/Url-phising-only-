import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Loader2, Globe, Shield, Terminal, ArrowRight } from 'lucide-react';

const UrlInput = ({ onAnalyze, isLoading }) => {
    const [url, setUrl] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (url.trim()) {
            onAnalyze(url);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full"
        >
            <form onSubmit={handleSubmit} className="relative group">
                {/* Subtle outer shadow */}
                <div className="absolute -inset-2 bg-blue-100/30 rounded-[2rem] blur-xl opacity-0 group-focus-within:opacity-100 transition duration-500"></div>

                <div className="relative bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm shadow-slate-200">
                    <div className="flex items-center p-2 pl-6">
                        <div className="p-3 bg-slate-50 rounded-xl mr-4">
                            <Globe className="text-blue-600" size={20} />
                        </div>
                        <input
                            type="text"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            placeholder="Enter the link you want to check..."
                            className="flex-1 bg-transparent border-none text-slate-900 text-lg py-6 focus:ring-0 focus:outline-none font-medium placeholder:text-slate-400"
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !url.trim()}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-5 rounded-2xl font-bold text-sm transition-all flex items-center gap-3 mr-2 shadow-lg shadow-blue-600/10 disabled:opacity-50 disabled:cursor-not-allowed group"
                        >
                            {isLoading ? (
                                <Loader2 className="animate-spin" size={20} />
                            ) : (
                                <>
                                    <span>Check now</span>
                                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </div>

                    {/* Simple status footer */}
                    <div className="bg-slate-50/50 border-t border-slate-100 px-6 py-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.3)]"></div>
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                                Online & Protected
                            </span>
                        </div>
                        <div className="text-[10px] font-medium text-slate-400">
                            24/7 Safety Check System
                        </div>
                    </div>
                </div>
            </form>

            <div className="mt-6 flex items-center justify-center gap-8 text-slate-400">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                    <Shield size={14} />
                    Verified Safety
                </div>
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                    <Search size={14} />
                    Instant Results
                </div>
            </div>
        </motion.div>
    );
};

export default UrlInput;

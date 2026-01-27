import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { analyzeEmail } from '../services/api';
import ResultCard from '../components/ResultCard';
import { Mail, Loader2, Send, ShieldCheck, AlertCircle, Info, Sparkles } from 'lucide-react';

const EmailAnalysis = () => {
    const [emailText, setEmailText] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleAnalyze = async (e) => {
        e.preventDefault();
        if (!emailText.trim()) return;

        setLoading(true);
        setError('');
        setResult(null);

        try {
            const data = await analyzeEmail(emailText);
            setResult(data);
        } catch (err) {
            setError('Could not analyze the email. Please try again in a moment.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 pb-20 font-sans">
            {/* Cleaner Header */}
            <div className="bg-white border-b border-slate-200 py-6 mb-12">
                <div className="container mx-auto px-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-indigo-50 rounded-xl border border-indigo-100">
                            <Mail className="text-indigo-600" size={24} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-900">Email Scanner</h2>
                            <p className="text-slate-500 text-xs font-medium">Check if an email message is a scam.</p>
                        </div>
                    </div>
                    <div className="hidden md:flex items-center gap-6">
                        <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-wider">
                            <Sparkles size={16} className="text-indigo-500" />
                            <span>AI Check Active</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 max-w-5xl">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Simplified Instructions */}
                    <div className="lg:col-span-1 space-y-6">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm"
                        >
                            <h3 className="text-slate-900 font-bold flex items-center gap-2 mb-4">
                                <ShieldCheck size={20} className="text-indigo-600" />
                                How it helps
                            </h3>
                            <p className="text-slate-600 text-sm leading-relaxed mb-6">
                                Our smart checker looks for signs of trickery in the email text to help keep you safe.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 text-xs text-slate-500">
                                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                                    Finds fake brand names
                                </div>
                                <div className="flex items-center gap-3 text-xs text-slate-500">
                                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                                    Checks for suspicious links
                                </div>
                                <div className="flex items-center gap-3 text-xs text-slate-500">
                                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                                    spots "urgent" money requests
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-indigo-600 p-8 rounded-2xl text-white shadow-lg shadow-indigo-200"
                        >
                            <h4 className="font-bold text-sm flex items-center gap-2 mb-3">
                                <Info size={16} />
                                Stay Safe Tip
                            </h4>
                            <p className="text-indigo-100 text-xs leading-relaxed">
                                If an email feels "off" or asks for money urgently, scan it here before taking any action.
                            </p>
                        </motion.div>
                    </div>

                    {/* Simple Scanner Form */}
                    <div className="lg:col-span-2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm"
                        >
                            <form onSubmit={handleAnalyze} className="space-y-6">
                                <div>
                                    <label htmlFor="emailText" className="block text-slate-700 text-sm font-bold mb-3">
                                        Paste the Email Text Below
                                    </label>
                                    <textarea
                                        id="emailText"
                                        value={emailText}
                                        onChange={(e) => setEmailText(e.target.value)}
                                        placeholder="Dear customer, your account has been locked. Click here..."
                                        className="w-full h-64 bg-slate-50 border border-slate-100 text-slate-800 rounded-2xl p-6 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all resize-none text-base"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading || !emailText.trim()}
                                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-5 rounded-2xl shadow-lg shadow-indigo-600/10 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="animate-spin" size={24} />
                                            <span>Checking email traits...</span>
                                        </>
                                    ) : (
                                        <>
                                            <Send size={20} className="group-hover:translate-x-1 transition-transform" />
                                            <span>Scan this Email</span>
                                        </>
                                    )}
                                </button>
                            </form>

                            {error && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="mt-6 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-center text-sm"
                                >
                                    {error}
                                </motion.div>
                            )}
                        </motion.div>

                        <AnimatePresence>
                            {result && <ResultCard result={result} />}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmailAnalysis;

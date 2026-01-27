import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { analyzeEmail } from '../services/api';
import ResultCard from '../components/ResultCard';
import { Mail, Loader2, Send, ShieldCheck, FileSearch, AlertCircle, ScanEye } from 'lucide-react';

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

            // Save to Local History
            const newEntry = {
                id: Date.now(),
                type: 'email',
                content: `Email Snippet: ${emailText.substring(0, 50)}...`,
                result: data.prediction,
                risk_score: data.risk_score,
                timestamp: new Date().toISOString()
            };
            const existingHistory = JSON.parse(localStorage.getItem('scanHistory') || '[]');
            localStorage.setItem('scanHistory', JSON.stringify([newEntry, ...existingHistory]));
        } catch (err) {
            setError('Could not analyze the email. Please try again in a moment.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50/50 pb-32">
            {/* Premium Header Section */}
            <div className="bg-white border-b border-slate-100 sticky top-0 z-30 backdrop-blur-md bg-white/80">
                <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
                            <Mail className="text-white" size={24} />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Email Forensics</h1>
                            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Social Engineering Detector</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-6 mt-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Context & Tips */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                            <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-4">
                                <ScanEye className="text-indigo-600" size={20} />
                                Inspection Criteria
                            </h3>
                            <ul className="space-y-4">
                                <li className="flex gap-3 text-sm text-slate-600 font-medium">
                                    <div className="w-6 h-6 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center text-[10px] font-bold border border-slate-100">1</div>
                                    <span>Urgency & Fear Tactics</span>
                                </li>
                                <li className="flex gap-3 text-sm text-slate-600 font-medium">
                                    <div className="w-6 h-6 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center text-[10px] font-bold border border-slate-100">2</div>
                                    <span>Suspicious Financial Requests</span>
                                </li>
                                <li className="flex gap-3 text-sm text-slate-600 font-medium">
                                    <div className="w-6 h-6 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center text-[10px] font-bold border border-slate-100">3</div>
                                    <span>Inconsistent Sender Identity</span>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-8 rounded-3xl text-white shadow-xl shadow-indigo-500/20 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 opacity-50 blur-[40px] rounded-full -mr-10 -mt-10" />
                            <h4 className="font-bold text-lg mb-3 flex items-center gap-2 relative z-10">
                                <ShieldCheck size={20} className="text-indigo-200" />
                                Pro Tip
                            </h4>
                            <p className="text-indigo-50 text-sm font-medium leading-relaxed relative z-10">
                                Never click a link in an email that claims your account is "locked". Always go directly to the official website yourself.
                            </p>
                        </div>
                    </div>

                    {/* Right Column: Scanner Interface */}
                    <div className="lg:col-span-2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white border border-slate-200 p-2 rounded-[2.5rem] shadow-sm mb-8"
                        >
                            <form onSubmit={handleAnalyze} className="bg-slate-50 rounded-[2rem] border border-slate-100 p-6">
                                <div className="mb-4 flex items-center justify-between px-2">
                                    <label htmlFor="emailText" className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                        <FileSearch size={14} />
                                        Message Body
                                    </label>
                                    <span className="text-[10px] font-bold text-indigo-500 bg-indigo-50 px-2 py-1 rounded-md">TEXT ONLY</span>
                                </div>
                                <textarea
                                    id="emailText"
                                    value={emailText}
                                    onChange={(e) => setEmailText(e.target.value)}
                                    placeholder="Paste the suspicious email content here..."
                                    className="w-full h-80 bg-white border border-slate-200 text-slate-700 rounded-2xl p-6 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all resize-none text-base font-medium leading-relaxed shadow-inner placeholder:text-slate-300"
                                    required
                                />
                                <div className="mt-4 flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={loading || !emailText.trim()}
                                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-bold text-sm shadow-lg shadow-indigo-600/20 transition-all flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
                                    >
                                        {loading ? (
                                            <>
                                                <Loader2 className="animate-spin" size={20} />
                                                <span>Analyzing...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Run Analysis</span>
                                                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </motion.div>

                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 flex items-center justify-center gap-2 text-sm font-bold"
                                >
                                    <AlertCircle size={18} />
                                    {error}
                                </motion.div>
                            )}

                            {result && <ResultCard result={result} />}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmailAnalysis;

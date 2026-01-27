import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, Globe, Mail, Lock, BarChart3, ChevronRight, CheckCircle2, ArrowRight } from 'lucide-react';

const Landing = () => {
    return (
        <div className="bg-white min-h-screen text-slate-900 overflow-hidden font-sans">
            {/* Soft Background Gradient */}
            <div className="absolute top-0 inset-x-0 h-[800px] bg-gradient-to-b from-blue-50/50 to-transparent pointer-events-none" />

            {/* Header / Logo in Landing */}
            <header className="relative z-20 max-w-7xl mx-auto px-6 pt-8 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
                        <ShieldCheck className="text-white" size={22} />
                    </div>
                    <span className="text-xl font-bold text-slate-900 tracking-tight">PhishGuard</span>
                </div>
                <Link to="/login" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">
                    Member Sign In
                </Link>
            </header>

            <div className="container mx-auto px-6 pt-24 pb-32 relative z-10 text-center">
                {/* Hero Content */}
                <div className="max-w-4xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100/50 text-blue-600 text-xs font-black tracking-widest uppercase mb-10"
                    >
                        <Zap size={14} className="animate-pulse" />
                        AI-Powered Security Node
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-6xl md:text-8xl font-bold tracking-tight text-slate-900 mb-10 leading-[0.95]"
                    >
                        Stop scams <br />
                        <span className="text-blue-600">before they start.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-slate-500 text-xl font-medium leading-relaxed mb-12 max-w-2xl mx-auto"
                    >
                        Avoid fake websites and shady emails. PhishGuard uses smart technology to keep your private info and money safe.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-5"
                    >
                        <Link
                            to="/register"
                            className="w-full sm:w-auto px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-xl shadow-blue-600/20 transition-all flex items-center justify-center gap-3 group"
                        >
                            Get Started Free
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            to="/login"
                            className="w-full sm:w-auto px-10 py-5 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-2xl border border-slate-200 transition-all text-center"
                        >
                            Log In to Portal
                        </Link>
                    </motion.div>
                </div>

                {/* Subtle Visual Feature List */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto mt-20">
                    {[
                        {
                            icon: Globe,
                            title: "Link Checker",
                            desc: "We scan links in seconds to verify if a website is real or a clever fake.",
                            color: "blue"
                        },
                        {
                            icon: Mail,
                            title: "Email Body Scan",
                            desc: "Check any email text for secret tricks and harmful requests for data.",
                            color: "indigo"
                        },
                        {
                            icon: BarChart3,
                            title: "Threat Reports",
                            desc: "Admins can monitor global threats and blocked assets from one clean view.",
                            color: "slate"
                        }
                    ].map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + (i * 0.1) }}
                            className="bg-white p-12 rounded-[3rem] border border-slate-100 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/5 transition-all group text-left"
                        >
                            <div className={`w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 border border-slate-100 group-hover:scale-110 transition-transform duration-500`}>
                                <feature.icon size={26} className="text-blue-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                            <p className="text-slate-500 font-medium leading-relaxed text-base">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Minimalist Footer Info */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="mt-32 pt-16 border-t border-slate-100 flex flex-wrap justify-center gap-12 opacity-40 lowercase font-bold tracking-tighter"
                >
                    <div className="flex items-center gap-2 text-slate-900"><CheckCircle2 size={16} /> real-time detection</div>
                    <div className="flex items-center gap-2 text-slate-900"><CheckCircle2 size={16} /> privacy first</div>
                    <div className="flex items-center gap-2 text-slate-900"><CheckCircle2 size={16} /> secure node</div>
                </motion.div>
            </div>
        </div>
    );
};

export default Landing;

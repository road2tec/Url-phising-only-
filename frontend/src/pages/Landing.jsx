import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    ShieldCheck, Zap, Globe, Mail, Lock, BarChart3,
    ArrowRight, CheckCircle2, ChevronRight, Fingerprint,
    Server, Scan, Shield
} from 'lucide-react';

const Landing = () => {
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="bg-white min-h-screen text-slate-900 overflow-x-hidden font-sans scroll-smooth">
            {/* Soft Background Gradient */}
            <div className="absolute top-0 inset-x-0 h-[800px] bg-gradient-to-b from-blue-50/50 to-transparent pointer-events-none -z-10" />

            {/* Sticky Navbar */}
            <nav className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100/50">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
                            <ShieldCheck className="text-white" size={20} />
                        </div>
                        <span className="text-lg font-bold text-slate-900 tracking-tight">PhishGuard</span>
                    </div>

                    <div className="hidden md:flex items-center gap-8">
                        <button onClick={() => scrollToSection('how-it-works')} className="text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors">How It Works</button>
                        <button onClick={() => scrollToSection('about')} className="text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors">About Mission</button>
                        <button onClick={() => scrollToSection('features')} className="text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors">Features</button>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link to="/login" className="hidden sm:block text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">
                            Sign In
                        </Link>
                        <Link to="/register" className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-slate-900/10">
                            Get Started
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-40 pb-32 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100/50 text-blue-600 text-xs font-black tracking-widest uppercase mb-10"
                    >
                        <Zap size={14} className="animate-pulse" />
                        Next-Gen Threat Detection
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
                        Avoid fake websites and shady emails. PhishGuard uses advanced AI infrastructure to secure your digital presence in real-time.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-5"
                    >
                        <Link to="/register" className="w-full sm:w-auto px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-xl shadow-blue-600/20 transition-all flex items-center justify-center gap-3 group">
                            Start Scanning Free
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </motion.div>

                    {/* Trust Indicators */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-20 pt-10 border-t border-slate-100/50 flex flex-wrap justify-center gap-12 grayscale opacity-50"
                    >
                        <div className="flex items-center gap-2 font-bold text-slate-400 uppercase tracking-widest text-xs">
                            <Shield size={16} /> Enterprise Grade
                        </div>
                        <div className="flex items-center gap-2 font-bold text-slate-400 uppercase tracking-widest text-xs">
                            <Lock size={16} /> Privacy First
                        </div>
                        <div className="flex items-center gap-2 font-bold text-slate-400 uppercase tracking-widest text-xs">
                            <Server size={16} /> 99.9% Uptime
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* How It Works Section */}
            <section id="how-it-works" className="py-32 bg-slate-50 relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="text-center mb-20">
                        <h2 className="text-sm font-black text-blue-600 uppercase tracking-widest mb-4">The Process</h2>
                        <h3 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">How protection works.</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                step: "01",
                                title: "Input Analysis",
                                desc: "Paste a URL or email text. Our engine instantly breaks down the structure looking for known malicious patterns.",
                                icon: Scan
                            },
                            {
                                step: "02",
                                title: "Deep Scanning",
                                desc: "We cross-reference data with global blacklists, check domain age, and detect brand impersonation attempts.",
                                icon: Fingerprint
                            },
                            {
                                step: "03",
                                title: "Instant Verdict",
                                desc: "Get a clear 'Safe' or 'Phishing' result with a detailed risk score explaination in milliseconds.",
                                icon: CheckCircle2
                            }
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm relative group hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                <div className="absolute top-10 right-10 text-6xl font-black text-slate-50 group-hover:text-blue-50 transition-colors pointer-events-none">
                                    {item.step}
                                </div>
                                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                                    <item.icon size={32} className="text-blue-600" />
                                </div>
                                <h4 className="text-xl font-bold text-slate-900 mb-4 relative z-10">{item.title}</h4>
                                <p className="text-slate-500 font-medium leading-relaxed relative z-10">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section id="features" className="py-32 bg-white px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <h2 className="text-sm font-black text-blue-600 uppercase tracking-widest mb-4">Core Modules</h2>
                            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-8">
                                Complete defense against digital deception.
                            </h3>
                            <p className="text-slate-500 text-lg font-medium leading-relaxed mb-12">
                                PhishGuard isn't just a link checker. It's a comprehensive security suite designed to educate users and block threats actively.
                            </p>

                            <div className="space-y-6">
                                {["Real-time Link Analysis", "Email Context Forensics", "Behavioral Heuristics", "Visual Brand Spoofing Detection"].map((feat, i) => (
                                    <div key={i} className="flex items-center gap-4">
                                        <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                                            <CheckCircle2 size={14} strokeWidth={3} />
                                        </div>
                                        <span className="font-bold text-slate-700">{feat}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                                <Globe className="text-blue-600 mb-6" size={32} />
                                <h4 className="font-bold text-slate-900 mb-2">Web Scanner</h4>
                                <p className="text-sm text-slate-500 font-medium">Auto-blocks known malicious IPs and domains instantly.</p>
                            </div>
                            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 mt-8">
                                <Mail className="text-indigo-600 mb-6" size={32} />
                                <h4 className="font-bold text-slate-900 mb-2">Email Guard</h4>
                                <p className="text-sm text-slate-500 font-medium">Detects urgency and fear tactics in message text.</p>
                            </div>
                            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                                <BarChart3 className="text-slate-600 mb-6" size={32} />
                                <h4 className="font-bold text-slate-900 mb-2">Live Analytics</h4>
                                <p className="text-sm text-slate-500 font-medium">Admin dashboard with real-time threat telemetry.</p>
                            </div>
                            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 mt-8">
                                <Lock className="text-rose-600 mb-6" size={32} />
                                <h4 className="font-bold text-slate-900 mb-2">Zero-Trust</h4>
                                <p className="text-sm text-slate-500 font-medium">We verify every request, assuming nothing is safe.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="py-32 bg-slate-900 rounded-[3rem] mx-4 md:mx-10 relative overflow-hidden">
                <div className="absolute inset-0 bg-blue-600/10" />
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/20 blur-[100px] rounded-full" />
                <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-500/20 blur-[100px] rounded-full" />

                <div className="max-w-4xl mx-auto text-center relative z-10 px-6">
                    <h2 className="text-sm font-black text-blue-400 uppercase tracking-widest mb-6">Our Mission</h2>
                    <h3 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-8">
                        Making the internet <br /> safe for everyone.
                    </h3>
                    <p className="text-slate-400 text-xl leading-relaxed mb-12">
                        We believe cybersecurity shouldn't be complicated. PhishGuard was built to provide enterprise-level phishing protection in a simple, accessible interface for every user.
                    </p>
                    <Link to="/register" className="inline-flex items-center gap-2 text-white font-bold hover:text-blue-400 transition-colors">
                        Join our secure network <ChevronRight size={16} />
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="pt-32 pb-12 px-6">
                <div className="max-w-7xl mx-auto border-t border-slate-100 pt-16">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                        <div className="col-span-1 md:col-span-2">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                    <ShieldCheck className="text-white" size={18} />
                                </div>
                                <span className="text-lg font-bold text-slate-900 tracking-tight">PhishGuard</span>
                            </div>
                            <p className="text-slate-500 font-medium text-sm leading-relaxed max-w-xs">
                                Advanced protection against digital deception. Built with Next-Gen AI for real-time security.
                            </p>
                        </div>

                        <div>
                            <h4 className="font-bold text-slate-900 mb-6">Platform</h4>
                            <ul className="space-y-4 text-sm font-medium text-slate-500">
                                <li><button onClick={() => scrollToSection('features')} className="hover:text-blue-600 transition-colors">Features</button></li>
                                <li><Link to="/login" className="hover:text-blue-600 transition-colors">Live Dashboard</Link></li>
                                <li><Link to="/register" className="hover:text-blue-600 transition-colors">Get Started</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold text-slate-900 mb-6">Company</h4>
                            <ul className="space-y-4 text-sm font-medium text-slate-500">
                                <li><button onClick={() => scrollToSection('about')} className="hover:text-blue-600 transition-colors">About Us</button></li>
                                <li><a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a></li>
                                <li><a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        <p>© 2024 PhishGuard Inc. All rights reserved.</p>
                        <div className="flex items-center gap-6">
                            <span>Twitter</span>
                            <span>LinkedIn</span>
                            <span>GitHub</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;

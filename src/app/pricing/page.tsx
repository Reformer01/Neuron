import { BrainCircuit, Check, Github, HelpCircle, Shield, ShieldCheck, Twitter, X } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: "Neuron Pricing Comparison",
};


export default function PricingPage() {
    return (
        <div className="bg-background text-foreground min-h-screen flex flex-col font-display antialiased selection:bg-primary/30">
            <div className="fixed inset-0 pointer-events-none z-0 bg-noise opacity-[0.03] mix-blend-multiply dark:mix-blend-normal"></div>
            <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent"></div>

            <header className="relative z-10 w-full border-b border-border bg-background/80 backdrop-blur-md sticky top-0">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3 text-foreground">
                        <BrainCircuit className="size-6 text-primary" />
                        <h2 className="text-xl font-extrabold tracking-tight">NEURON<span className="text-primary">.AI</span></h2>
                    </Link>
                    <nav className="hidden md:flex items-center gap-8">
                        <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" href="/">Platform</a>
                        <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" href="#">Intelligence</a>
                        <a className="text-sm font-medium text-foreground transition-colors" href="/pricing">Pricing</a>
                        <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" href="/docs">Docs</a>
                    </nav>
                    <div className="flex gap-4">
                        <button className="text-sm font-bold text-muted-foreground hover:text-foreground transition-colors">Log In</button>
                        <button className="bg-secondary hover:bg-secondary/80 text-secondary-foreground text-xs font-mono px-4 py-2 rounded border border-border transition-colors">
                            TERMINAL_ACCESS &gt;
                        </button>
                    </div>
                </div>
            </header>

            <main className="relative z-10 flex-grow flex flex-col items-center justify-start pt-16 pb-24 px-4 sm:px-6">
                <div className="max-w-4xl w-full text-center mb-16 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs font-mono tracking-wider mb-2">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        SYSTEM STATUS: NOMINAL
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground">
                        Precision Pricing for <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground via-slate-700 dark:via-slate-200 to-slate-500 dark:to-slate-500">Intelligent Agents</span>
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-mono">
                        Deploy autonomous workflows with enterprise-grade precision. Scale your token usage linearly with transparent metering.
                    </p>
                </div>

                <div className="w-full max-w-7xl overflow-x-auto pb-8">
                    <div className="min-w-[1000px] border border-border rounded-lg bg-card/50 dark:bg-card/50 backdrop-blur-sm shadow-xl dark:shadow-2xl relative">
                        <div className="grid grid-cols-[300px_repeat(3,1fr)] divide-x divide-border">
                            <div className="p-6 flex flex-col justify-end border-b border-border bg-muted/50">
                                <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-1">Comparison Matrix</span>
                                <h3 className="text-foreground font-extrabold text-2xl">Features</h3>
                            </div>
                            <div className="p-6 border-b border-border bg-card/30 relative group">
                                <div className="absolute top-0 left-0 w-full h-1 bg-border"></div>
                                <h3 className="text-foreground font-extrabold text-2xl mb-2">Free Tier</h3>
                                <div className="flex items-baseline gap-1 mb-4">
                                    <span className="text-3xl font-mono font-bold text-foreground">$0</span>
                                    <span className="text-muted-foreground font-mono text-sm">/mo</span>
                                </div>
                                <p className="text-sm text-muted-foreground mb-6 font-mono leading-relaxed min-h-[40px]">
                                    Perfect for prototyping agent behaviors.
                                </p>
                                <button className="liquid-shine w-full py-3 bg-secondary hover:bg-secondary/80 text-secondary-foreground text-sm font-bold font-mono tracking-wide rounded skew-x-[-12deg] border border-border transform transition-transform hover:-translate-y-1">
                                    <span className="inline-block skew-x-[12deg]">INIT_FREE</span>
                                </button>
                            </div>
                            <div className="p-6 border-b border-border bg-primary/5 relative group">
                                <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-50 pointer-events-none"></div>
                                <div className="absolute top-0 left-0 w-full h-1 bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]"></div>
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-foreground font-extrabold text-2xl">Pro</h3>
                                    <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold px-2 py-0.5 rounded font-mono uppercase tracking-wider">
                                        Recommended
                                    </span>
                                </div>
                                <div className="flex items-baseline gap-1 mb-4">
                                    <span className="text-3xl font-mono font-bold text-foreground">$49</span>
                                    <span className="text-muted-foreground font-mono text-sm">/user/mo</span>
                                </div>
                                <p className="text-sm text-slate-300 mb-6 font-mono leading-relaxed min-h-[40px]">
                                    Full access to neural indexing capabilities.
                                </p>
                                <button className="liquid-shine w-full py-3 bg-primary hover:bg-blue-600 text-primary-foreground text-sm font-bold font-mono tracking-wide rounded skew-x-[-12deg] shadow-lg shadow-blue-900/20 transform transition-transform hover:-translate-y-1">
                                    <span className="inline-block skew-x-[12deg]">UPGRADE_PRO</span>
                                </button>
                            </div>
                            <div className="p-6 border-b border-border bg-card/30 relative group">
                                <div className="absolute top-0 left-0 w-full h-1 bg-border"></div>
                                <h3 className="text-foreground font-extrabold text-2xl mb-2">Enterprise</h3>
                                <div className="flex items-baseline gap-1 mb-4">
                                    <span className="text-3xl font-mono font-bold text-foreground">Custom</span>
                                </div>
                                <p className="text-sm text-muted-foreground mb-6 font-mono leading-relaxed min-h-[40px]">
                                    Dedicated infrastructure &amp; SLA guarantees.
                                </p>
                                <button className="liquid-shine pulse-btn w-full py-3 bg-foreground hover:bg-slate-800 text-background text-sm font-bold font-mono tracking-wide rounded skew-x-[-12deg] transform transition-transform hover:-translate-y-1">
                                    <span className="inline-block skew-x-[12deg]">CONTACT_SALES</span>
                                </button>
                            </div>
                            <div className="p-4 border-b border-border bg-muted/40 flex items-center">
                                <span className="text-muted-foreground font-mono text-sm font-semibold">Token Usage</span>
                            </div>
                            <div className="ref-cell p-4 border-b border-border text-center relative group hover:bg-muted/30 transition-colors">
                                <span className="text-foreground font-mono text-sm">10k / mo</span>
                                <span className="ref-code absolute top-1 right-1 text-[10px] font-mono text-slate-700 opacity-0 transition-opacity">REF:8A2</span>
                            </div>
                            <div className="ref-cell p-4 border-b border-border bg-primary/5 text-center relative hover:bg-primary/10 transition-colors">
                                <span className="text-foreground font-mono text-sm font-bold">Unlimited</span>
                                <span className="ref-code absolute top-1 right-1 text-[10px] font-mono text-primary/30 opacity-0 transition-opacity">REF:9B3</span>
                            </div>
                            <div className="ref-cell p-4 border-b border-border text-center relative hover:bg-muted/30 transition-colors">
                                <span className="text-foreground font-mono text-sm">$0.0001/req</span>
                                <span className="ref-code absolute top-1 right-1 text-[10px] font-mono text-slate-700 opacity-0 transition-opacity">REF:7C1</span>
                            </div>
                            <div className="p-4 border-b border-border bg-muted/40 flex items-center">
                                <span className="text-muted-foreground font-mono text-sm font-semibold">Agentic Workflows</span>
                            </div>
                            <div className="ref-cell p-4 border-b border-border text-center relative hover:bg-muted/30 transition-colors">
                                <span className="text-muted-foreground font-mono text-sm">3 Active Max</span>
                                <span className="ref-code absolute top-1 right-1 text-[10px] font-mono text-slate-700 opacity-0 transition-opacity">REF:2F4</span>
                            </div>
                            <div className="ref-cell p-4 border-b border-border bg-primary/5 text-center relative hover:bg-primary/10 transition-colors">
                                <span className="text-foreground font-mono text-sm font-bold">50 Active</span>
                                <span className="ref-code absolute top-1 right-1 text-[10px] font-mono text-primary/30 opacity-0 transition-opacity">REF:3D9</span>
                            </div>
                            <div className="ref-cell p-4 border-b border-border text-center relative hover:bg-muted/30 transition-colors">
                                <span className="text-foreground font-mono text-sm">Unlimited</span>
                                <span className="ref-code absolute top-1 right-1 text-[10px] font-mono text-slate-700 opacity-0 transition-opacity">REF:1E5</span>
                            </div>
                            <div className="p-4 border-b border-border bg-muted/40 flex items-center">
                                <span className="text-muted-foreground font-mono text-sm font-semibold">Custom Neural Indexing</span>
                            </div>
                            <div className="ref-cell p-4 border-b border-border flex justify-center items-center relative hover:bg-muted/30 transition-colors">
                                <X className="text-slate-400 dark:text-slate-600 w-5 h-5" />
                                <span className="ref-code absolute top-1 right-1 text-[10px] font-mono text-slate-700 opacity-0 transition-opacity">REF:0X1</span>
                            </div>
                            <div className="ref-cell p-4 border-b border-border bg-primary/5 flex justify-center items-center relative hover:bg-primary/10 transition-colors">
                                <span className="text-foreground font-mono text-sm font-bold">5GB Vector DB</span>
                                <span className="ref-code absolute top-1 right-1 text-[10px] font-mono text-primary/30 opacity-0 transition-opacity">REF:5V2</span>
                            </div>
                            <div className="ref-cell p-4 border-b border-border flex justify-center items-center relative hover:bg-muted/30 transition-colors">
                                <span className="text-foreground font-mono text-sm">Unlimited / Dedicated</span>
                                <span className="ref-code absolute top-1 right-1 text-[10px] font-mono text-slate-700 opacity-0 transition-opacity">REF:8V9</span>
                            </div>
                            <div className="p-4 border-b border-border bg-muted/40 flex items-center">
                                <span className="text-muted-foreground font-mono text-sm font-semibold">SLA / Security</span>
                            </div>
                            <div className="ref-cell p-4 border-b border-border text-center relative hover:bg-muted/30 transition-colors">
                                <span className="text-muted-foreground font-mono text-sm">Standard</span>
                                <span className="ref-code absolute top-1 right-1 text-[10px] font-mono text-slate-700 opacity-0 transition-opacity">REF:S01</span>
                            </div>
                            <div className="ref-cell p-4 border-b border-border bg-primary/5 text-center relative hover:bg-primary/10 transition-colors">
                                <span className="text-foreground font-mono text-sm">99.9% Uptime</span>
                                <span className="ref-code absolute top-1 right-1 text-[10px] font-mono text-primary/30 opacity-0 transition-opacity">REF:S99</span>
                            </div>
                            <div className="ref-cell p-4 border-b border-border text-center relative hover:bg-muted/30 transition-colors">
                                <span className="text-cyan-500 dark:text-cyan-400 font-mono text-sm font-bold">99.99% + SSO</span>
                                <span className="ref-code absolute top-1 right-1 text-[10px] font-mono text-slate-700 opacity-0 transition-opacity">REF:SSO</span>
                            </div>
                            <div className="p-4 border-b border-border bg-muted/40 flex items-center">
                                <span className="text-muted-foreground font-mono text-sm font-semibold">Compliance</span>
                            </div>
                            <div className="ref-cell p-4 border-b border-border flex justify-center items-center relative hover:bg-muted/30 transition-colors">
                                <X className="text-slate-400 dark:text-slate-600 w-5 h-5" />
                                <span className="ref-code absolute top-1 right-1 text-[10px] font-mono text-slate-700 opacity-0 transition-opacity">REF:C00</span>
                            </div>
                            <div className="ref-cell p-4 border-b border-border bg-primary/5 flex justify-center items-center relative hover:bg-primary/10 transition-colors">
                                <Check className="text-green-600 w-5 h-5" />
                                <span className="ml-2 text-foreground font-mono text-sm">SOC2 Type I</span>
                                <span className="ref-code absolute top-1 right-1 text-[10px] font-mono text-primary/30 opacity-0 transition-opacity">REF:C01</span>
                            </div>
                            <div className="ref-cell p-4 border-b border-border flex justify-center items-center relative hover:bg-muted/30 transition-colors">
                                <ShieldCheck className="text-green-600 w-5 h-5" />
                                <span className="ml-2 text-foreground font-mono text-sm font-bold">SOC2 II + HIPAA</span>
                                <span className="ref-code absolute top-1 right-1 text-[10px] font-mono text-slate-700 opacity-0 transition-opacity">REF:C02</span>
                            </div>
                            <div className="p-4 bg-muted/40 flex items-center">
                                <span className="text-muted-foreground font-mono text-sm font-semibold">API Access</span>
                            </div>
                            <div className="ref-cell p-4 flex justify-center items-center relative hover:bg-muted/30 transition-colors">
                                <Check className="text-green-600 w-5 h-5" />
                                <span className="ref-code absolute top-1 right-1 text-[10px] font-mono text-slate-700 opacity-0 transition-opacity">REF:A01</span>
                            </div>
                            <div className="ref-cell p-4 bg-primary/5 flex justify-center items-center relative hover:bg-primary/10 transition-colors">
                                <Check className="text-green-600 w-5 h-5" />
                                <span className="ref-code absolute top-1 right-1 text-[10px] font-mono text-primary/30 opacity-0 transition-opacity">REF:A02</span>
                            </div>
                            <div className="ref-cell p-4 flex justify-center items-center relative hover:bg-muted/30 transition-colors">
                                <Check className="text-green-600 w-5 h-5" />
                                <span className="ml-2 text-foreground font-mono text-sm">White Glove</span>
                                <span className="ref-code absolute top-1 right-1 text-[10px] font-mono text-slate-700 opacity-0 transition-opacity">REF:A03</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-16 w-full max-w-4xl border-t border-border pt-10">
                    <h4 className="text-muted-foreground text-center font-mono text-sm mb-8">FREQUENTLY_ASKED_QUESTIONS</h4>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-card p-6 rounded border border-border hover:border-slate-300 transition-colors cursor-help shadow-sm">
                            <div className="flex items-start gap-3">
                                <HelpCircle className="text-primary mt-0.5 w-5 h-5" />
                                <div>
                                    <h5 className="text-foreground font-semibold mb-2">How are tokens calculated?</h5>
                                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">We use the standard GPT-4 tokenizer. Input and output tokens are weighted equally in the Free tier, with discount scaling for Enterprise.</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-card p-6 rounded border border-border hover:border-slate-300 transition-colors cursor-help shadow-sm">
                            <div className="flex items-start gap-3">
                                <Shield className="text-primary mt-0.5 w-5 h-5" />
                                <div>
                                    <h5 className="text-foreground font-semibold mb-2">Where is my data stored?</h5>
                                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Data is encrypted at rest in US-East (N. Virginia) by default. Enterprise customers can choose specific regions for data residency compliance.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="relative z-10 w-full border-t border-border bg-card py-12">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <BrainCircuit className="text-lg" />
                            <span className="font-bold tracking-tight text-foreground">NEURON<span className="text-primary">.AI</span></span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-600 font-mono">© {new Date().getFullYear()} NEURON.AI. All systems nominal.</p>
                    </div>
                    <div className="flex gap-6">
                        <a className="text-muted-foreground hover:text-foreground transition-colors" href="#">
                            <span className="sr-only">GitHub</span>
                            <Github className="h-5 w-5" />
                        </a>
                        <a className="text-muted-foreground hover:text-foreground transition-colors" href="#">
                            <span className="sr-only">Twitter</span>
                            <Twitter className="h-5 w-5" />
                        </a>
                    </div>
                </div>
            </footer>
        </div>
    );
}

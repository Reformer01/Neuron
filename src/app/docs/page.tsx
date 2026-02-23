
import {
    Book,
    CheckCircle,
    ChevronDown,
    ChevronRight,
    Copy,
    FileText,
    HelpCircle,
    History,
    Lightbulb,
    MessageSquare,
    Network,
    Play,
    Rocket,
    Search,
    Settings,
    Sparkles,
    Terminal,
    ThumbsDown,
    ThumbsUp,
} from 'lucide-react';
import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Neuron Developer Docs',
};

export default function DocsPage() {
    return (
        <div className="bg-background text-foreground font-body selection:bg-primary/30">
            <div className="noise-docs"></div>
            <div className="flex h-screen overflow-hidden">
                {/* Left Sidebar */}
                <aside className="w-72 glass flex-col z-20 hidden md:flex">
                    <div className="p-6 flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-primary to-cyan-400 rounded-lg flex items-center justify-center text-white font-bold">
                            N
                        </div>
                        <span className="text-xl font-bold tracking-tight text-white uppercase">Neuron</span>
                    </div>
                    <div className="px-4 mb-6">
                        <div className="relative group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                            <input className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary/50 transition-colors placeholder:text-slate-600" placeholder="Search docs..." type="text" />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                                <kbd className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-slate-400 font-mono">⌘</kbd>
                                <kbd className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-slate-400 font-mono">K</kbd>
                            </div>
                        </div>
                    </div>
                    <nav className="flex-1 overflow-y-auto px-2 space-y-1">
                        <div className="px-4 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">General</div>
                        <a className="flex items-center gap-3 px-4 py-2 rounded-lg bg-primary/10 text-primary group" href="#">
                            <Rocket className="w-5 h-5" />
                            <span className="text-sm font-medium">Getting Started</span>
                        </a>
                        <a className="flex items-center gap-3 px-4 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all group" href="#">
                            <Network className="w-5 h-5" />
                            <span className="text-sm font-medium">Core Concepts</span>
                        </a>
                        <div className="pt-6 px-4 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Engineering</div>
                        <div className="space-y-1">
                            <div className="flex items-center justify-between px-4 py-2 text-slate-400 cursor-pointer hover:text-white">
                                <div className="flex items-center gap-3">
                                    <Terminal className="w-5 h-5" />
                                    <span className="text-sm font-medium">SDKs</span>
                                </div>
                                <ChevronDown className="w-4 h-4" />
                            </div>
                            <div className="pl-12 space-y-1">
                                <a className="block py-1.5 text-sm text-slate-500 hover:text-primary transition-colors" href="#">JavaScript / TS</a>
                                <a className="block py-1.5 text-sm text-slate-500 hover:text-primary transition-colors" href="#">Python</a>
                                <a className="block py-1.5 text-sm text-slate-500 hover:text-primary transition-colors" href="#">Go Core</a>
                            </div>
                        </div>
                        <a className="flex items-center gap-3 px-4 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all group" href="#">
                            <Book className="w-5 h-5" />
                            <span className="text-sm font-medium">API Reference</span>
                        </a>
                        <div className="pt-6 px-4 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Resources</div>
                        <a className="flex items-center gap-3 px-4 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all group" href="#">
                            <History className="w-5 h-5" />
                            <span className="text-sm font-medium">Changelog</span>
                        </a>
                        <a className="flex items-center gap-3 px-4 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all group" href="#">
                            <MessageSquare className="w-5 h-5" />
                            <span className="text-sm font-medium">Community</span>
                        </a>
                    </nav>
                    <div className="p-4 border-t border-white/5 space-y-3">
                        <div className="flex items-center justify-between px-2">
                            <span className="text-[11px] font-medium text-slate-500 uppercase">Version</span>
                            <span className="text-[11px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">v2.4.0-rc</span>
                        </div>
                        <div className="flex items-center gap-3 p-2 rounded-xl bg-white/5 border border-white/5">
                            <div className="w-8 h-8 rounded-full bg-slate-800 overflow-hidden ring-1 ring-white/10 relative">
                                <Image alt="User avatar" width={32} height={32} className="object-cover" src="https://picsum.photos/seed/alex-rivera/100/100" data-ai-hint="man portrait" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-semibold text-white truncate">Alex Rivera</p>
                                <p className="text-[10px] text-slate-500 truncate">Pro Developer</p>
                            </div>
                            <Settings className="text-slate-500 w-4 h-4" />
                        </div>
                    </div>
                </aside>
                {/* Main Content Area */}
                <main className="flex-1 flex flex-col overflow-hidden">
                    {/* Top Utility Bar */}
                    <header className="h-16 border-b border-white/5 flex items-center justify-between px-10 bg-background/50 backdrop-blur-sm z-10">
                        <div className="flex items-center gap-4 text-sm font-medium text-slate-400">
                            <a className="hover:text-white" href="#">Documentation</a>
                            <ChevronRight className="w-4 h-4" />
                            <span className="text-white">Quickstart Guide</span>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2">
                                <span className="operational-pulse text-xs font-medium text-emerald-500 ml-4">Status: Operational</span>
                            </div>
                            <div className="h-4 w-[1px] bg-white/10"></div>
                            <div className="flex items-center gap-4">
                                <button className="text-slate-400 hover:text-white transition-colors">
                                    <HelpCircle className="w-5 h-5" />
                                </button>
                                <button className="bg-primary hover:bg-primary/90 text-white text-xs font-bold px-4 py-2 rounded-lg transition-all shadow-lg shadow-primary/20">
                                    Dashboard
                                </button>
                            </div>
                        </div>
                    </header>
                    {/* Scrollable Content */}
                    <div className="flex-1 overflow-y-auto docs-body">
                        <div className="flex w-full max-w-[1400px] mx-auto min-h-full">
                            {/* Center Column: The Documentation */}
                            <article className="flex-1 py-16 px-12 max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-700">
                                <header className="mb-12">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 text-[10px] font-bold uppercase tracking-wider mb-6">
                                        <Sparkles className="w-3.5 h-3.5" />
                                        New Version Available
                                    </div>
                                    <h1 className="text-5xl font-extrabold text-white tracking-tight mb-4">Quickstart Guide</h1>
                                    <p className="text-xl text-slate-400 leading-relaxed font-light">
                                        Learn how to initialize your first AI automation agent with Neuron&apos;s high-performance SDK. Follow these three steps to go from zero to a live agent in under 5 minutes.
                                    </p>
                                </header>
                                <section className="space-y-12">
                                    {/* Step 1 */}
                                    <div>
                                        <h3 className="flex items-center gap-3 text-2xl font-bold text-white mb-4">
                                            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/5 border border-white/10 text-primary text-sm font-mono italic">01</span>
                                            Install the SDK
                                        </h3>
                                        <p className="text-slate-400 leading-relaxed mb-6">
                                            Start by adding the Neuron core package to your project. Our SDK is optimized for low-latency inference and secure agentic workflows.
                                        </p>
                                        <div className="relative group">
                                            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 to-cyan-400/20 rounded-xl blur opacity-30 group-hover:opacity-100 transition duration-1000"></div>
                                            <div className="relative bg-surface border border-white/5 rounded-xl p-4 font-mono text-sm overflow-hidden">
                                                <div className="flex justify-between items-center mb-2 border-b border-white/5 pb-2">
                                                    <span className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Terminal</span>
                                                    <Copy className="text-slate-500 w-4 h-4 cursor-pointer hover:text-white" />
                                                </div>
                                                <div className="text-cyan-400">npm install <span className="text-white">@neuron/sdk-core</span></div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Step 2 */}
                                    <div>
                                        <h3 className="flex items-center gap-3 text-2xl font-bold text-white mb-4">
                                            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/5 border border-white/10 text-primary text-sm font-mono italic">02</span>
                                            Authenticate Your Client
                                        </h3>
                                        <p className="text-slate-400 leading-relaxed mb-6">
                                            Obtain your <code className="font-mono text-cyan-400 bg-cyan-400/10 px-1.5 py-0.5 rounded text-sm font-medium">NEURON_API_KEY</code> from the developer dashboard. We recommend using environment variables for security.
                                        </p>
                                        <ul className="space-y-3">
                                            <li className="flex items-start gap-3 text-slate-400 text-sm">
                                                <CheckCircle className="text-primary w-[18px] h-[18px] mt-0.5" />
                                                <span>Never commit your API keys to version control systems like GitHub.</span>
                                            </li>
                                            <li className="flex items-start gap-3 text-slate-400 text-sm">
                                                <CheckCircle className="text-primary w-[18px] h-[18px] mt-0.5" />
                                                <span>Use different keys for <code className="font-mono text-xs bg-white/5 px-1 py-0.5 rounded">development</code> and <code className="font-mono text-xs bg-white/5 px-1 py-0.5 rounded">production</code>.</span>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* Step 3 */}
                                    <div>
                                        <h3 className="flex items-center gap-3 text-2xl font-bold text-white mb-4">
                                            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/5 border border-white/10 text-primary text-sm font-mono italic">03</span>
                                            Initialize an Agent
                                        </h3>
                                        <p className="text-slate-400 leading-relaxed mb-6">
                                            Create a new instance of the <span className="font-mono text-white underline decoration-primary/40 underline-offset-4">NeuronAgent</span> class. You&apos;ll need to specify a model, a system prompt, and any specific tools the agent should have access to.
                                        </p>
                                        <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 border-l-4 border-l-primary">
                                            <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                                                <Lightbulb className="text-primary" />
                                                Best Practice
                                            </h4>
                                            <p className="text-slate-400 text-sm leading-relaxed">
                                                Keep your system prompts concise and specific. Ambiguity in the system role can lead to higher latency and unexpected tool execution behaviors.
                                            </p>
                                        </div>
                                    </div>
                                </section>
                                <footer className="mt-20 pt-10 border-t border-white/5 flex items-center justify-between">
                                    <div className="text-slate-500 text-sm">Was this helpful?</div>
                                    <div className="flex items-center gap-4">
                                        <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 hover:bg-white/5 transition-colors text-xs font-medium">
                                            <ThumbsUp className="w-4 h-4" />
                                            Yes
                                        </button>
                                        <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 hover:bg-white/5 transition-colors text-xs font-medium">
                                            <ThumbsDown className="w-4 h-4" />
                                            No
                                        </button>
                                    </div>
                                </footer>
                            </article>
                            {/* Right Column: Interactive Code Playground */}
                            <aside className="w-[500px] py-16 px-10 relative hidden xl:block">
                                <div className="sticky top-16 animate-in slide-in-from-right-10 fade-in duration-1000">
                                    <div className="code-window bg-surface rounded-xl overflow-hidden shadow-2xl">
                                        {/* Code Window Header */}
                                        <div className="h-10 bg-white/5 border-b border-white/5 flex items-center justify-between px-4">
                                            <div className="flex gap-1.5">
                                                <div className="w-3 h-3 rounded-full bg-red-500/30"></div>
                                                <div className="w-3 h-3 rounded-full bg-amber-500/30"></div>
                                                <div className="w-3 h-3 rounded-full bg-emerald-500/30"></div>
                                            </div>
                                            <div className="text-[10px] text-slate-500 font-mono flex items-center gap-2">
                                                <FileText className="w-3 h-3" />
                                                main.ts
                                            </div>
                                            <div className="w-8"></div>
                                        </div>
                                        {/* Code Body */}
                                        <div className="p-6 font-mono text-sm leading-relaxed">
                                        <pre className="whitespace-pre-wrap">
<span className="text-slate-500 italic">{"// Initialize Neuron Client"}</span>
{"\n"}
<span className="text-primary">import</span> {"{ "}<span className="text-cyan-400">NeuronClient</span>{" }"} <span className="text-primary">from</span> <span className="text-emerald-400">{"'@neuron/sdk'"}</span>;
{"\n\n"}
<span className="text-primary">const</span> client = <span className="text-primary">new</span> <span className="text-cyan-400">NeuronClient</span>({'{'}
{"\n"}
  apiKey: <span className="text-emerald-400">process.env.NEURON_KEY</span>,{'\n'}
{'}'});
{"\n\n"}
<span className="text-slate-500 italic">{"// Create our first agent"}</span>
{"\n"}
<span className="text-primary">const</span> agent = <span className="text-primary">await</span> client.<span className="text-cyan-400">agents</span>.<span className="text-primary">create</span>({'{'}
{"\n"}
  name: <span className="text-emerald-400">{"\"ResearchBot\""}</span>,{'\n'}
  model: <span className="text-emerald-400">{"\"neuron-ultra-1\""}</span>,{'\n'}
  systemPrompt: <span className="text-emerald-400">{"\"Analyze datasets.\""}</span>,{'\n'}
  tools: [<span className="text-emerald-400">{"\"web_search\""}</span>, <span className="text-emerald-400">{"\"calculator\""}</span>],{'\n'}
{'}'});
{"\n\n"}
<span className="text-primary">console</span>.<span className="text-primary">log</span>(<span className="text-emerald-400">{`\`Agent \${agent.id} ready!\``}</span>);
                                            </pre>
                                        </div>
                                        {/* Code Footer */}
                                        <div className="bg-white/5 p-4 border-t border-white/5">
                                            <button className="w-full bg-primary/20 hover:bg-primary/30 text-primary text-xs font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all">
                                                <Play className="w-4 h-4" />
                                                Run Example
                                            </button>
                                        </div>
                                    </div>
                                    {/* Additional Info Card */}
                                    <div className="mt-12 bg-surface/50 border border-white/5 rounded-xl p-6 backdrop-blur-md">
                                        <h5 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Request Preview</h5>
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center text-xs">
                                                <span className="text-slate-400">Endpoint</span>
                                                <span className="text-white font-mono">POST /v2/agents</span>
                                            </div>
                                            <div className="flex justify-between items-center text-xs">
                                                <span className="text-slate-400">Status</span>
                                                <span className="flex items-center gap-1.5 text-emerald-400">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                                                    200 OK
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-center text-xs">
                                                <span className="text-slate-400">Latency</span>
                                                <span className="text-white font-mono">142ms</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </aside>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}


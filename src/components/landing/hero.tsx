import { Bot } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="pt-40 pb-20 px-4 w-full max-w-7xl flex flex-col items-center text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs font-mono mb-8">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
        </span>
        NEURON_AGENT v3.1 RELEASED
      </div>
      <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[1.1] mb-6 max-w-4xl bg-gradient-to-b from-white via-white to-slate-500 bg-clip-text text-transparent">
        Automate the Entire <br />
        <span className="text-primary text-glow">Lifecycle</span>
      </h1>
      <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-12 font-light">
        Experience the next generation of AI-driven automation. Deep context
        awareness meets proactive defense in a single platform.
      </p>
      
      {/* 3D IDE Visualization */}
      <div className="relative w-full max-w-4xl [perspective:1000px] group">
        <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full opacity-50 group-hover:opacity-70 transition-opacity"></div>
        
        <div className="relative glass-panel rounded-xl overflow-hidden border border-border shadow-2xl transform [transform:rotateX(12deg)] transition-transform duration-700 group-hover:rotate-x-0">
          <div className="bg-[#0f1115] border-b border-border px-4 py-3 flex items-center justify-between">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <div className="text-xs font-mono text-slate-500">
              main.tsx — Neuron IDE
            </div>
            <div className="w-10"></div>
          </div>
          
          <div className="flex h-[400px] bg-[#020408]/90 text-left font-mono text-sm p-6 overflow-hidden relative">
            <div className="flex flex-col text-slate-600 select-none text-right pr-6 border-r border-border/50">
              {Array.from({ length: 12 }, (_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            
            <div className="pl-6 text-slate-300 w-full">
              <div className="mb-1">
                <span className="text-purple-400">import</span> &#123; Neuron &#125;{" "}
                <span className="text-purple-400">from</span>{" "}
                <span className="text-green-400">{`'@neuron/core'`}</span>;
              </div>
              <div className="mb-1"> </div>
              <div className="mb-1">
                <span className="text-purple-400">const</span> agent ={" "}
                <span className="text-blue-400">new</span> Neuron(&#123;
              </div>
              <div className="mb-1">
                &nbsp;&nbsp;mode: <span className="text-green-400">{`'autonomous'`}</span>,
              </div>
              <div className="mb-1">
                &nbsp;&nbsp;context:{" "}
                <span className="text-yellow-400">process.env.CONTEXT_ID</span>,
              </div>
              <div className="mb-1">&nbsp;&nbsp;security: &#123;</div>
              <div className="mb-1">
                &nbsp;&nbsp;&nbsp;&nbsp;level: <span className="text-orange-400">High</span>,
              </div>
              <div className="mb-1">
                &nbsp;&nbsp;&nbsp;&nbsp;scan: <span className="text-blue-400">true</span>
              </div>
              <div className="mb-1">&nbsp;&nbsp;&#125;</div>
              <div className="mb-1">&#125;);</div>
              <div className="mb-1"> </div>
              <div className="mb-1">
                <span className="text-slate-500">// Initialize neural link</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-purple-400">await</span> agent.
                <span className="text-blue-400">connect</span>();
                <span className="animate-pulse w-2 h-4 bg-primary block"></span>
              </div>
            </div>
            
            <div
              className="absolute bottom-8 right-8 bg-card border border-primary/30 rounded-lg p-4 shadow-xl max-w-xs animate-bounce"
              style={{ animationDuration: "3s" }}
            >
              <div className="flex items-start gap-3">
                <div className="bg-primary/20 p-1 rounded-md text-primary">
                  <Bot size={16} />
                </div>
                <div>
                  <div className="text-xs font-bold text-white mb-1">
                    NEURON_AGENT
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Optimization detected. Refactoring strictly typed interfaces
                    could improve runtime safety by 14%.
                  </p>
                  <div className="mt-2 flex gap-2">
                    <Button size="sm" className="text-[10px] h-auto px-2 py-1">Apply Fix</Button>
                    <Button variant="outline" size="sm" className="text-[10px] h-auto px-2 py-1 bg-white/5 hover:bg-white/10 text-slate-300 border-none">Ignore</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

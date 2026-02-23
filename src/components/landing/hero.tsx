import { Bot, FileCode } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="pt-40 pb-20 px-4 w-full max-w-7xl flex flex-col items-center text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-blue-50 dark:bg-primary/10 text-primary text-xs font-mono mb-8 font-medium">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
        </span>
        NEURON_AGENT v3.1 RELEASED
      </div>
      <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[1.1] mb-6 max-w-4xl text-slate-900 dark:text-white">
        Automate the Entire <br />
        <span className="text-primary text-glow">Lifecycle</span>
      </h1>
      <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl max-w-2xl mb-12 font-light">
        Experience the next generation of AI-driven automation. Deep context
        awareness meets proactive defense in a single platform.
      </p>
      
      <div className="relative w-full max-w-4xl [perspective:1000px] group">
        <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full opacity-40 group-hover:opacity-60 transition-opacity"></div>
        
        <div className="relative bg-background rounded-xl overflow-hidden border shadow-2xl shadow-blue-900/10 dark:shadow-primary/10 transform [transform:rotateX(12deg)] transition-transform duration-700 group-hover:rotate-x-0">
          <div className="bg-slate-50 dark:bg-slate-900/50 border-b px-4 py-3 flex items-center justify-between">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <div className="text-xs font-mono text-muted-foreground">
              main.tsx — Neuron IDE
            </div>
            <div className="w-10"></div>
          </div>
          
          <div className="flex h-[400px]">
            <div className="w-48 bg-slate-50 dark:bg-slate-900/50 border-r hidden sm:flex flex-col p-3 text-xs font-mono text-muted-foreground">
              <div className="mb-2 font-bold text-foreground">EXPLORER</div>
              <div className="pl-2 py-1 bg-background border rounded shadow-sm text-foreground flex items-center gap-2">
                <FileCode className="w-3.5 h-3.5 text-blue-500" /> main.tsx
              </div>
              <div className="pl-2 py-1 hover:bg-accent rounded cursor-pointer flex items-center gap-2">
                <FileCode className="w-3.5 h-3.5 text-yellow-500" /> config.js
              </div>
              <div className="pl-2 py-1 hover:bg-accent rounded cursor-pointer flex items-center gap-2">
                <FileCode className="w-3.5 h-3.5 text-slate-400" /> styles.css
              </div>
            </div>
            <div className="flex-1 bg-background text-left font-mono text-sm p-6 overflow-hidden relative">
              <div className="flex">
                <div className="flex flex-col text-slate-300 dark:text-slate-700 select-none text-right pr-4 border-r dark:border-slate-800 mr-4">
                  {Array.from({ length: 12 }, (_, i) => (
                    <div key={i}>{i + 1}</div>
                  ))}
                </div>
                <div className="w-full text-foreground">
                  <div className="mb-1"><span className="text-code-keyword">import</span> {'{'} <span className="text-foreground">Neuron</span> {'}'} <span className="text-code-keyword">from</span> <span className="text-code-string">'@neuron/core'</span>;</div>
                  <div className="mb-1"> </div>
                  <div className="mb-1"><span className="text-code-keyword">const</span> <span className="text-code-variable">agent</span> = <span className="text-code-keyword">new</span> <span className="text-code-function">Neuron</span>({'{'}</div>
                  <div className="mb-1">  <span className="text-code-property">mode</span>: <span className="text-code-string">'autonomous'</span>,</div>
                  <div className="mb-1">  <span className="text-code-property">context</span>: <span className="text-code-variable">process.env.CONTEXT_ID</span>,</div>
                  <div className="mb-1">  <span className="text-code-property">security</span>: {'{'}</div>
                  <div className="mb-1">    <span className="text-code-property">level</span>: <span className="text-code-variable">High</span>,</div>
                  <div className="mb-1">    <span className="text-code-property">scan</span>: <span className="text-code-keyword">true</span></div>
                  <div className="mb-1">  {'}'}</div>
                  <div className="mb-1">{'}'});</div>
                  <div className="mb-1"> </div>
                  <div className="mb-1"><span className="text-code-comment">// Initialize neural link</span></div>
                  <div className="flex items-center gap-2">
                    <span className="code-keyword">await</span> <span className="code-variable">agent</span>.<span className="code-function">connect</span>();
                    <span className="animate-pulse w-2 h-4 bg-primary block"></span>
                  </div>
                </div>
              </div>
            
              <div
                className="absolute bottom-8 right-8 bg-background border rounded-lg p-4 shadow-xl max-w-xs animate-bounce z-20"
                style={{ animationDuration: "3s" }}
              >
                <div className="flex items-start gap-3">
                  <div className="bg-blue-50 dark:bg-primary/10 p-1 rounded-md text-primary">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-foreground mb-1">
                      NEURON_AGENT
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Optimization detected. Refactoring strictly typed interfaces
                      could improve runtime safety by 14%.
                    </p>
                    <div className="mt-2 flex gap-2">
                      <Button size="sm" className="text-[10px] h-auto px-2 py-1">Apply Fix</Button>
                      <Button variant="outline" size="sm" className="text-[10px] h-auto px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-500 border-slate-200 dark:bg-secondary dark:hover:bg-secondary/80 dark:text-secondary-foreground dark:border-secondary">Ignore</Button>
                    </div>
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

import {
  Network,
  Shield,
  Wand2,
  Terminal,
  Loader2,
} from "lucide-react";

export function TechnicalIntelligence() {
  return (
    <section className="py-24 px-4 w-full max-w-7xl">
      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-black mb-4 tracking-tight text-slate-900 dark:text-white">
          Technical Intelligence
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl">
          Visual node-graph understanding of your entire codebase combined with
          proactive defense mechanisms.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
        {/* Card 1: Deep Context Awareness */}
        <div className="bg-white dark:bg-card rounded-xl p-6 relative overflow-hidden group lg:col-span-2 border shadow-2xl shadow-blue-500/5 dark:shadow-primary/10 transition-all hover:shadow-blue-500/10">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity dark:from-primary/10"></div>
          <div className="relative z-10 h-full flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 text-primary shadow-sm border dark:border-slate-800">
                <Network className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                Deep Context Awareness
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm max-w-sm">
                Full semantic understanding of your repository. Visualize
                dependencies and data flow in real-time.
              </p>
            </div>
            <div
              className="absolute right-0 top-0 bottom-0 w-1/2 md:w-2/3 opacity-30 md:opacity-100 mix-blend-multiply dark:mix-blend-normal"
              style={{
                backgroundImage:
                  "radial-gradient(circle, hsl(var(--primary)) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-primary/20 rounded-full flex items-center justify-center animate-pulse-slow bg-blue-50/50 dark:bg-primary/10">
                <div className="w-24 h-24 border border-primary/40 rounded-full flex items-center justify-center bg-white/50 dark:bg-background/50">
                  <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_15px_hsl(var(--primary))]"></div>
                </div>
              </div>
              <svg
                className="absolute inset-0 w-full h-full text-primary/30 pointer-events-none"
                aria-hidden="true"
              >
                <line
                  stroke="currentColor"
                  strokeWidth="1"
                  x1="20%"
                  y1="20%"
                  x2="50%"
                  y2="50%"
                ></line>
                <line
                  stroke="currentColor"
                  strokeWidth="1"
                  x1="80%"
                  y1="30%"
                  x2="50%"
                  y2="50%"
                ></line>
                <line
                  stroke="currentColor"
                  strokeWidth="1"
                  x1="30%"
                  y1="80%"
                  x2="50%"
                  y2="50%"
                ></line>
              </svg>
            </div>
          </div>
        </div>

        {/* Card 2: Proactive Defense */}
        <div className="bg-white dark:bg-card rounded-xl p-6 relative overflow-hidden group border shadow-2xl shadow-blue-500/5 dark:shadow-primary/10 transition-all hover:shadow-blue-500/10">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-50 dark:bg-primary/10 rounded-full blur-[50px]"></div>
          <div className="relative z-10 h-full flex flex-col">
            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 text-primary shadow-sm border dark:border-slate-800">
                <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              Proactive Defense
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
              3D shield architecture preventing vulnerabilities before deploy.
            </p>
            <div className="mt-auto flex justify-center">
              <div className="relative w-24 h-24">
                <div className="absolute inset-0 border-2 border-primary/20 rounded-lg transform rotate-45 animate-pulse bg-background"></div>
                <div className="absolute inset-2 border-2 border-primary/40 rounded-lg transform rotate-12 bg-blue-50/50 dark:bg-primary/10"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Shield className="text-4xl text-primary drop-shadow-[0_4px_10px_rgba(59,130,246,0.3)]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Instant Refactors */}
        <div className="bg-white dark:bg-card rounded-xl p-6 relative overflow-hidden group border shadow-2xl shadow-blue-500/5 dark:shadow-primary/10 transition-all hover:shadow-blue-500/10">
          <div className="relative z-10 h-full flex flex-col">
            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 text-primary shadow-sm border dark:border-slate-800">
                <Wand2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              Instant Refactors
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-8">
              Automated code cleanup with 99.9% safety guarantees.
            </p>
            <div className="mt-auto">
              <div className="flex justify-between text-xs font-mono text-muted-foreground mb-2">
                <span>OPTIMIZING...</span>
                <span className="text-primary font-bold">98%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border">
                <div
                  className="h-full bg-primary w-[98%]"
                  style={{
                    boxShadow: "0 0 10px hsl(var(--primary))",
                  }}
                ></div>
              </div>
              <div className="mt-4 space-y-2">
                <div className="h-1 w-3/4 bg-slate-100 dark:bg-slate-800 rounded"></div>
                <div className="h-1 w-1/2 bg-slate-100 dark:bg-slate-800 rounded"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 4: Automated PR Reviews */}
        <div className="bg-white dark:bg-card rounded-xl p-0 relative overflow-hidden group lg:col-span-2 flex flex-col border shadow-2xl shadow-blue-500/5 dark:shadow-primary/10 transition-all hover:shadow-blue-500/10">
          <div className="bg-slate-50 dark:bg-slate-900/50 border-b px-4 py-2 flex items-center justify-between">
            <div className="text-xs font-mono text-muted-foreground flex items-center gap-2">
              <Terminal size={14} />
              PR-Review-Bot
            </div>
          </div>
          <div className="p-6 font-mono text-sm h-full bg-background text-muted-foreground">
            <div className="mb-2 text-slate-400">
              # Analyze Pull Request #402
            </div>
            <div className="mb-1">
              <span className="text-green-600 font-bold">➜</span> git fetch origin
              pull/402/head:pr-402
            </div>
            <div className="mb-1">
              <span className="text-green-600 font-bold">➜</span> neuron analyze pr-402
              --depth=full
            </div>
            <div className="my-4 p-3 border border-yellow-500/20 bg-yellow-50 dark:bg-yellow-500/10 rounded text-yellow-800 dark:text-yellow-300 text-xs">
              <span className="font-bold">WARNING:</span> Potential race
              condition detected in <code>PaymentController.ts</code> line 45.
            </div>
            <div className="flex items-center gap-2 text-primary">
              <Loader2 size={14} className="animate-spin" />
              Generating suggested fix...
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

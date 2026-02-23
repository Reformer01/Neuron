import { Cpu, GitFork, Rocket, SearchCode } from "lucide-react";

export function Architecture() {
  const steps = [
    {
      icon: Cpu,
      title: "Compute",
      description: "Distributed inference on edge nodes.",
    },
    {
      icon: GitFork,
      title: "Context",
      description: "Vector embedding of codebase.",
    },
    {
      icon: SearchCode,
      title: "Neural Index",
      description: "Real-time retrieval augmented generation.",
    },
    {
      icon: Rocket,
      title: "Edge Deploy",
      description: "Instant global propagation.",
    },
  ];

  return (
    <section className="py-24 w-full max-w-7xl px-4 text-center">
      <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-12">
        System Architecture
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative">
        <div className="hidden md:block absolute top-12 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
        
        {steps.map((step, index) => (
          <div
            key={index}
            className="flex flex-col items-center relative z-10"
          >
            <div className="w-24 h-24 rounded-2xl bg-card border flex items-center justify-center mb-6 shadow-lg group hover:border-primary/50 transition-colors dark:bg-card">
              <step.icon className="w-10 h-10 text-slate-400 dark:text-slate-500 group-hover:text-primary transition-colors" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
            <p className="text-sm text-muted-foreground">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

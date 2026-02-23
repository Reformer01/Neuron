
import { BrainCircuit } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="fixed top-6 left-0 w-full z-50 flex justify-center px-4">
      <nav className="glass-panel rounded-full px-6 py-3 flex items-center justify-between gap-12 max-w-4xl w-full shadow-2xl shadow-black/50">
        <div className="flex items-center gap-2">
          <BrainCircuit className="text-primary" size={24} />
          <span className="font-bold text-lg tracking-tight">Neuron</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a
            className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
            href="#"
          >
            Solutions
          </a>
          <a
            className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
            href="/docs"
          >
            Docs
          </a>
          <a
            className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
            href="/pricing"
          >
            Pricing
          </a>
        </div>
        <Button
          size="sm"
          className="px-5 rounded-full font-bold shadow-[0_0_15px_rgba(60,131,246,0.4)] hover:shadow-[0_0_25px_rgba(60,131,246,0.6)] transition-all h-auto py-2"
        >
          Get Started
        </Button>
      </nav>
    </header>
  );
}

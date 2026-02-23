
import { BrainCircuit } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="fixed top-6 left-0 w-full z-50 flex justify-center px-4">
      <nav className="bg-white/80 backdrop-blur-xl border border-black/5 rounded-full px-6 py-3 flex items-center justify-between gap-12 max-w-4xl w-full shadow-lg shadow-black/5">
        <div className="flex items-center gap-2">
          <BrainCircuit className="text-primary" size={24} />
          <span className="font-bold text-lg tracking-tight text-slate-900">Neuron</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a
            className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
            href="#"
          >
            Solutions
          </a>
          <a
            className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
            href="/docs"
          >
            Docs
          </a>
          <a
            className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
            href="/pricing"
          >
            Pricing
          </a>
        </div>
        <Button
          size="sm"
          className="px-5 rounded-full font-bold shadow-[0_4px_14px_rgba(59,130,246,0.3)] hover:shadow-[0_6px_20px_rgba(59,130,246,0.4)] transition-all h-auto py-2"
        >
          Get Started
        </Button>
      </nav>
    </header>
  );
}

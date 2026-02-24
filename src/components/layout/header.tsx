
import Link from "next/link";
import { BrainCircuit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "../theme-toggle";

export function Header() {
  return (
    <header className="fixed top-6 left-0 w-full z-50 flex justify-center px-4">
      <nav className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-black/5 dark:border-white/10 rounded-full px-4 py-2 flex items-center justify-between gap-8 max-w-4xl w-full shadow-lg shadow-black/5 dark:shadow-primary/5">
        <Link href="/" className="flex items-center gap-2">
          <BrainCircuit className="text-primary" size={24} />
          <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">NEURON<span className="text-primary">.AI</span></span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <a
            className="text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
            href="#"
          >
            Solutions
          </a>
          <a
            className="text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
            href="/docs"
          >
            Docs
          </a>
          <a
            className="text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
            href="/pricing"
          >
            Pricing
          </a>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            size="sm"
            className="px-5 rounded-full font-bold shadow-[0_4px_14px_rgba(59,130,246,0.3)] hover:shadow-[0_6px_20px_rgba(59,130,246,0.4)] transition-all h-auto py-2"
          >
            Get Started
          </Button>
        </div>
      </nav>
    </header>
  );
}

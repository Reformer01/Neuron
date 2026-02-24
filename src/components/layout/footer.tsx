import { BrainCircuit, Github, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative w-full border-t bg-white dark:bg-transparent pt-20 pb-10 px-4 overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[15vw] font-black text-slate-900 dark:text-white opacity-[0.02] select-none pointer-events-none leading-none">
        NEURON
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <BrainCircuit className="text-primary" />
              <span className="font-bold text-lg text-slate-900 dark:text-white">NEURON<span className="text-primary">.AI</span></span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              San Francisco, CA
              <br />© {new Date().getFullYear()} NEURON.AI Inc.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-slate-900 dark:text-white font-bold">Product</h4>
            <a className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary" href="#">
              Features
            </a>
            <a className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary" href="#">
              Integrations
            </a>
            <a className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary" href="#">
              Enterprise
            </a>
            <a className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary" href="#">
              Changelog
            </a>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-slate-900 dark:text-white font-bold">Resources</h4>
            <a className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary" href="#">
              Documentation
            </a>
            <a className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary" href="#">
              API Reference
            </a>
            <a className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary" href="#">
              Community
            </a>
            <a className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary" href="#">
              Help Center
            </a>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-slate-900 dark:text-white font-bold">Company</h4>
            <a className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary" href="#">
              About
            </a>
            <a className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary" href="#">
              Blog
            </a>
            <a className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary" href="#">
              Careers
            </a>
            <a className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary" href="#">
              Contact
            </a>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-slate-900 dark:text-white font-bold">Legal</h4>
            <a className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary" href="#">
              Privacy
            </a>
            <a className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary" href="#">
              Terms
            </a>
            <a className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary" href="#">
              Security
            </a>
          </div>
        </div>
        <div className="flex justify-between items-center border-t pt-8">
          <div className="flex gap-4">
            <a
              className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              href="#"
            >
              <span className="sr-only">Twitter</span>
              <Twitter className="h-5 w-5" />
            </a>
            <a
              className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              href="#"
            >
              <span className="sr-only">GitHub</span>
              <Github className="h-5 w-5" />
            </a>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
              ALL SYSTEMS NORMAL
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

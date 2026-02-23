import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Cta() {
  return (
    <section className="py-32 px-4 w-full relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-blue-50 dark:from-primary/10 to-transparent"></div>
        <div className="absolute w-full h-full opacity-30">
          <div
            className="absolute left-1/4 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-primary/40 to-transparent animate-beam"
            style={{ animationDelay: "0s" }}
          ></div>
          <div
            className="absolute left-2/4 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-primary/60 to-transparent animate-beam"
            style={{ animationDelay: "1.2s" }}
          ></div>
          <div
            className="absolute left-3/4 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-primary/40 to-transparent animate-beam"
            style={{ animationDelay: "0.5s" }}
          ></div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto text-center relative z-10 bg-white/70 dark:bg-slate-900/70 backdrop-blur-lg p-12 rounded-3xl border border-white dark:border-slate-800 shadow-2xl shadow-blue-500/10 dark:shadow-primary/10">
        <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-6">
          Ready to go Warp Speed?
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-lg mb-10 max-w-xl mx-auto">
          Join thousands of developers building the future with Neuron.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button
            size="lg"
            className="bg-slate-900 text-white hover:bg-slate-800 dark:bg-primary dark:hover:bg-primary/90 dark:text-primary-foreground font-bold px-8 py-3 rounded-full transition-colors h-auto shadow-lg shadow-slate-900/20"
          >
            Start Building Now
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-transparent text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold px-8 py-3 rounded-full transition-colors h-auto"
          >
            Read Documentation <ArrowRight size={16} className="ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}

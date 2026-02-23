import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Cta() {
  return (
    <section className="py-32 px-4 w-full relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent"></div>
        <div className="absolute w-full h-full">
          <div
            className="absolute left-1/4 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-primary/30 to-transparent animate-beam"
            style={{ animationDelay: "0s" }}
          ></div>
          <div
            className="absolute left-2/4 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-primary/50 to-transparent animate-beam"
            style={{ animationDelay: "1.2s" }}
          ></div>
          <div
            className="absolute left-3/4 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-primary/30 to-transparent animate-beam"
            style={{ animationDelay: "0.5s" }}
          ></div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto text-center relative z-10 glass-panel p-12 rounded-3xl border border-primary/30 shadow-[0_0_100px_rgba(60,131,246,0.2)]">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
          Ready to go Warp Speed?
        </h2>
        <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
          Join thousands of developers building the future with Neuron.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button
            size="lg"
            className="bg-white text-black hover:bg-slate-200 font-bold px-8 py-3 rounded-full transition-colors h-auto"
          >
            Start Building Now
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-transparent border-white/20 text-white hover:bg-white/5 font-bold px-8 py-3 rounded-full transition-colors h-auto"
          >
            Read Documentation <ArrowRight size={16} className="ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}

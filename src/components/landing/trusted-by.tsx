import { Icons } from "@/components/icons";

export function TrustedBy() {
  return (
    <section className="py-10 w-full border-y border-white/5 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
        <span className="text-sm font-medium text-slate-500 uppercase tracking-widest whitespace-nowrap">
          Trusted by innovative teams
        </span>
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          <Icons.Vercel />
          <Icons.Linear />
          <Icons.GitHub />
          <Icons.Docker />
        </div>
      </div>
    </section>
  );
}

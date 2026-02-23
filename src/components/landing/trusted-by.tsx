import { Icons } from "@/components/icons";

export function TrustedBy() {
  return (
    <section className="py-10 w-full border-y bg-white dark:bg-transparent">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-widest whitespace-nowrap">
          Trusted by innovative teams
        </span>
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500 text-slate-900 dark:text-white dark:invert dark:hover:invert-0">
          <Icons.Vercel className="h-6" />
          <Icons.Linear className="" />
          <Icons.GitHub className="h-7" />
          <Icons.Docker className="h-6" />
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { placeholderImages } from "@/lib/placeholder-images";

const testimonials = [
    {
        value: "50%",
        metric: "Faster Deploy Times",
        quote: "Neuron isn't just a tool; it's an extra engineer on the team. The context awareness is spooky good.",
        author: {
            name: "Sarah Jenkins",
            role: "CTO at TechFlow",
            image: placeholderImages.find(p => p.id === "sarah-jenkins")!,
        },
        className: "md:mt-0",
    },
    {
        value: "Zero",
        metric: "Critical Vulnerabilities",
        quote: "The proactive defense shield caught a dependency injection attack that our manual audit missed completely.",
        author: {
            name: "Marcus Chen",
            role: "Lead DevOps, SkyNet Inc",
            image: placeholderImages.find(p => p.id === "marcus-chen")!,
        },
        className: "md:mt-12",
    },
];

export function Testimonials() {
  return (
    <section className="py-24 px-4 w-full relative overflow-hidden bg-slate-50 dark:bg-background">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-slate-200 dark:text-white/5 select-none pointer-events-none z-0 opacity-40">
        REVIEWS
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        {testimonials.map((testimonial, index) => (
            <div key={index} className={`bg-white/80 dark:bg-card/80 backdrop-blur-md p-8 rounded-2xl border border-white dark:border-slate-800 shadow-xl ${testimonial.className}`}>
                <div className="text-4xl font-black text-slate-900 dark:text-white mb-2">{testimonial.value}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400 font-mono mb-8 uppercase tracking-wider">
                    {testimonial.metric}
                </div>
                <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed italic">
                    &quot;{testimonial.quote}&quot;
                </p>
                <div className="mt-6 flex items-center gap-4">
                    <Image
                        src={testimonial.author.image.imageUrl}
                        alt={`Portrait of ${testimonial.author.name}`}
                        width={40}
                        height={40}
                        className="rounded-full bg-slate-200 object-cover shadow-inner"
                        data-ai-hint={testimonial.author.image.imageHint}
                    />
                    <div>
                        <div className="text-slate-900 dark:text-white font-bold text-sm">{testimonial.author.name}</div>
                        <div className="text-slate-500 dark:text-slate-400 text-xs">{testimonial.author.role}</div>
                    </div>
                </div>
            </div>
        ))}
      </div>
    </section>
  );
}

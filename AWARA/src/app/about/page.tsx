import { PageShell } from "@/components/site-chrome";
import { Compass, HeartHandshake, Radar } from "lucide-react";

export default function AboutPage() {
  const principles = [
    { title: "Signal before noise", icon: Radar, copy: "Forecasts, local timing, and traveller intent shape recommendations." },
    { title: "Designed with feeling", icon: HeartHandshake, copy: "The product should feel premium before a booking form ever appears." },
    { title: "Routes with memory", icon: Compass, copy: "Every trip keeps a story spine: food, stays, roads, light, and weather." },
  ];

  return (
    <PageShell>
      <section className="bg-ink px-6 pb-24 pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-black uppercase tracking-[0.28em] text-teal">About AWARA</p>
          <h1 className="mt-4 max-w-5xl text-5xl font-black tracking-[-0.05em] sm:text-7xl">
            A travel agency for people who want the trip to feel alive before it begins.
          </h1>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {principles.map((item) => (
              <article key={item.title} className="glass rounded-[2rem] p-6">
                <item.icon className="text-gold" size={30} />
                <h2 className="mt-8 text-2xl font-black">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-cloud/72">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

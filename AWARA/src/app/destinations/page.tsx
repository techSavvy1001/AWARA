import { PageShell } from "@/components/site-chrome";
import { destinations } from "@/lib/data";
import { Star } from "lucide-react";

export default function DestinationsPage() {
  return (
    <PageShell>
      <section className="bg-ink px-6 pb-20 pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-black uppercase tracking-[0.28em] text-teal">Destinations</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-black tracking-[-0.05em] sm:text-7xl">
            Places chosen for timing, texture, and story.
          </h1>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {destinations.map((destination) => (
              <article key={destination.name} className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06]">
                <div className="relative h-72 overflow-hidden">
                  <img src={destination.image} alt={destination.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-3xl font-black">{destination.name}</h2>
                    <span className="flex items-center gap-1 text-sm text-gold"><Star size={15} fill="currentColor" /> {destination.mood}</span>
                  </div>
                  <p className="mt-2 text-sm font-bold text-cloud/60">{destination.region}</p>
                  <p className="mt-4 text-sm leading-6 text-cloud/75">{destination.bestFor}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold">{destination.weatherCode}</span>
                    <span className="font-black text-gold">{destination.price}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

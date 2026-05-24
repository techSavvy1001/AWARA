import { PageShell } from "@/components/site-chrome";
import { packages } from "@/lib/data";
import { CalendarDays, CheckCircle2 } from "lucide-react";

export default function PackagesPage() {
  return (
    <PageShell>
      <section className="bg-ink px-6 pb-24 pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-black uppercase tracking-[0.28em] text-gold">Packages</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-black tracking-[-0.05em] sm:text-7xl">
            Premium routes engineered for the season.
          </h1>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {packages.map((trip) => (
              <article key={trip.name} className="glass rounded-[2rem] p-6">
                <p className="flex items-center gap-2 text-sm font-black text-gold">
                  <CalendarDays size={17} /> {trip.days}
                </p>
                <h2 className="mt-4 text-3xl font-black tracking-[-0.03em]">{trip.name}</h2>
                <p className="mt-4 text-4xl font-black">{trip.price}</p>
                <div className="mt-6 grid gap-3">
                  {trip.highlights.map((item) => (
                    <p key={item} className="flex items-center gap-3 text-sm text-cloud/80">
                      <CheckCircle2 size={17} className="text-teal" /> {item}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

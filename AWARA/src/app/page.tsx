import { DestinationPreview, Hero, ServiceGrid, TrustRibbon } from "@/components/sections";
import { PageShell } from "@/components/site-chrome";
import { packages } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <TrustRibbon />
      <ServiceGrid />
      <DestinationPreview />
      <section className="bg-mist px-6 py-24 text-ink">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.86fr_1.14fr]">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.28em] text-coral">
                Signature packages
              </p>
              <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] sm:text-6xl">
                Ready-made, but never generic.
              </h2>
              <p className="mt-6 text-lg leading-8 text-ink/65">
                Each package can be tuned by weather, hotel style, cafe stops,
                transfer comfort, and the traveller&apos;s appetite for adventure.
              </p>
              <Link href="/packages" className="mt-8 inline-flex items-center gap-2 font-black text-coral">
                See packages <ArrowRight size={17} />
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {packages.map((trip) => (
                <article key={trip.name} className="rounded-[2rem] border border-ink/10 bg-white p-6 shadow-xl shadow-ink/5">
                  <p className="text-sm font-black text-coral">{trip.days}</p>
                  <h3 className="mt-3 text-2xl font-black tracking-[-0.03em]">{trip.name}</h3>
                  <p className="mt-3 text-3xl font-black">{trip.price}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {trip.highlights.map((item) => (
                      <span key={item} className="rounded-full bg-ink/[0.06] px-3 py-1 text-xs font-bold">
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

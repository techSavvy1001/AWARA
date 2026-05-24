import Link from "next/link";
import { ArrowRight, Search, Star } from "lucide-react";
import { destinations, heroStats, services, trustSignals } from "@/lib/data";
import { MagneticCard, Reveal } from "./motion-kit";
import { TravelOrb } from "./travel-orb";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden px-6 pb-20 pt-32">
      <div className="absolute inset-0 -z-20">
        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=85"
          alt=""
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(84,214,194,0.28),transparent_30%),linear-gradient(110deg,rgba(7,9,15,0.98),rgba(7,9,15,0.68)_52%,rgba(7,9,15,0.92))]" />
        <div className="soft-grid absolute inset-0 opacity-60" />
      </div>
      <div className="aurora absolute right-[-12%] top-[10%] -z-10 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(238,207,139,0.35),rgba(255,122,99,0.12)_45%,transparent_70%)] blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
        <Reveal>
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-cloud shadow-2xl backdrop-blur">
              <span className="size-2 rounded-full bg-teal shadow-[0_0_22px_#54d6c2]" />
              Live weather-led travel agency
            </div>
            <h1 className="mt-8 max-w-5xl text-balance text-6xl font-black leading-[0.92] tracking-[-0.04em] text-mist sm:text-7xl lg:text-8xl">
              Travel that moves with the sky.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-cloud/82 sm:text-xl">
              AWARA blends premium travel planning, hotel discovery, cafe culture,
              and forecast intelligence into one cinematic booking experience.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/hotels"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 text-sm font-black text-ink shadow-2xl shadow-gold/20 transition hover:-translate-y-1"
              >
                Search stays <Search size={17} />
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-4 text-sm font-bold text-mist backdrop-blur transition hover:-translate-y-1 hover:bg-white/15"
              >
                Weather blog <ArrowRight size={17} />
              </Link>
            </div>
            <div className="mt-12 grid max-w-xl grid-cols-3 gap-3">
              {heroStats.map((stat) => (
                <div key={stat.label} className="glass rounded-3xl p-4">
                  <p className="text-2xl font-black text-mist">{stat.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-cloud/58">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="h-[28rem] min-h-[22rem] lg:h-[38rem]">
          <div className="glass relative h-full overflow-hidden rounded-[2rem]">
            <TravelOrb />
            <div className="absolute bottom-5 left-5 right-5 rounded-3xl border border-white/10 bg-ink/45 p-4 backdrop-blur-xl">
              <p className="text-sm font-bold text-gold">AWARA Signal</p>
              <p className="mt-1 text-sm text-cloud/75">
                Himachal districts pulsing by route beauty, weather, altitude, and story value.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ServiceGrid() {
  return (
    <section className="bg-mist px-6 py-24 text-ink">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-coral">
              Agency OS
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] sm:text-6xl">
              Built like a travel command center.
            </h2>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.06}>
              <MagneticCard className="h-full rounded-3xl border border-ink/10 bg-white p-6 shadow-[0_24px_80px_rgba(7,9,15,0.08)]">
                <service.icon className="text-coral" size={30} />
                <h3 className="mt-8 text-xl font-black">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/62">{service.copy}</p>
              </MagneticCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DestinationPreview() {
  return (
    <section className="bg-[#090d16] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <div>
              <p className="text-sm font-black uppercase tracking-[0.28em] text-teal">
                Destination pulse
              </p>
              <h2 className="mt-4 max-w-3xl text-4xl font-black tracking-[-0.04em] sm:text-6xl">
                Six routes ready for a better season.
              </h2>
            </div>
          </Reveal>
          <Link href="/destinations" className="inline-flex items-center gap-2 font-bold text-gold">
            Explore all <ArrowRight size={17} />
          </Link>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {destinations.slice(0, 6).map((destination, index) => (
            <Reveal key={destination.name} delay={index * 0.05}>
              <MagneticCard className="group relative min-h-[25rem] overflow-hidden rounded-[2rem]">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="mb-4 inline-flex rounded-full bg-white/14 px-3 py-1 text-xs font-bold text-mist backdrop-blur">
                    {destination.weatherCode}
                  </div>
                  <h3 className="text-3xl font-black">{destination.name}</h3>
                  <p className="mt-2 text-sm text-cloud/78">{destination.bestFor}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-sm font-bold text-gold">{destination.price}</span>
                    <span className="flex items-center gap-1 text-sm text-mist">
                      <Star size={15} fill="currentColor" /> {destination.mood}
                    </span>
                  </div>
                </div>
              </MagneticCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustRibbon() {
  return (
    <section className="overflow-hidden border-y border-white/10 bg-ink py-5">
      <div className="flex min-w-max animate-[marquee_28s_linear_infinite] gap-4 px-4">
        {[...trustSignals, ...trustSignals].map((signal, index) => (
          <div
            key={`${signal.label}-${index}`}
            className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-bold text-cloud"
          >
            <signal.icon size={17} className="text-gold" />
            {signal.label}
          </div>
        ))}
      </div>
    </section>
  );
}

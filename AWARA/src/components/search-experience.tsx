"use client";

import { useMemo, useState } from "react";
import { Coffee, Hotel, MapPin, Search, SlidersHorizontal, Star } from "lucide-react";
import { cafes, hotels } from "@/lib/data";
import { cn } from "@/lib/utils";

type Mode = "hotels" | "cafes";

export function SearchExperience({ mode }: { mode: Mode }) {
  const [query, setQuery] = useState("");
  const [premiumOnly, setPremiumOnly] = useState(false);
  const isHotels = mode === "hotels";
  const items = isHotels ? hotels : cafes;

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      const searchable = Object.values(item).join(" ").toLowerCase();
      const pricePass = !isHotels || !premiumOnly || ("price" in item && item.price >= 8000);
      return searchable.includes(needle) && pricePass;
    });
  }, [isHotels, items, premiumOnly, query]);

  return (
    <section className="bg-mist px-6 py-24 text-ink">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-coral">
              {isHotels ? "Stay search" : "Cafe search"}
            </p>
            <h1 className="mt-4 text-5xl font-black tracking-[-0.05em] sm:text-7xl">
              {isHotels ? "Find a stay with a point of view." : "Find the cafe behind the trip."}
            </h1>
            <p className="mt-6 text-lg leading-8 text-ink/65">
              Search by city, mood, rating, specialty, or travel style. The result grid updates
              instantly with polished cards and booking intent.
            </p>
          </div>
          <div className="rounded-[2rem] border border-ink/10 bg-white p-4 shadow-[0_24px_100px_rgba(7,9,15,0.12)]">
            <div className="flex flex-col gap-3 md:flex-row">
              <label className="flex flex-1 items-center gap-3 rounded-2xl border border-ink/10 bg-ink/[0.03] px-4 py-3">
                <Search size={18} className="text-coral" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={isHotels ? "Search Leh, villa, spa..." : "Search brunch, roastery..."}
                  className="w-full bg-transparent text-sm font-semibold outline-none placeholder:text-ink/40"
                />
              </label>
              {isHotels && (
                <button
                  onClick={() => setPremiumOnly((value) => !value)}
                  className={cn(
                    "inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-black transition",
                    premiumOnly ? "bg-ink text-mist" : "bg-ink/[0.06] text-ink",
                  )}
                >
                  <SlidersHorizontal size={17} />
                  Premium
                </button>
              )}
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {filtered.map((item) => (
                <article
                  key={item.name}
                  className="rounded-3xl border border-ink/10 bg-white p-5 transition hover:-translate-y-1 hover:shadow-2xl"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="grid size-12 place-items-center rounded-2xl bg-coral/10 text-coral">
                      {isHotels ? <Hotel size={22} /> : <Coffee size={22} />}
                    </div>
                    <span className="flex items-center gap-1 rounded-full bg-gold/30 px-3 py-1 text-xs font-black">
                      <Star size={13} fill="currentColor" /> {item.rating}
                    </span>
                  </div>
                  <h3 className="mt-5 text-2xl font-black tracking-[-0.03em]">{item.name}</h3>
                  <p className="mt-2 flex items-center gap-2 text-sm font-bold text-ink/58">
                    <MapPin size={15} /> {item.city}
                  </p>
                  <p className="mt-4 text-sm leading-6 text-ink/65">
                    {"type" in item ? item.type : item.vibe}
                  </p>
                  {"tags" in item ? (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-ink/[0.06] px-3 py-1 text-xs font-bold">
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-5 rounded-2xl bg-ink/[0.04] p-3 text-sm font-bold">
                      {item.specialty}
                    </p>
                  )}
                  {"price" in item && (
                    <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4">
                      <span className="text-sm text-ink/55">per night</span>
                      <span className="text-xl font-black">₹{item.price.toLocaleString("en-IN")}</span>
                    </div>
                  )}
                </article>
              ))}
            </div>
            {filtered.length === 0 && (
              <div className="mt-4 rounded-3xl border border-dashed border-ink/20 p-8 text-center text-sm font-bold text-ink/55">
                No matches yet. Try another city or vibe.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { CloudSun, Loader2, MapPin, ThermometerSun, Wind } from "lucide-react";
import { blogPosts, forecastCities } from "@/lib/data";

type Forecast = {
  daily?: {
    time: string[];
    temperature_2m_max: number[];
    precipitation_probability_max: number[];
    wind_speed_10m_max: number[];
  };
};

function scoreDay(temp: number, rain: number, wind: number) {
  const comfort = Math.max(0, 100 - Math.abs(temp - 24) * 4);
  const dry = Math.max(0, 100 - rain);
  const calm = Math.max(0, 100 - wind * 2);
  return Math.round(comfort * 0.45 + dry * 0.35 + calm * 0.2);
}

export function WeatherBlog() {
  const [selected, setSelected] = useState(forecastCities[1]);
  const [forecast, setForecast] = useState<Forecast | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${selected.latitude}&longitude=${selected.longitude}&daily=temperature_2m_max,precipitation_probability_max,wind_speed_10m_max&timezone=auto&forecast_days=5`,
      { signal: controller.signal },
    )
      .then((response) => response.json())
      .then((data) => setForecast(data))
      .catch(() => setForecast(null))
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [selected]);

  const daily = forecast?.daily;
  const topScore = useMemo(() => {
    if (!daily) return null;
    return scoreDay(
      daily.temperature_2m_max[0],
      daily.precipitation_probability_max[0],
      daily.wind_speed_10m_max[0],
    );
  }, [daily]);

  return (
    <section className="bg-mist px-6 py-24 text-ink">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-coral">
              /blog weather intelligence
            </p>
            <h1 className="mt-4 text-5xl font-black tracking-[-0.05em] sm:text-7xl">
              Recent updates that answer: where now?
            </h1>
            <p className="mt-6 text-lg leading-8 text-ink/65">
              The blog is wired to forecast data and destination storytelling, so present
              recommendations can react to heat, rain probability, and wind.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {forecastCities.map((city) => (
                <button
                  key={city.name}
                  onClick={() => {
                    setLoading(true);
                    setSelected(city);
                  }}
                  className={`rounded-full px-4 py-2 text-sm font-black transition ${
                    selected.name === city.name
                      ? "bg-ink text-mist"
                      : "bg-white text-ink hover:bg-gold"
                  }`}
                >
                  {city.name}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] bg-ink p-5 text-mist shadow-[0_24px_100px_rgba(7,9,15,0.18)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="flex items-center gap-2 text-sm font-bold text-gold">
                  <MapPin size={16} /> {selected.name}
                </p>
                <h2 className="mt-2 text-3xl font-black tracking-[-0.04em]">
                  {selected.theme}
                </h2>
              </div>
              <div className="rounded-3xl bg-white/10 px-4 py-3 text-right">
                <p className="text-xs uppercase tracking-[0.2em] text-cloud/60">AWARA score</p>
                <p className="text-3xl font-black text-gold">{topScore ?? "--"}</p>
              </div>
            </div>
            {loading ? (
              <div className="grid min-h-64 place-items-center text-cloud/70">
                <Loader2 className="animate-spin" />
              </div>
            ) : daily ? (
              <div className="mt-6 grid gap-3">
                {daily.time.map((day, index) => (
                  <div
                    key={day}
                    className="grid gap-3 rounded-3xl border border-white/10 bg-white/[0.06] p-4 sm:grid-cols-4"
                  >
                    <p className="font-black">
                      {new Date(day).toLocaleDateString("en-IN", {
                        weekday: "short",
                        day: "numeric",
                      })}
                    </p>
                    <p className="flex items-center gap-2 text-sm text-cloud/80">
                      <ThermometerSun size={16} className="text-coral" />
                      {daily.temperature_2m_max[index]} deg C
                    </p>
                    <p className="flex items-center gap-2 text-sm text-cloud/80">
                      <CloudSun size={16} className="text-gold" />
                      {daily.precipitation_probability_max[index]}% rain
                    </p>
                    <p className="flex items-center gap-2 text-sm text-cloud/80">
                      <Wind size={16} className="text-teal" />
                      {daily.wind_speed_10m_max[index]} km/h
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.06] p-6 text-cloud/70">
                Forecast could not load right now. The editorial cards below still remain available.
              </div>
            )}
          </div>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="rounded-[2rem] border border-ink/10 bg-white p-6 shadow-xl shadow-ink/5"
            >
              <p className="text-sm font-black text-coral">
                {post.city} - {post.read}
              </p>
              <h3 className="mt-4 text-2xl font-black tracking-[-0.03em]">{post.title}</h3>
              <p className="mt-4 text-sm leading-6 text-ink/62">{post.signal}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

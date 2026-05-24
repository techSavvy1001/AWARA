"use client";

import dynamic from "next/dynamic";

const Scene = dynamic(() => import("./travel-scene"), {
  ssr: false,
  loading: () => <div className="h-full w-full rounded-[2rem] bg-white/5" />,
});

export function TravelOrb() {
  return <Scene />;
}

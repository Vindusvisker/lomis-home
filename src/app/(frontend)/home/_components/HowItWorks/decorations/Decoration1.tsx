"use client";
import { WobbleCard } from "@/components/ui/wobble-card";

export default function Decoration1() {
  return (
    <div className="absolute inset-0 pointer-events-auto p-6 flex items-end justify-end">
      <WobbleCard
        containerClassName="w-80 h-40 bg-gradient-to-br from-blue-500 to-cyan-500"
        className="p-6"
      >
        <div className="flex items-center gap-3">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <div>
            <h3 className="text-white text-lg font-bold">Ferdig mockup</h3>
            <p className="text-white/80 text-sm">Ingen forpliktelser</p>
          </div>
        </div>
      </WobbleCard>
    </div>
  );
}

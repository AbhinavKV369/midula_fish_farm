'use client'

import SmartImage from '@/components/ui/SmartImage'
import { ArrowUpRight } from 'lucide-react'
import { FishSpecies } from '@/data/fish'

interface FishCardProps {
  fish: FishSpecies
  onSelect: (fish: FishSpecies) => void
}

export default function FishCard({ fish, onSelect }: FishCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(fish)}
      className="group relative flex flex-col text-left rounded-3xl overflow-hidden bg-white border border-ink-900/10 shadow-[0_12px_32px_rgba(7,38,28,0.06)] hover:shadow-[0_24px_56px_rgba(7,38,28,0.16)] hover:-translate-y-1.5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-500"
    >
      {/* Portrait Container */}
      <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-forest-950">
        <SmartImage
          src={fish.image}
          alt={fish.name}
          fill
          sizes="(max-width: 640px) 88vw, (max-width: 1024px) 45vw, 24vw"
          className="object-cover transition-all duration-700 ease-out group-hover:scale-108"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
        />

        {/* Top Category Pill */}
        <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
          <span className="rounded-full bg-forest-950/75 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-lime-300">
            {fish.category}
          </span>
          <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <ArrowUpRight size={15} />
          </span>
        </div>

        {/* Bottom Editorial Title Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <p className="text-[10px] font-medium italic tracking-wide text-cream-200/75">
            {fish.scientificName}
          </p>
          <h3 className="mt-0.5 font-serif text-xl sm:text-2xl font-semibold text-white leading-tight">
            {fish.name}
          </h3>
        </div>
      </div>

      {/* Concise Footer Detail Bar */}
      <div className="w-full px-4 sm:px-5 py-3.5 flex flex-col gap-2 bg-white border-t border-ink-900/5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-ink-700 line-clamp-1 font-medium">{fish.tagline}</span>
          <span className="text-[10px] font-semibold text-forest-900 bg-lime-300/60 px-2 py-0.5 rounded-full shrink-0">
            {fish.careLevel}
          </span>
        </div>
        <div className="flex items-center justify-between text-[11px] text-ink-500 pt-1 border-t border-ink-900/5">
          <span>{fish.temperament}</span>
          <span className="font-semibold text-forest-800 group-hover:text-lime-700 transition-colors">
            View Details &amp; Enquiry →
          </span>
        </div>
      </div>
    </button>
  )
}

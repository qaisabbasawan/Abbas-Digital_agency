import { clientSites } from '../data/clientSites'

/* Social proof strip under the hero — the live client websites (see
   src/data/clientSites.js), so new portfolio sites appear here automatically. */
const items = clientSites.map(s => s.title)

export default function Marquee() {
  const track = [...items, ...items, ...items] // .marquee-track shifts by one copy (-33.33%)
  return (
    <div className="border-y border-white/10 bg-bg-dark2/60 backdrop-blur-xs">
      <div className="flex flex-col md:flex-row md:items-center">
        <p className="shrink-0 pt-3 md:pt-4 pb-0 md:pb-4 text-center md:text-left md:pl-8 lg:pl-[max(3rem,calc((100vw_-_80rem)/2_+_3rem))] md:pr-6 text-[10.5px] uppercase tracking-[0.25em] text-white/45 md:border-r md:border-white/10">
          Live client websites
        </p>
        <div className="py-3 md:py-4 overflow-hidden marquee-wrapper flex-1 min-w-0">
          <div className="marquee-track select-none" style={{ animationDuration: `${items.length * 4}s` }}>
            {track.map((item, i) => (
              <span key={i} aria-hidden={i >= items.length || undefined} className="flex items-center gap-6 px-6 font-syne font-bold text-xs uppercase tracking-[0.22em] text-white/55 whitespace-nowrap">
                {item}
                <span className="text-brand-pink text-base leading-none">◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

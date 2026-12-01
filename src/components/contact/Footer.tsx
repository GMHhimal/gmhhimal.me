import { personal } from '@/data/personal'
import { scrollToTarget } from '@/lib/motion'

export function Footer() {
  return (
    <footer className="gutter mx-auto flex max-w-[1400px] flex-wrap items-end justify-between gap-8 border-t border-line pb-10 pt-10" style={{ paddingBottom: 'max(40px, env(safe-area-inset-bottom, 0px))' }}>
      <div>
        <p className="heading text-[20px]">
          {personal.shortName.toUpperCase()} © {new Date().getFullYear()}
        </p>
        <p className="mt-2 text-[14px] text-ink-soft">Designed. Developed. Animated. By {personal.firstName}.</p>
      </div>
      <button
        type="button"
        onClick={() => scrollToTarget(0)}
        className="group flex items-center gap-3 rounded-full border border-ink/15 py-2 pl-5 pr-2 text-[14px] font-semibold transition-colors hover:border-green"
      >
        Back to top
        <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-ink text-white transition-colors group-hover:bg-green">
          <span className="transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-9">↑</span>
          <span className="absolute translate-y-9 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0">↑</span>
        </span>
      </button>
    </footer>
  )
}

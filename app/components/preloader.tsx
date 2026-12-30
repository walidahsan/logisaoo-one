export function Preloader() {
  return (
    <div className="preloader fixed inset-0 z-100 overflow-hidden bg-[#040507]" aria-hidden="true">
      <p className="label absolute top-10 left-6 text-dim sm:left-10">Grand House Removals</p>
      <p className="label absolute top-10 right-6 text-dim max-sm:hidden sm:right-10">Moves across the UK</p>
      <div className="preloader-line absolute top-1/2 left-0 h-px w-[110vw] origin-left -rotate-[10deg] [background:var(--brand-gradient)] shadow-[0_0_34px_6px_rgb(25_118_210/0.45)]" />
      <div className="absolute inset-0 grid place-items-center">
        <div className="display relative text-[clamp(2.7rem,11vw,9rem)] whitespace-nowrap">
          <span className="block text-transparent [-webkit-text-stroke:1px_#3a3f4b]">GRAND HOUSE</span>
          <span className="preloader-fill brand-text absolute inset-0 pr-[0.1em]">GRAND HOUSE</span>
        </div>
      </div>
      <p className="label absolute bottom-10 left-6 text-dim sm:left-10">Loading the van</p>
      <p className="display absolute right-6 bottom-8 text-7xl sm:right-10 sm:text-8xl">
        <span className="preloader-count" />
        <span className="brand-text pr-2">%</span>
      </p>
    </div>
  );
}

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="group/heading">
      {eyebrow && (
        <p className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        {title}
      </h2>
      <span className="mt-2.5 block h-[2.5px] w-12 origin-left rounded-full bg-accent-gradient transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/heading:scale-x-125" />
      {description && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
          {description}
        </p>
      )}
    </div>
  )
}

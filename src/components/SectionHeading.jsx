export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div>
      {eyebrow && (
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-accent">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">{title}</h2>
      <span className="mt-3 block h-[3px] w-14 rounded-full bg-accent-gradient" />
      {description && <p className="mt-4 max-w-2xl text-neutral-300">{description}</p>}
    </div>
  )
}

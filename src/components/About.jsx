import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="section-shell py-16 sm:py-24">
      <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_240px]">
        <div>
          <SectionHeading eyebrow="Who I am" title="About" />

          <p className="mt-6 text-base leading-relaxed text-neutral-200 sm:text-lg">
            I design and build production-ready internal software, multi-tenant ERPs, and applied
            computer vision pipelines. My focus is helping businesses eliminate manual spreadsheet
            work, automate billing and WhatsApp workflows, and ship secure, role-based web systems
            that teams can actually use every day.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
            <span className="font-medium text-accent">Core stack:</span> Python/Django,
            Node.js/Express, PostgreSQL/MySQL, YOLOv8, and WhatsApp Cloud API.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[240px] md:mx-0">
          <div className="pointer-events-none absolute -bottom-4 -left-4 -z-10 aspect-square w-full rounded-2xl bg-accent-gradient" />
          <div className="group relative overflow-hidden rounded-2xl p-[2px]">
            <div className="absolute inset-[-30%] animate-spin-slow bg-accent-gradient opacity-70 blur-[2px] transition-opacity group-hover:opacity-100" />
            <div className="card relative overflow-hidden">
              <img
                src="/images/profile.jpg"
                alt="Purav Kamboj"
                className="aspect-square w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

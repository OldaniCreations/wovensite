import Image from "next/image"

export default function AboutIntro() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-[var(--site-header-offset)] bg-cream"
    >
      <div className="container py-14 sm:py-16 md:py-24">
        <p className="tag mb-6 sm:mb-8">About</p>

        <div className="grid gap-10 md:gap-12 lg:grid-cols-[minmax(0,16.5rem)_minmax(0,1fr)] lg:items-start lg:gap-16 xl:gap-20">
          <div className="flex min-w-0 flex-col gap-6 sm:flex-row sm:items-center sm:gap-8 lg:flex-col lg:items-stretch lg:gap-6">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-[11.5rem] shrink-0 overflow-hidden rounded-2xl border border-olive-800/15 bg-sand-100/60 shadow-[0_12px_40px_rgba(53,56,36,0.1)] sm:mx-0 sm:max-w-[10.5rem] sm:rounded-3xl lg:max-w-none">
              <Image
                src="/poolBG.jpg"
                alt="Tristin Oldani smiling outdoors by a pool"
                fill
                className="object-cover object-[center_20%]"
                sizes="(min-width: 1024px) 16.5rem, (min-width: 640px) 10.5rem, 46vw"
                priority
              />
            </div>
            <div className="min-w-0 text-center sm:text-left">
              <h2
                id="about-heading"
                className="font-syne text-[clamp(2rem,6.5vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.03em] text-ink"
              >
                Tristin Oldani
              </h2>
              <p className="mt-3 text-lg font-semibold leading-snug text-ink sm:text-xl">
                Naturally curious. Creatively driven.
              </p>
            </div>
          </div>

          <div className="min-w-0 w-full max-w-3xl lg:max-w-[40rem] xl:max-w-3xl">
            <p className="text-xl leading-relaxed text-ink sm:text-2xl">
              I’ve always been curious about how things work, why they don’t, and
              how they could be better.
            </p>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-[var(--ink-soft)] sm:mt-8 sm:space-y-6 sm:text-lg">
              <p>
                Sometimes that means untangling a complex system. Other times it’s
                building a tool, experimenting with technology, or finding a
                creative way to help someone understand something.
              </p>
              <p>
                What I enjoy most is seeing a possibility and turning it into
                something useful.
              </p>
              <p>
                Throughout my career, I’ve worked across healthcare,
                sustainability, enterprise systems, developer experiences and
                emerging technology. My interests have never fit neatly into one
                industry or discipline, and I don’t think they need to.
              </p>
              <p>
                I created Woven Logic Studio to bring these interests together.
                It’s a place where I can partner with others to solve meaningful
                problems while independently creating tools, technology and media
                that help people.
              </p>
            </div>

            <p className="mt-8 border-l-2 border-terracotta-500 pl-5 text-lg font-semibold leading-relaxed text-olive-800 sm:mt-10 sm:pl-6 sm:text-xl">
              The problems change. The curiosity doesn’t.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
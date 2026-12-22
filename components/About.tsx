import { studio } from "@/data/content";

export function About() {
  return (
    <section
      id="about"
      className="relative z-10 mx-auto w-full max-w-5xl scroll-mt-20 px-4 py-12 sm:scroll-mt-24 sm:px-10 sm:py-20"
    >
      <h2 className="font-[family-name:var(--font-display)] text-xl font-bold uppercase tracking-[0.12em] text-[var(--chrome)] sm:text-3xl">
        <span
          className="mr-2 inline-block h-2 w-2 rounded-full align-middle bg-[var(--magenta)] shadow-[0_0_12px_rgba(255,43,214,0.5)]"
          aria-hidden
        />
        {studio.aboutTitle}
      </h2>

      <p className="mt-5 max-w-2xl font-[family-name:var(--font-display)] text-base font-bold tracking-wide text-[var(--cyan)] sm:mt-6 sm:text-xl">
        {studio.aboutTagline}
      </p>

      <div className="mt-6 flex max-w-2xl flex-col gap-4 sm:mt-7 sm:gap-5">
        {studio.about.map((paragraph, index) => (
          <p
            key={index}
            className={
              index === 0
                ? "text-base leading-relaxed text-[var(--text)] sm:text-lg"
                : "text-base leading-relaxed text-[var(--text-muted)] sm:text-lg"
            }
          >
            {paragraph}
          </p>
        ))}
      </div>

      <h3 className="mt-10 font-[family-name:var(--font-display)] text-lg font-bold uppercase tracking-[0.1em] text-[var(--chrome)] sm:mt-12 sm:text-xl">
        {studio.lexiconTitle}
      </h3>
      <div className="mt-4 flex max-w-2xl flex-col gap-4 sm:mt-5 sm:gap-5">
        {studio.lexicon.map((paragraph, index) => (
          <p
            key={index}
            className="text-base leading-relaxed text-[var(--text-muted)] sm:text-lg"
          >
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-10 max-w-2xl space-y-1 sm:mt-12">
        {studio.aboutClosing.map((line, index) => (
          <p
            key={index}
            className={
              index === 0
                ? "font-[family-name:var(--font-display)] text-base font-bold tracking-wide text-[var(--chrome)] sm:text-lg"
                : index === studio.aboutClosing.length - 1
                  ? "font-[family-name:var(--font-display)] text-sm font-semibold tracking-wide text-[var(--cyan)] sm:text-base"
                  : "text-base italic text-[var(--text-muted)] sm:text-lg"
            }
          >
            {line}
          </p>
        ))}
      </div>

      <div className="mt-10 max-w-2xl rounded-2xl border border-[rgba(0,240,255,0.18)] bg-[rgba(12,6,24,0.55)] px-5 py-6 sm:mt-12 sm:px-6 sm:py-7">
        <h3 className="font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.12em] text-[var(--chrome)] sm:text-base">
          Business, Partnerships &amp; Creative Inquiries
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          For collaborations, licensing, and studio conversations.
        </p>
        <ul className="mt-4 flex flex-col gap-2 text-base text-[var(--text-muted)] sm:text-lg">
          <li className="break-words">
            <a
              href={`mailto:${studio.email}`}
              className="text-[var(--cyan)] no-underline hover:underline"
            >
              {studio.email}
            </a>
          </li>
          <li>
            <a
              href={studio.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--cyan)] no-underline hover:underline"
            >
              {studio.handle} on YouTube
            </a>
          </li>
          <li>
            <a
              href={studio.siteUrl}
              className="text-[var(--cyan)] no-underline hover:underline"
            >
              {studio.siteUrl.replace(/^https:\/\//, "")}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

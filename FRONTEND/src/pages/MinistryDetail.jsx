import { Link, useParams } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { ministries } from "../data/ministries";

const card =
  "rounded-[28px] border border-white bg-white/75 shadow-[0_16px_40px_rgba(60,40,160,0.08)] backdrop-blur";

function Bullets({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((text) => (
        <li key={text} className="flex gap-3 text-muted">
          <span className="mt-0.5 font-bold text-coral" aria-hidden="true">
            ✓
          </span>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

export default function MinistryDetail() {
  const { slug } = useParams();
  const m = ministries.find((x) => x.slug === slug);

  if (!m) {
    return (
      <>
        <PageBanner title="Page not found" subtitle="We couldn't find that page." />
        <div className="py-10 text-center">
          <Link
            to="/ministries-groups"
            className="font-semibold text-indigo-brand hover:underline"
          >
            ← All ministries &amp; groups
          </Link>
        </div>
      </>
    );
  }

  const verses = m.verses ?? [];
  const sections = m.sections ?? [];
  const officials = m.officials ?? [];
  const lists = m.lists ?? [];
  const links = m.links ?? [];

  // Only show the meeting details we actually have
  const rows = [
    ["Meeting time", m.meeting],
    ["Location", m.venue],
  ].filter(([, value]) => value);

  const hasContent =
    verses.length ||
    m.mission ||
    m.vision ||
    m.description ||
    sections.length ||
    rows.length ||
    officials.length ||
    lists.length ||
    links.length;

  return (
    <>
      <PageBanner title={m.name} subtitle={m.full || undefined} />

      <section className="py-10 md:py-14">
        <div className="mx-auto w-[92%] max-w-3xl">
          <div className={`${card} space-y-8 p-7 md:p-9`}>
            {/* Verses / mottos */}
            {verses.length > 0 && (
              <div className="space-y-3">
                {verses.map((v) => (
                  <figure
                    key={v.ref}
                    className="rounded-2xl bg-indigo-brand/10 p-5 text-center"
                  >
                    {v.label && (
                      <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                        {v.label}
                      </p>
                    )}
                    <blockquote className="font-serif text-lg italic text-navy">
                      “{v.text}”
                    </blockquote>
                    <figcaption className="mt-2 text-sm font-semibold text-coral-dark">
                      {v.ref}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}

            {/* Mission and vision */}
            {(m.mission || m.vision) && (
              <div className="grid gap-4 sm:grid-cols-2">
                {m.mission && (
                  <div className="rounded-2xl border border-[#e6e3fa] p-5">
                    <h3 className="mb-2 text-lg text-coral-dark">Our Mission</h3>
                    <p className="text-muted">{m.mission}</p>
                  </div>
                )}
                {m.vision && (
                  <div className="rounded-2xl border border-[#e6e3fa] p-5">
                    <h3 className="mb-2 text-lg text-coral-dark">Our Vision</h3>
                    <p className="text-muted">{m.vision}</p>
                  </div>
                )}
              </div>
            )}

            {/* About */}
            {m.description && (
              <div>
                <h2 className="mb-3 text-2xl text-navy">About {m.name}</h2>
                <p className="whitespace-pre-line text-muted">{m.description}</p>
              </div>
            )}

            {/* Extra sections (history, membership, objectives...) */}
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="mb-3 text-2xl text-navy">{s.title}</h2>
                {s.text && <p className="whitespace-pre-line text-muted">{s.text}</p>}
                {s.items && s.items.length > 0 && (
                  <div className={s.text ? "mt-4" : ""}>
                    <Bullets items={s.items} />
                  </div>
                )}
              </div>
            ))}

            {/* Meeting time and location */}
            {rows.length > 0 && (
              <dl className="divide-y divide-[#e6e3fa]">
                {rows.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
                  >
                    <dt className="shrink-0 font-semibold text-navy">{label}</dt>
                    <dd className="text-muted sm:text-right">{value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {/* Officials */}
            {officials.length > 0 && (
              <div>
                <h2 className="mb-3 text-2xl text-navy">Officials</h2>
                <dl className="divide-y divide-[#e6e3fa]">
                  {officials.map((o) => (
                    <div
                      key={o.role}
                      className="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
                    >
                      <dt className="shrink-0 font-semibold text-navy">{o.role}</dt>
                      <dd className="text-muted sm:text-right">{o.name}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {/* Roles, achievements, objectives... */}
            {lists.map((l) => (
              <div key={l.title}>
                <h2 className="mb-3 text-2xl text-navy">{l.title}</h2>
                <Bullets items={l.items} />
              </div>
            ))}

            {/* Links */}
            {links.length > 0 && (
              <div>
                <h2 className="mb-3 text-2xl text-navy">Important Links</h2>
                <ul className="space-y-2">
                  {links.map((l) => (
                    <li key={l.url}>
                      <a
                        href={l.url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-indigo-brand hover:underline"
                      >
                        {l.label} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {!hasContent && (
              <p className="text-center text-muted">More details will be added soon.</p>
            )}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/ministries-groups"
              className="rounded-full border border-[#d9d6f5] px-6 py-3 font-semibold text-navy transition hover:bg-navy/10"
            >
              ← All ministries &amp; groups
            </Link>
            <Link
              to="/#contact"
              className="rounded-full bg-gradient-to-r from-indigo-brand to-violet-brand px-7 py-3 font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
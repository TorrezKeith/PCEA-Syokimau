import { Link } from "react-router-dom";
import PageBanner from "./PageBanner";

const card =
  "rounded-[28px] border border-white bg-white/75 shadow-[0_16px_40px_rgba(60,40,160,0.08)] backdrop-blur";

// One page for a single ministry or district.
//   item       the entry from data/ministries.js or data/districts.js
//   title      heading shown in the banner
//   subtitle   optional line under the title
//   rows       optional list of [label, value] pairs (defaults to the ministry rows)
//   listTitle  heading for an optional list (for example "Deacons")
//   list       the names in that list
//   backTo     where the "Back" link goes
//   backLabel  text of the "Back" link
export default function DetailPage({
  item,
  title,
  subtitle,
  rows,
  listTitle,
  list,
  backTo,
  backLabel,
}) {
  if (!item) {
    return (
      <>
        <PageBanner title="Page not found" subtitle="We couldn't find that page." />
        <div className="py-10 text-center">
          <Link to={backTo} className="font-semibold text-indigo-brand hover:underline">
            ← {backLabel}
          </Link>
        </div>
      </>
    );
  }

  const shownRows = rows ?? [
    ["Meeting time", item.meeting],
    ["Location", item.location || item.venue],
    ["Leader", item.leader],
  ];

  return (
    <>
      <PageBanner title={title} subtitle={subtitle ?? (item.full || undefined)} />

      <section className="py-10 md:py-14">
        <div className="mx-auto w-[92%] max-w-3xl">
          <div className={`${card} p-7 md:p-9`}>
            <h2 className="mb-3 text-2xl text-navy">About</h2>
            <p className="whitespace-pre-line text-muted">
              {item.description || "More details will be added soon."}
            </p>

            <dl className="mt-6 divide-y divide-[#e6e3fa]">
              {shownRows.map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
                >
                  <dt className="shrink-0 font-semibold text-navy">{label}</dt>
                  <dd className="text-muted sm:max-w-[60%] sm:text-right">
                    {value || "To be announced"}
                  </dd>
                </div>
              ))}
            </dl>

            {list && list.length > 0 && (
              <div className="mt-6 border-t border-[#e6e3fa] pt-6">
                <h3 className="mb-3 text-xl text-navy">{listTitle}</h3>
                <ul className="space-y-2">
                  {list.map((name) => (
                    <li key={name} className="flex items-center gap-3 text-muted">
                      <span className="font-bold text-coral" aria-hidden="true">
                        ✓
                      </span>
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to={backTo}
              className="rounded-full border border-[#d9d6f5] px-6 py-3 font-semibold text-navy transition hover:bg-navy/10"
            >
              ← {backLabel}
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
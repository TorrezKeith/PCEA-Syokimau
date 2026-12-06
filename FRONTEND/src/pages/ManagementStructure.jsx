import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import AboutNav from "../components/AboutNav";
import { districts } from "../data/districts";
import { ministries } from "../data/ministries";

const card =
  "rounded-[28px] border border-white bg-white/75 shadow-[0_16px_40px_rgba(60,40,160,0.08)] backdrop-blur";
const bar =
  "rounded-2xl bg-gradient-to-r from-indigo-brand to-violet-brand px-5 py-3 text-center font-serif text-lg font-bold text-white shadow-lg shadow-indigo-500/20 md:text-xl";
const chip =
  "block rounded-xl border border-[#e6e3fa] px-4 py-2 text-muted transition hover:border-indigo-brand hover:text-navy";

// The order of each list follows the church's organogram.
const districtOrder = [
  "jerusalem",
  "emanuel",
  "central",
  "kanisani",
  "genesis",
  "siloam",
  "bethsaida",
  "airport",
  "highway",
];
const groupOrder = ["pcmf", "womens-guild", "youth", "church-school", "brigade"];
const committeeOrder = [
  "evangelism",
  "christian-education",
  "jprc",
  "choir",
  "development",
  "health-board",
];

const pick = (list, order) =>
  order.map((slug) => list.find((x) => x.slug === slug)).filter(Boolean);

function Arrow() {
  return (
    <div className="flex justify-center py-2 text-indigo-brand" aria-hidden="true">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 19 4 9h16z" />
      </svg>
    </div>
  );
}

function Column({ title, items, basePath, footer }) {
  return (
    <div className={`${card} flex flex-col p-5`}>
      <h3 className="mb-3 text-lg text-navy">{title}</h3>
      <ul className="flex-1 space-y-2">
        {items.map((item) => (
          <li key={item.slug}>
            <Link to={`${basePath}/${item.slug}`} className={chip}>
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 rounded-xl bg-indigo-brand/10 py-2 text-center font-semibold text-navy">
        {footer}
      </p>
    </div>
  );
}

export default function ManagementStructure() {
  return (
    <>
      <PageBanner
        title="Management Structure"
        subtitle="Organisation Structure"
      />
      <AboutNav />

      <section className="py-10 md:py-14">
        <div className="mx-auto w-[92%] max-w-5xl">
          <p className="mx-auto mb-10 max-w-2xl text-center text-muted">
            The following organogram presents the management dataflow and the
            operations structure of our church.
          </p>

          {/* Parish Minister */}
          <div className="mx-auto max-w-2xl">
            <div className={bar}>Parish Minister</div>
          </div>
          <Arrow />

          {/* Parish */}
          <div className={`mx-auto max-w-2xl ${card} p-4`}>
            <div className={bar}>PCEA Embakasi Parish</div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-sm font-semibold sm:text-base">
              <p className="rounded-xl bg-indigo-brand/10 px-2 py-2 text-navy">
                Embakasi Church
              </p>
              <p className="rounded-xl bg-gradient-to-r from-coral to-coral-dark px-2 py-2 uppercase text-white shadow-md">
                Syokimau Church
              </p>
              <p className="rounded-xl bg-indigo-brand/10 px-2 py-2 text-navy">
                Utawla Church
              </p>
            </div>
          </div>
          <Arrow />

          {/* Local Church Committee */}
          <div className={`mx-auto max-w-2xl ${card} p-4`}>
            <div className={bar}>Local Church Committee (LCC)</div>
            <p className="mt-3 text-center text-muted">
              Elders, Deacons, Group Leaders and Committee Leaders
            </p>
          </div>
          <Arrow />

          {/* Patrons */}
          <div className="mx-auto max-w-2xl">
            <div className={bar}>Patrons – Elders</div>
          </div>
          <Arrow />

          {/* Districts, groups and committees */}
          <div className="grid gap-5 md:grid-cols-3">
            <Column
              title="District Fellowship"
              items={pick(districts, districtOrder)}
              basePath="/services-districts"
              footer="Deacons"
            />
            <Column
              title="Groups"
              items={pick(ministries, groupOrder)}
              basePath="/ministries-groups"
              footer="Officials"
            />
            <Column
              title="Committees"
              items={pick(ministries, committeeOrder)}
              basePath="/ministries-groups"
              footer="Officials"
            />
          </div>
          <Arrow />

          {/* Congregation */}
          <div className="mx-auto max-w-2xl rounded-2xl bg-gradient-to-r from-coral to-coral-dark px-5 py-4 text-center font-serif text-2xl font-bold text-white shadow-lg">
            Congregation
          </div>
        </div>
      </section>
    </>
  );
}
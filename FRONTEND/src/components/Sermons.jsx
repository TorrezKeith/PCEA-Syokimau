import { socials } from "../data/socials";

const youtube = socials.find((s) => s.key === "youtube");

// The channel's "uploads" list is "UU" + the channel id without its "UC",
// so this always shows the newest videos with nothing to update by hand.
const channelId = youtube?.url.split("/channel/")[1];
const uploadsPlaylist = channelId ? `UU${channelId.slice(2)}` : null;

export default function Sermons() {
  return (
    <section id="sermons" className="py-16 md:py-24">
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-coral-dark">
            Sermons
          </p>
          <h2 className="text-3xl text-navy md:text-4xl">
            Watch our services and sermons
          </h2>
          <p className="mt-3 text-muted">
            Missed a Sunday? Catch up with our latest messages on YouTube.
          </p>
        </div>

        {uploadsPlaylist && (
          <div className="overflow-hidden rounded-[28px] border border-white bg-black shadow-[0_16px_40px_rgba(60,40,160,0.12)]">
            <div className="aspect-video">
              <iframe
                title="Latest sermons from P.C.E.A Syokimau Church"
                src={`https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}`}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        )}

        {youtube?.url && (
          <div className="mt-8 text-center">
            <a
              href={youtube.url}
              target="_blank"
              rel="noreferrer"
              className="btn-shine inline-block rounded-full bg-gradient-to-r from-indigo-brand to-violet-brand px-7 py-3.5 font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5"
            >
              Watch more on YouTube
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
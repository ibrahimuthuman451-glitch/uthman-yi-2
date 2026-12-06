import type { Metadata } from "next";
import PublicReplay from "@/features/matchvision/src/components/PublicReplay";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "MatchVision AI Sample Replay",
  description: "Try an interactive tactical replay using a synthetic football match.",
  alternates: { canonical: "/software/matchvision-demo" },
};

export default function MatchVisionDemoPage() {
  return (
    <>
      <PublicReplay backHref="/software" backLabel="Our Software" />
      <section aria-labelledby="matchvision-football-highlights" className="border-t border-navy-100 bg-white py-10">
        <div className="container-page">
          <p className="eyebrow text-brand-700">External video</p>
          <h2 id="matchvision-football-highlights" className="mt-2 text-2xl font-bold text-navy-900">
            APR FC vs Amagaju FC highlights
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
            This YouTube video is separate from the synthetic replay above. The replay and its statistics are not based on this match.
          </p>
          <a
            href="https://www.youtube.com/watch?v=QhUlQU4rgMc"
            className="mt-4 inline-block font-semibold text-brand-700 underline hover:text-brand-800"
          >
            Watch the highlights on YouTube
          </a>
        </div>
      </section>
    </>
  );
}

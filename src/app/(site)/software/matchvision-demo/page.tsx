import type { Metadata } from "next";
import PublicReplay from "@/features/matchvision/src/components/PublicReplay";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "MatchVision AI Sample Replay",
  description: "Try an interactive tactical replay using a synthetic football match.",
  alternates: { canonical: "/software/matchvision-demo" },
};

export default function MatchVisionDemoPage() {
  return <PublicReplay backHref="/software" backLabel="Our Software" />;
}

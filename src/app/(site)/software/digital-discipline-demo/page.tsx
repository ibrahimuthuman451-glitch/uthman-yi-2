import type { Metadata } from "next";
import DisciplineDemo from "@/features/digital-discipline/DisciplineDemo";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Digital Discipline Interactive Demo",
  description: "Try setting a goal, a shared screen-time budget and a commitment in the Digital Discipline browser simulator.",
  alternates: { canonical: "/software/digital-discipline-demo" },
};

export default function DigitalDisciplineDemoPage() {
  return <DisciplineDemo />;
}

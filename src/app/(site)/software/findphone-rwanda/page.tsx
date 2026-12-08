import type { Metadata } from "next";
import FindPhoneDemo from "@/features/findphone/FindPhoneDemo";

export const metadata: Metadata = {
  title: "FindPhone Rwanda | Phone Recovery Prototype",
  description: "Explore a fictional phone recovery and IMEI verification workflow for Android and iPhone. No live tracking or official registry.",
  alternates: { canonical: "/software/findphone-rwanda" },
};

export default function FindPhonePage() {
  return <FindPhoneDemo />;
}

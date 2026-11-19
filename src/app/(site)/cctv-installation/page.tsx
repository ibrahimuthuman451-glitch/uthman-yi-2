import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "CCTV Camera Installation in Kigali",
  description:
    "Request a CCTV installation quote from Uthman IY in Kigali. Tell us your location, property type and which areas you want your cameras to cover.",
  alternates: { canonical: "/cctv-installation" },
};

export default function CctvInstallationPage() {
  return (
    <section className="container-page py-12 sm:py-16">
      <h1 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">
        CCTV Camera Installation in Kigali
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
        Uthman IY supplies CCTV cameras and kits and provides installation in Kigali.
        For a quote, tell us your location, whether the property is a home or business,
        and which areas you want monitored. Include the number of cameras if you know it.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <ButtonLink href="/contact" size="md">Request a CCTV Installation Quote</ButtonLink>
        <ButtonLink href="/shop/category/cctv-cameras" variant="outline" size="md">
          Browse CCTV Cameras
        </ButtonLink>
      </div>
    </section>
  );
}

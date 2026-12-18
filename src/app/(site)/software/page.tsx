import type { Metadata } from "next";
import Link from "next/link";
import { listSoftwareProducts, readFeatures } from "@/server/services/content";
import { SoftwareCard } from "@/components/site/cards";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";
import { featureStatusLabels, softwareStatusLabels } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Business Software & Product Catalog",
  description:
    "Explore ShopDesk, FleetDesk, TradeBridge AI, MatchVision AI, Digital Discipline, TaxOps Rwanda, and more from Uthman YI Ltd.",
  alternates: { canonical: "/software" },
};

function softwareWhatsApp(message: string) {
  return `https://wa.me/250785779207?text=${encodeURIComponent(message)}`;
}

const demoWhatsApp = softwareWhatsApp(
  "Hello Uthman YI Ltd, I found your software catalog and would like to ask about a demo.",
);

const businessAppWhatsApp = softwareWhatsApp(
  "Hello Uthman YI Ltd, I would like to share what my business needs from your planned business management app.",
);

type DirectoryEntry = {
  name: string;
  label: "Public demo" | "Pilot" | "Prototype" | "Private preview";
  description: string;
  links: { label: string; href: string }[];
};
const previewRequest = (product: string) =>
  `mailto:tech@uthmaniy.co.rw?subject=${encodeURIComponent(product + " demo request")}`;

const productDirectory: DirectoryEntry[] = [
  {
    name: "EventDesk",
    label: "Private preview",
    description: "Try split group arrivals, release of unused tickets, and a first-in-line waitlist in one sample event. No live ticket sales.",
    links: [{ label: "Request a walkthrough", href: previewRequest("EventDesk") }],
  },
  {
    name: "ShopDesk Retail",
    label: "Public demo",
    description: "Try tracking stock, sales, credit and expenses with sample products. Not an EBM or tax-filing system.",
    links: [
      { label: "Try the interactive demo", href: "https://stock.uthmaniy.co.rw/?demo=1#sales" },
      { label: "Watch in English", href: "https://youtu.be/y6YoBmyvdaY" },
      { label: "Reba mu Kinyarwanda", href: "https://youtu.be/3G_aGZYWhhY" },
    ],
  },
  {
    name: "FleetDesk",
    label: "Pilot",
    description: "A fleet operations workspace for trips, maintenance and payroll records. It does not send money or file returns.",
    links: [{ label: "Open FleetDesk", href: "https://fleet.uthmaniy.co.rw/" }],
  },
  {
    name: "TradeBridge AI",
    label: "Prototype",
    description: "A hackathon prototype that demonstrates supplier discovery and offer comparison with fictional trade data.",
    links: [{ label: "Open the prototype", href: "https://tradebridge.uthmaniy.co.rw/" }],
  },
  {
    name: "ShopDesk Hospitality",
    label: "Private preview",
    description: "A hotel-first demo for room bookings, restaurant orders, hall rentals and guest feedback.",
    links: [{ label: "Request a walkthrough", href: previewRequest("ShopDesk Hospitality") }],
  },
  {
    name: "MallDesk",
    label: "Private preview",
    description: "A demo for commercial building managers: shops and leases, rent balances, and maintenance tickets.",
    links: [{ label: "Request a walkthrough", href: previewRequest("MallDesk") }],
  },
  {
    name: "ConstructionDesk",
    label: "Private preview",
    description: "A sample workspace for construction site progress, materials, equipment, project costs and variations.",
    links: [{ label: "Request a walkthrough", href: previewRequest("ConstructionDesk") }],
  },
  {
    name: "BusDesk",
    label: "Private preview",
    description: "Try configurable bus routes, seat bookings, passenger manifests, sample invoices and branch staff records. No live ticket sales.",
    links: [{ label: "Request a walkthrough", href: previewRequest("BusDesk") }],
  },
  {
    name: "PrintDesk",
    label: "Private preview",
    description: "A workflow for print shops to quote copy and finishing jobs, record deposits, and track orders through pickup.",
    links: [{ label: "Request a walkthrough", href: previewRequest("PrintDesk") }],
  },
  {
    name: "RepairDesk",
    label: "Private preview",
    description: "A workshop demo for device intake, repair estimates, approvals, technician assignments, and pickup.",
    links: [{ label: "Request a walkthrough", href: previewRequest("RepairDesk") }],
  },
  {
    name: "LaundryDesk",
    label: "Private preview",
    description: "A laundry workflow for priced intake, deposits, wash status and pickup.",
    links: [{ label: "Request a walkthrough", href: previewRequest("LaundryDesk") }],
  },
  {
    name: "RentalDesk",
    label: "Private preview",
    description: "Check date-based equipment availability, quotes, reservations and returns.",
    links: [{ label: "Request a walkthrough", href: previewRequest("RentalDesk") }],
  },
  {
    name: "TourDesk",
    label: "Private preview",
    description: "Manage sample itineraries, group quotes, booking deposits and guide assignments.",
    links: [{ label: "Request a walkthrough", href: previewRequest("TourDesk") }],
  },
  {
    name: "RestaurantDesk",
    label: "Private preview",
    description: "Try table and takeaway orders, kitchen tickets and a daily sales summary.",
    links: [{ label: "Request a walkthrough", href: previewRequest("RestaurantDesk") }],
  },
  {
    name: "ForexDesk",
    label: "Private preview",
    description: "A bureau-counter demo using fictional exchange rates and sample cash drawers. No real exchange or trading.",
    links: [{ label: "Request a walkthrough", href: previewRequest("ForexDesk") }],
  },
  {
    name: "MosqueDesk",
    label: "Private preview",
    description: "Manage a sample prayer timetable, announcements, volunteer duties and a donation and expense ledger.",
    links: [{ label: "Request a walkthrough", href: previewRequest("MosqueDesk") }],
  },
];

export default async function SoftwareOverviewPage() {
  const products = await listSoftwareProducts();
  const tenderAI = products.find((product) => product.slug === "tender-ai");
  const otherProducts = products.filter((product) => !["tender-ai", "matchvision-ai"].includes(product.slug));
  const hasTaxOps = products.some((product) => product.slug === "taxops-rwanda" || product.name.trim().toLowerCase() === "taxops rwanda");

  return (
    <>
      <section className="hero-grid bg-navy-950 py-10 text-white sm:py-12">
        <div className="container-page">
          <p className="eyebrow text-brand-300">UTHMAN YI LTD · SOFTWARE CATALOG</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Software for the work you do every day.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-navy-200">
            Explore our products and prototypes, or ask us to build a website or an app to manage
            sales, stock and reporting for your business.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={demoWhatsApp} className={buttonClasses("primary", "lg")}>
              Ask for a demo on WhatsApp
            </a>
            <Link
              href="/software-development"
              className={buttonClasses(
                "outline",
                "lg",
                "border-white/25 bg-transparent text-white hover:bg-white/10",
              )}
            >
              Explore custom development
            </Link>
          </div>
        </div>
      </section>

      <Section>
        <div className="container-page">
          <SectionHeading
            eyebrow="The product line"
            title="Explore the catalog."
            description="Check what is available today and which ideas are still being tested."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {productDirectory.map((entry) => (
              <article key={entry.name} className="flex h-full flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card">
                <div className="h-1.5 bg-brand-500" aria-hidden="true" />
                <div className="flex flex-1 flex-col p-6">
                  <div><Badge tone={entry.label === "Private preview" ? "neutral" : "warning"}>{entry.label}</Badge></div>
                  <h3 className="mt-3 text-lg font-semibold text-navy-900">{entry.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-muted">{entry.description}</p>
                  <ul className="mt-5 space-y-2">
                    {entry.links.map((link) => (
                      <li key={link.href}>
                        <a href={link.href} className="text-sm font-semibold text-brand-700 hover:text-brand-800">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card">
              <div className="h-1.5 bg-brand-500" aria-hidden="true" />
              <div className="flex flex-1 flex-col p-6">
                <div><Badge tone="warning">Sample-data demo</Badge></div>
                <h3 className="mt-3 text-lg font-semibold text-navy-900">Business Management App</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted">
                  A proposed tool for small businesses to log sales and expenses, track stock
                  and see simple reports. Not available for purchase yet.
                </p>
                <Link
                  href="/software/business-management-demo"
                  className="mt-5 inline-flex text-sm font-semibold text-brand-700 hover:text-brand-800"
                >
                  Try the sample-data demo
                </Link>
                <a
                  href={businessAppWhatsApp}
                  className="mt-5 inline-flex text-sm font-semibold text-brand-700 hover:text-brand-800"
                >
                  Tell us what your business needs
                </a>
              </div>
            </article>
            {tenderAI && <SoftwareCard product={tenderAI} />}
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card">
              <div className="h-1.5 bg-brand-500" aria-hidden="true" />
              <div className="flex flex-1 flex-col p-6">
                <div><Badge tone="warning">Sample-match demo</Badge></div>
                <h3 className="mt-3 text-lg font-semibold text-navy-900">MatchVision AI</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted">
                  See player movement, key moments, possession and team shape in a tactical football replay.
                </p>
                <Link href="/software/matchvision-demo" className="mt-5 text-sm font-semibold text-brand-700 hover:text-brand-800">
                  Try the sample replay
                </Link>
                <Link href="/software/matchvision-ai" className="mt-3 text-sm font-semibold text-brand-700 hover:text-brand-800">
                  Explore MatchVision AI
                </Link>
              </div>
            </article>
            {!hasTaxOps && (
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card">
                <div className="h-1.5 bg-brand-600" aria-hidden="true" />
                <div className="flex flex-1 flex-col p-6">
                  <div><Badge tone="warning">Prototype</Badge></div>
                  <h3 className="mt-3 text-lg font-semibold text-navy-900">TaxOps Rwanda</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    Review exported EBM and accounting files, flag mismatches and prepare records
                    for an accountant. No live QuickBooks sync or RRA filing.
                  </p>
                  <a
                    href="https://github.com/ibrahimuthuman451-glitch/taxadvisor"
                    className="mt-5 inline-flex text-sm font-semibold text-brand-700 hover:text-brand-800"
                  >
                    View TaxOps source and demo notes
                  </a>
                </div>
              </article>
            )}
            {otherProducts.map((product) => (
              <SoftwareCard key={product.id} product={product} demoHref={product.slug === "digital-discipline" ? "/software/digital-discipline-demo" : undefined} />
            ))}
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <div className="container-page">
          <SectionHeading
            eyebrow="How we label progress"
            title="Every feature carries its real status."
            description="You should never have to guess whether a feature exists. These labels describe the features shown below."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {(["LIVE", "EXPERIMENTAL", "PLANNED"] as const).map((status) => (
              <div key={status} className="rounded-2xl border border-navy-100 bg-white p-5">
                <Badge tone={status === "LIVE" ? "success" : status === "EXPERIMENTAL" ? "warning" : "neutral"}>
                  {featureStatusLabels[status]}
                </Badge>
                <p className="mt-3 text-sm leading-6 text-muted">
                  {status === "LIVE"
                    ? "Released and usable by customers today."
                    : status === "EXPERIMENTAL"
                      ? "Work in progress that may change or be withdrawn. Not sold as a finished feature."
                      : "Proposed or in the design stage, but not available yet."}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 space-y-4">
            {products.map((product) => {
              const features = readFeatures(product.features);
              return (
                <details
                  key={product.id}
                  className="group rounded-2xl border border-navy-100 bg-white p-5"
                >
                  <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-2 text-sm font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
                    <span>
                      {product.name} status summary{" "}
                      <Badge tone="brand">{softwareStatusLabels[product.status]}</Badge>
                    </span>
                    <span className="text-xs font-medium text-brand-700 group-open:hidden">Show</span>
                    <span className="hidden text-xs font-medium text-brand-700 group-open:inline">Hide</span>
                  </summary>
                  <ul className="mt-4 space-y-2 text-sm">
                    {features.map((feature) => (
                      <li key={feature.title} className="flex flex-wrap items-center gap-2 text-muted">
                        <Badge
                          tone={
                            feature.status === "LIVE"
                              ? "success"
                              : feature.status === "EXPERIMENTAL"
                                ? "warning"
                                : "neutral"
                          }
                        >
                          {featureStatusLabels[feature.status] ?? feature.status}
                        </Badge>
                        <span className="font-medium text-navy-800">{feature.title}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/software/${product.slug}`}
                    className="mt-4 inline-block text-sm font-semibold text-brand-700 hover:text-brand-800"
                  >
                    Open {product.name} page →
                  </Link>
                </details>
              );
            })}
          </div>
        </div>
      </Section>

      <Section>
        <div className="container-page">
          <div className="grid gap-6 rounded-2xl border border-navy-100 bg-white p-6 shadow-card sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
            <div>
              <p className="eyebrow text-brand-700">Custom services</p>
              <h2 className="mt-2 text-2xl font-bold text-navy-900">Need a tool built for your business?</h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
                Ask about e-commerce websites, sales and inventory dashboards, workflow automation
                or ongoing website care. Meet us online or at our software desk inside CHIC Building,
                Kigali, on the ground floor by the entrance near MTN.
              </p>
            </div>
            <Link href="/software-development#request-quote" className={buttonClasses("primary", "md")}>
              Request a custom quote
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}

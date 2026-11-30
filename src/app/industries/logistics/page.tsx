import { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import {
  generateServiceSchema,
  generateBreadcrumbSchema,
  generateFAQPageSchema,
} from "@/lib/jsonLd";
import { siteMetadata, ogDefaults, ogImageUrl } from "@/data/siteMetadata";
import { FAQ } from "@/types";

export const metadata: Metadata = {
  title: "Engineering Teams for Logistics and Supply Chain Companies",
  description:
    "Dedicated engineers and QA testers for logistics and supply chain companies. TMS and WMS integration, mobile apps, AI automation, and IoT device communication. Ship features faster.",
  keywords: [
    "engineering teams for logistics companies",
    "logistics software development companies",
    "dedicated engineers logistics",
    "supply chain software development company",
    "logistics software development services",
    "ai in logistics",
    "warehouse management software development",
    "fleet management software development",
  ],
  openGraph: {
    ...ogDefaults("/industries/logistics/"),
    images: [ogImageUrl("Engineering Teams for Logistics Companies")],
    title: "Engineering Teams for Logistics and Supply Chain Companies",
    description:
      "Dedicated engineers and QA testers for logistics companies. TMS, WMS, mobile apps, AI automation, and IoT device integration. Engineers who know supply chain.",
  },
  alternates: { canonical: "https://wfnext.com/industries/logistics/" },
};

const useCases = [
  {
    title: "Route Optimization AI",
    description:
      "ML models and agent loops that factor in live traffic, delivery windows, vehicle constraints, and driver availability.",
  },
  {
    title: "Demand Forecasting",
    description:
      "Forecasting pipelines that ingest historical data, supplier lead times, and market signals to reduce stockouts and overstock.",
  },
  {
    title: "Carrier Communication Automation",
    description:
      "Agents that handle quote requests, booking confirmations, and status updates with carriers without manual back-and-forth.",
  },
  {
    title: "Shipment Tracking and Visibility",
    description:
      "Real-time tracking dashboards and automated exception alerts when shipments deviate from plan.",
  },
  {
    title: "Warehouse Automation",
    description:
      "Pick-path optimization, inventory reconciliation, and inbound/outbound workflow automation integrated with your WMS.",
  },
  {
    title: "Supplier Onboarding and Compliance",
    description:
      "Automated document collection, compliance checks, and onboarding workflows that reduce supplier setup from weeks to days.",
  },
];

const howWeWork = [
  "Logistics AI does not work in isolation from operations. We build systems that integrate with your TMS, WMS, and ERP, not standalone prototypes that live outside your actual workflow.",
  "We place engineers who have shipped supply chain integrations before. The first sprint is a working proof-of-concept on one real workflow, not a roadmap presentation.",
];

const engineerTypes = [
  "Web and infrastructure engineers for cloud-hosted logistics platforms",
  "Full-stack product engineers for operator dashboards and customer-facing apps",
  "Mobile engineers (React Native, Flutter) for driver and warehouse apps",
  "AI and ML engineers for route optimization, demand forecasting, and anomaly detection",
  "Backend engineers with TMS, WMS, and ERP integration experience",
  "IoT and device engineers for hardware-to-software communication and telemetry pipelines",
  "QA engineers experienced with high-availability logistics systems",
];

const faqItems: FAQ[] = [
  {
    question: "Can you integrate with our TMS or WMS?",
    answer:
      "Yes. We have engineers with experience across Manhattan Associates, SAP EWM, Blue Yonder, and custom-built systems. If your platform is not on that list, we scope the integration first to confirm feasibility before committing to a timeline.",
    category: "ai",
    categoryLabel: "AI",
  },
  {
    question: "We use multiple carriers. Can AI handle the variation?",
    answer:
      "Yes. Carrier API normalization is a standard part of our integration work. We build a unified abstraction layer that handles the differences between carrier APIs so your internal systems see a consistent interface.",
    category: "ai",
    categoryLabel: "AI",
  },
  {
    question: "How long does a first project take?",
    answer:
      "A focused proof-of-concept on one workflow typically takes 3 to 6 weeks. The range depends on the complexity of your existing integrations and how much of your internal data is accessible via API or database query.",
    category: "ai",
    categoryLabel: "AI",
  },
  {
    question: "Do you work with 3PLs or only shippers?",
    answer:
      "Both. Most of our logistics work is with mid-market 3PLs and regional carriers. The automation patterns are similar across both: carrier communication, tracking visibility, and document workflows come up in almost every engagement.",
    category: "ai",
    categoryLabel: "AI",
  },
  {
    question: "We already have a tech team. Can you augment rather than replace?",
    answer:
      "Yes. The dedicated developer model is exactly this. Your engineer joins your existing team, works in your tools, and reports to your lead. See the hire developers page for how that works in practice.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
];

export default function LogisticsPage() {
  const serviceSchema = generateServiceSchema(
    "Logistics AI Automation",
    "AI agents and workflow automation for logistics and supply chain: route optimization, demand forecasting, carrier communication, and shipment tracking.",
    `${siteMetadata.url}/industries/logistics/`
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: siteMetadata.url },
    { name: "Industries", url: `${siteMetadata.url}/industries/` },
    {
      name: "Logistics AI",
      url: `${siteMetadata.url}/industries/logistics/`,
    },
  ]);

  const faqSchema = generateFAQPageSchema(faqItems);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-primary-50/50 dark:from-dark-900 dark:via-dark-900 dark:to-dark-800 pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="container-custom max-w-4xl">
          <Badge variant="primary" className="mb-4">
            LOGISTICS AND SUPPLY CHAIN
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark-900 dark:text-dark-50 leading-tight">
            Engineering Teams for Logistics and Supply Chain Companies
          </h1>
          <p className="mt-4 text-lg text-dark-700 dark:text-dark-200 max-w-2xl leading-relaxed">
            Dedicated engineers and QA testers who embed in your team and ship.
            Web infrastructure, operator and mobile apps, AI automation, TMS and
            WMS integration, and IoT device communication. Engineers who
            understand the operational edge, not just the API.
          </p>
          <div className="mt-8">
            <Button href="/contact/" size="lg">
              Talk to us
            </Button>
          </div>
        </div>
      </section>

      {/* Use cases grid */}
      <section className="section-padding bg-white dark:bg-dark-900">
        <div className="container-custom">
          <h2 className="text-2xl md:text-3xl font-extrabold text-dark-900 dark:text-dark-50 text-center mb-12">
            What we automate
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {useCases.map((uc) => (
              <div
                key={uc.title}
                className="p-6 rounded-xl bg-primary-50 dark:bg-dark-800 border border-primary-100 dark:border-dark-700 hover:shadow-card transition-all"
              >
                <h3 className="font-bold text-dark-900 dark:text-dark-50 mb-2">
                  {uc.title}
                </h3>
                <p className="text-sm text-dark-600 dark:text-dark-200 leading-relaxed">
                  {uc.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we work in logistics */}
      <section className="section-padding bg-primary-50 dark:bg-dark-800">
        <div className="container-custom max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-dark-900 dark:text-dark-50 mb-8">
            How we work in logistics
          </h2>
          <div className="space-y-4">
            {howWeWork.map((point, i) => (
              <div
                key={i}
                className="flex gap-4 p-6 rounded-xl bg-white dark:bg-dark-900 border border-dark-50 dark:border-dark-700"
              >
                <span className="flex-shrink-0 mt-0.5 w-6 h-6 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold">
                  {i + 1}
                </span>
                <p className="text-dark-600 dark:text-dark-200 leading-relaxed text-sm">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineers we place */}
      <section className="section-padding bg-white dark:bg-dark-900">
        <div className="container-custom max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-dark-900 dark:text-dark-50 mb-6">
            Engineers we place for logistics
          </h2>
          <ul className="space-y-3 mb-8">
            {engineerTypes.map((eng) => (
              <li
                key={eng}
                className="flex gap-3 text-dark-600 dark:text-dark-200 leading-relaxed"
              >
                <span
                  aria-hidden
                  className="mt-2 h-1.5 w-1.5 rounded-full bg-primary-500 flex-shrink-0"
                />
                <span>{eng}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-dark-500 dark:text-dark-300">
            For the full roster of roles and stacks, see{" "}
            <Link
              href="/hire/developers/"
              className="text-primary-600 dark:text-primary-400 underline underline-offset-2"
            >
              hire developers
            </Link>
            .
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-primary-50 dark:bg-dark-800">
        <div className="container-custom max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-dark-900 dark:text-dark-50 mb-8">
            Common questions
          </h2>
          <div className="space-y-4">
            {faqItems.map((faq) => (
              <div
                key={faq.question}
                className="p-6 rounded-xl bg-white dark:bg-dark-900 border border-dark-50 dark:border-dark-700"
              >
                <h3 className="font-bold text-dark-900 dark:text-dark-50">
                  {faq.question}
                </h3>
                <p className="mt-3 text-dark-600 dark:text-dark-200 leading-relaxed text-sm">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary-500 to-primary-600">
        <div className="container-custom text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4">
            Start with one workflow
          </h2>
          <p className="text-primary-100 max-w-xl mx-auto mb-8">
            Pick the workflow that burns the most manual hours right now. We
            will scope a proof-of-concept and show you what automation looks
            like in your environment.
          </p>
          <Button href="/contact/" variant="white" size="lg">
            Talk to us
          </Button>
        </div>
      </section>
    </>
  );
}

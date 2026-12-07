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
  title: "Healthcare Software Development Company",
  description:
    "Healthcare software development company with dedicated engineers for EHR and FHIR integration, HIPAA-aware apps, telemedicine, and healthcare IoT.",
  keywords: [
    "healthcare software development company",
    "custom software development for healthcare",
    "healthcare app development company",
    "telemedicine software development company",
    "hipaa compliant software development",
    "ehr integration services",
    "fhir integration services",
    "hl7 integration services",
    "healthcare iot solutions",
    "iot in healthcare",
    "internet of medical things iomt",
    "remote patient monitoring software development",
    "engineering teams for healthcare software companies",
    "dedicated engineers healthcare",
    "ai automation for healthcare",
    "healthcare workflow automation",
  ],
  openGraph: {
    ...ogDefaults("/industries/healthcare/"),
    images: [ogImageUrl("Healthcare Software Development Company")],
    title: "Healthcare Software Development Company",
    description:
      "Dedicated engineers for healthcare software: EHR and FHIR integration, HIPAA-aware apps, telemedicine, AI automation, and healthcare IoT software.",
  },
  alternates: { canonical: "https://wfnext.com/industries/healthcare/" },
};

const useCases = [
  {
    title: "Prior Auth Automation",
    description:
      "AI agents that pull coverage rules, fill forms, and track submission status without manual intervention.",
  },
  {
    title: "Clinical Documentation",
    description:
      "Transcription-to-note pipelines that reduce charting time and integrate with your EHR.",
  },
  {
    title: "Patient Communication",
    description:
      "Automated appointment reminders, intake forms, and follow-up sequences that reduce no-shows.",
  },
  {
    title: "Billing and Coding Assistance",
    description:
      "AI that flags coding errors and missing documentation before claims go out the door.",
  },
  {
    title: "EHR Integration",
    description:
      "Connect your tools to Epic, Cerner, or athenahealth using FHIR APIs and custom middleware.",
  },
  {
    title: "Compliance Workflow Automation",
    description:
      "Audit trails, access logs, and policy enforcement workflows that keep teams compliant without manual review.",
  },
];

const softwareWeBuild = [
  {
    title: "Custom healthcare software",
    description:
      "Custom software development for healthcare providers, digital health startups, and health-tech platforms: web platforms, patient portals, and internal tools.",
  },
  {
    title: "Healthcare app development",
    description:
      "Patient and clinician mobile apps in React Native and Flutter, with offline support and HIPAA-aware data handling.",
    href: "/blog/healthcare-mobile-app-development-clinicians-patients/",
    linkLabel: "Healthcare mobile app guide",
  },
  {
    title: "EHR, FHIR and HL7 integration",
    description:
      "Connect your product to Epic, Cerner, or athenahealth with FHIR R4 APIs, HL7 interfaces, and custom middleware.",
    href: "/blog/ehr-software-development-build-vs-buy-vs-team/",
    linkLabel: "EHR build vs buy vs team",
  },
  {
    title: "Telemedicine platforms",
    description:
      "Engineering for telehealth products: video visits, scheduling, intake, messaging, and clinician workflows.",
  },
  {
    title: "HIPAA-compliant software development",
    description:
      "BAA-ready environments, access control by default, encryption, and audit logs built in from day one.",
    href: "/blog/hipaa-compliant-app-development-requirements/",
    linkLabel: "HIPAA requirements guide",
  },
  {
    title: "AI automation for healthcare",
    description:
      "Prior authorization, clinical documentation, patient communication, and coding assistance agents.",
    href: "/ai-automation-agency/",
    linkLabel: "AI automation services",
  },
];

const iotCapabilities = [
  "IoMT device-to-cloud data ingestion: secure device communication, queues, and retry handling",
  "Remote patient monitoring (RPM) software: patient apps, clinician dashboards, and alert rules",
  "Time-series data pipelines (InfluxDB, TimescaleDB) for vitals and sensor data",
  "IoT device management platforms: provisioning, device status, and update workflows",
  "Interoperability: push device data into the EHR through FHIR and HL7",
  "Security and HIPAA controls: encryption in transit and at rest, access control, and audit logs",
];

const howWeWork = [
  "We do not hand over a prototype and disappear. The engineers we place stay on and iterate as your workflows evolve.",
  "We work in HIPAA-aware environments. BAA-ready, access control by default, audit logs built in from day one.",
];

const engineerTypes = [
  "Web and infrastructure engineers for cloud-hosted healthcare platforms",
  "Full-stack product engineers for web and mobile healthcare applications",
  "Mobile engineers (React Native, Flutter) for patient and clinician apps",
  "IoT and data engineers for device integration, time-series pipelines, and remote patient monitoring",
  "AI and ML engineers for clinical NLP, document processing, and automation",
  "Full-stack engineers with FHIR, HL7, and EHR integration experience",
  "QA engineers experienced with regulated software and HIPAA compliance testing",
];

const faqItems: FAQ[] = [
  {
    question: "What does a healthcare software development company do?",
    answer:
      "A healthcare software development company designs and builds software for providers, payers, and health-tech startups: EHR integrations, patient and clinician apps, telehealth platforms, data pipelines, and automation, all under HIPAA. We do this with dedicated engineers who embed in your team instead of a fixed-scope handover.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "Can you build healthcare IoT and remote patient monitoring software?",
    answer:
      "Yes, on the software side: device-to-cloud data ingestion, time-series pipelines, clinician dashboards, alerting, and EHR integration through FHIR and HL7. We do not manufacture devices or provide regulatory clearance, so your device and regulatory teams keep ownership of that.",
    category: "ai",
    categoryLabel: "AI",
  },
  {
    question: "Which healthcare integrations and standards do you work with?",
    answer:
      "FHIR R4 and HL7 interfaces, and EHRs including Epic, Cerner, and athenahealth. For other systems we scope the integration before committing to a timeline.",
    category: "ai",
    categoryLabel: "AI",
  },
  {
    question: "Do your engineers understand HIPAA?",
    answer:
      "Yes. We screen for experience in regulated environments and require BAA compliance from day one. Engineers we place in healthcare engagements have worked with PHI before and understand minimum-necessary access, audit logging, and the operational requirements that go with it.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "Can you integrate with our EHR?",
    answer:
      "Yes. We have engineers with Epic, Cerner, and athenahealth integration experience using FHIR R4. If your EHR is not on that list, we scope the integration before committing to a timeline.",
    category: "ai",
    categoryLabel: "AI",
  },
  {
    question: "We are a small healthcare startup, not a hospital. Does this apply to us?",
    answer:
      "Yes. Most of our work is with Series A and B healthcare startups, not enterprise health systems. The workflows we automate tend to be the same regardless of company size: prior auth, documentation, intake, and billing.",
    category: "ai",
    categoryLabel: "AI",
  },
  {
    question: "How do you handle PHI in AI pipelines?",
    answer:
      "We build data isolation, access logging, and minimum-necessary access into the pipeline architecture by default. PHI is not passed to third-party LLM APIs without explicit scoping and appropriate data processing agreements in place.",
    category: "ai",
    categoryLabel: "AI",
  },
  {
    question: "What does an engagement look like?",
    answer:
      "A scoping call, a 2-week proof-of-concept on one workflow, then a phased rollout. We do not ask for long contracts upfront. The proof-of-concept gives both sides a real signal before scaling.",
    category: "ai",
    categoryLabel: "AI",
  },
];

export default function HealthcarePage() {
  const serviceSchema = generateServiceSchema(
    "Healthcare Software Development",
    "Dedicated engineers for healthcare software: EHR and FHIR integration, HIPAA-aware apps, telemedicine, healthcare IoT, and AI automation for prior auth and clinical documentation.",
    `${siteMetadata.url}/industries/healthcare/`
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: siteMetadata.url },
    { name: "Industries", url: `${siteMetadata.url}/industries/` },
    {
      name: "Healthcare Software Development",
      url: `${siteMetadata.url}/industries/healthcare/`,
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
            HEALTHCARE
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark-900 dark:text-dark-50 leading-tight">
            Healthcare Software Development Company: Dedicated Engineering Teams
          </h1>
          <p className="mt-4 text-lg text-dark-700 dark:text-dark-200 max-w-2xl leading-relaxed">
            Dedicated engineers and QA testers who embed in your team and ship.
            Custom software development for healthcare: web platforms, healthcare
            app development, telemedicine, AI automation, EHR integration with
            FHIR and HL7, and healthcare IoT software. HIPAA-aware from day one.
          </p>
          <div className="mt-8">
            <Button href="/contact/" size="lg">
              Talk to us
            </Button>
          </div>
        </div>
      </section>

      {/* What we build */}
      <section className="section-padding bg-white dark:bg-dark-900">
        <div className="container-custom">
          <h2 className="text-2xl md:text-3xl font-extrabold text-dark-900 dark:text-dark-50 text-center mb-12">
            What healthcare software do we develop?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {softwareWeBuild.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-xl bg-primary-50 dark:bg-dark-800 border border-primary-100 dark:border-dark-700 hover:shadow-card transition-all"
              >
                <h3 className="font-bold text-dark-900 dark:text-dark-50 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-dark-600 dark:text-dark-200 leading-relaxed">
                  {item.description}
                </p>
                {item.href && (
                  <Link
                    href={item.href}
                    className="mt-3 inline-block text-sm text-primary-600 dark:text-primary-400 underline underline-offset-2"
                  >
                    {item.linkLabel}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Healthcare IoT */}
      <section id="healthcare-iot" className="scroll-mt-28 section-padding bg-primary-50 dark:bg-dark-800">
        <div className="container-custom max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-dark-900 dark:text-dark-50 mb-4">
            Can you build healthcare IoT and remote patient monitoring software?
          </h2>
          <p className="text-dark-600 dark:text-dark-200 leading-relaxed mb-4">
            Healthcare IoT, also called the Internet of Medical Things (IoMT), is
            the network of connected medical devices, wearables, and sensors that
            send patient data to software systems. We provide the engineers for
            the software side of healthcare IoT solutions: ingestion, pipelines,
            dashboards, patient apps, and EHR integration.
          </p>
          <ul className="space-y-3 mb-6">
            {iotCapabilities.map((cap) => (
              <li
                key={cap}
                className="flex gap-3 text-dark-600 dark:text-dark-200 leading-relaxed"
              >
                <span
                  aria-hidden
                  className="mt-2 h-1.5 w-1.5 rounded-full bg-primary-500 flex-shrink-0"
                />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-dark-500 dark:text-dark-300">
            We do not manufacture devices or provide regulatory clearance. Your
            device and regulatory teams keep ownership of that, and our engineers
            work inside your process. Building a connected-device product?{" "}
            <Link
              href="/contact/"
              className="text-primary-600 dark:text-primary-400 underline underline-offset-2"
            >
              Talk to us
            </Link>
            .
          </p>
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

      {/* How we work in healthcare */}
      <section className="section-padding bg-primary-50 dark:bg-dark-800">
        <div className="container-custom max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-dark-900 dark:text-dark-50 mb-8">
            How we work in healthcare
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
            Engineers we place for healthcare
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
            Pick the workflow that costs your team the most time right now. We
            will scope a 2-week proof-of-concept and show you what automation
            looks like in practice.
          </p>
          <Button href="/contact/" variant="white" size="lg">
            Talk to us
          </Button>
        </div>
      </section>
    </>
  );
}

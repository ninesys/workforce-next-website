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
  title: "Engineering Teams for Healthcare Software Companies",
  description:
    "Dedicated engineers and QA testers for healthcare software companies. Web, mobile, AI, and device integration. HIPAA-aware. Ship faster without rebuilding your team.",
  keywords: [
    "engineering teams for healthcare software companies",
    "dedicated engineers healthcare",
    "healthcare software development team",
    "hipaa compliant app development",
    "ehr software development",
    "healthcare mobile app development",
    "ai automation for healthcare",
    "healthcare workflow automation",
  ],
  openGraph: {
    ...ogDefaults("/industries/healthcare/"),
    images: [ogImageUrl("Engineering Teams for Healthcare Software Companies")],
    title: "Engineering Teams for Healthcare Software Companies",
    description:
      "Dedicated engineers and QA testers for healthcare software companies. Web, mobile, AI, EHR integration, and device communication. HIPAA-aware from day one.",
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

const howWeWork = [
  "We do not hand over a prototype and disappear. The engineers we place stay on and iterate as your workflows evolve.",
  "We work in HIPAA-aware environments. BAA-ready, access control by default, audit logs built in from day one.",
];

const engineerTypes = [
  "Web and infrastructure engineers for cloud-hosted healthcare platforms",
  "Full-stack product engineers for web and mobile healthcare applications",
  "Mobile engineers (React Native, Flutter) for patient and clinician apps",
  "AI and ML engineers for clinical NLP, document processing, and automation",
  "Full-stack engineers with FHIR, HL7, and EHR integration experience",
  "QA engineers experienced with regulated software and HIPAA compliance testing",
];

const faqItems: FAQ[] = [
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
    "Healthcare AI Automation",
    "AI agents and workflow automation for healthcare founders: prior auth, clinical documentation, patient communication, and EHR integration.",
    `${siteMetadata.url}/industries/healthcare/`
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: siteMetadata.url },
    { name: "Industries", url: `${siteMetadata.url}/industries/` },
    {
      name: "Healthcare AI",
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
            Engineering Teams for Healthcare Software Companies
          </h1>
          <p className="mt-4 text-lg text-dark-700 dark:text-dark-200 max-w-2xl leading-relaxed">
            Dedicated engineers and QA testers who embed in your team and ship.
            Web infrastructure, product and mobile apps, AI automation, EHR
            integration, and device-to-software communication. HIPAA-aware from
            day one.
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

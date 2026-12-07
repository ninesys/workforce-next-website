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
  title: "Hire Dedicated Developers from India",
  description:
    "Pre-vetted dedicated developers from India. Full-stack, AI/ML, backend, mobile, DevOps, and QA engineers who integrate into your team and ship from week one.",
  keywords: [
    "hire dedicated developers india",
    "hire coders india",
    "dedicated remote developers",
    "hire offshore developers",
    "staff augmentation india",
    "hire software engineers india",
    "hire node js developers india",
    "hire react native developers",
    "hire devops engineers india",
    "hire ai developers india",
    "hire qa engineers india",
  ],
  openGraph: {
    ...ogDefaults("/hire/developers/"),
    images: [ogImageUrl("Hire Dedicated Developers")],
    title: "Hire Dedicated Developers from India",
    description:
      "Pre-vetted engineers from India. Full-stack, AI/ML, backend, mobile, DevOps, QA. Integrated into your team from week one.",
  },
  alternates: { canonical: "https://wfnext.com/hire/developers/" },
};

const capabilities = [
  {
    title: "AI and Agentic Engineering",
    skills: [
      "LangChain and LlamaIndex",
      "RAG pipelines",
      "MLOps and model deployment",
      "Computer Vision and NLP",
      "MCP servers and agentic workflows",
    ],
  },
  {
    title: "Full-Stack and Product",
    skills: [
      "React and Next.js",
      "Node.js and TypeScript",
      "Python (FastAPI, Django)",
      "Full-product ownership from spec to deploy",
      "Internal tools and B2B SaaS",
    ],
  },
  {
    title: "Backend and APIs",
    skills: [
      "FastAPI and Django REST",
      "Node.js (NestJS, Express)",
      "Java (Spring Boot)",
      "PostgreSQL and distributed databases",
      "Microservices and event-driven architecture",
    ],
  },
  {
    title: "Mobile",
    skills: [
      "React Native (iOS and Android)",
      "Flutter",
      "Swift (native iOS)",
      "Kotlin (native Android)",
      "Offline-first architecture",
    ],
  },
  {
    title: "Cloud and DevOps",
    skills: [
      "AWS (Lambda, ECS, RDS, S3, CloudFront)",
      "Kubernetes and container orchestration",
      "CI/CD (GitHub Actions, GitLab CI)",
      "Terraform and infrastructure as code",
      "Cloud cost optimization",
    ],
  },
  {
    title: "Quality and Delivery",
    skills: [
      "QA engineers (manual and automated)",
      "Playwright, Cypress, pytest",
      "Software architects",
      "Fractional PM and delivery leads",
      "Code review and tech debt reduction",
    ],
  },
];

// Role-by-role hiring guide. Each card has an id so site-wide links can deep-link
// to a role (e.g. /hire/developers/#devops-engineers) after the 2026-11-30
// consolidation of the individual /hire/* pages into this one.
const roleGuides: {
  id: string;
  title: string;
  body: string;
  links: { href: string; label: string }[];
}[] = [
  {
    id: "nodejs-react",
    title: "Hire Node.js, React and full-stack developers",
    body: "Engineers who own a feature from spec to deploy across React and Next.js frontends and Node.js, NestJS or Python backends. Built for B2B SaaS, internal tools, and product teams that need people who ship.",
    links: [
      { href: "/blog/hire-nodejs-developers-from-india-2026/", label: "Node.js hiring guide" },
      { href: "/blog/hire-reactjs-developers-from-india-2026/", label: "React.js hiring guide" },
    ],
  },
  {
    id: "ai-developers",
    title: "Hire AI, LLM and chatbot developers",
    body: "Engineers who build production LLM features: RAG pipelines, LangChain and LlamaIndex agents, MCP servers, chatbots, and model deployment. They have shipped retrieval, evaluation, and guardrails, not just demos.",
    links: [
      { href: "/blog/mcp-explained-how-to-hire-mcp-developers/", label: "How to hire MCP developers" },
      { href: "/ai-automation-agency/", label: "AI automation services" },
    ],
  },
  {
    id: "backend-developers",
    title: "Hire backend and API developers",
    body: "FastAPI, Django, NestJS, Express and Spring Boot engineers with PostgreSQL and distributed systems experience. They design services that hold up under load and stay easy for the next engineer to read.",
    links: [
      { href: "/blog/nodejs-vs-java-vs-go-enterprise-backend-2026/", label: "Node.js vs Java vs Go" },
      { href: "/blog/expressjs-vs-fastify-vs-nestjs-2026/", label: "Fastify vs Express vs NestJS" },
    ],
  },
  {
    id: "mobile-developers",
    title: "Hire React Native, Flutter, iOS and Android developers",
    body: "Cross-platform and native mobile engineers who handle offline-first design, app store releases, and performance on real devices, not only simulators.",
    links: [
      { href: "/blog/hire-mobile-app-developers-cross-platform-2026/", label: "Cross-platform hiring guide" },
      { href: "/blog/android-app-developer-hiring-guide-2026/", label: "Android hiring guide" },
    ],
  },
  {
    id: "devops-engineers",
    title: "Hire DevOps and cloud engineers",
    body: "AWS, Kubernetes, Terraform and CI/CD engineers who build repeatable deploys, set up monitoring that people actually read, and keep cloud spend under control.",
    links: [
      { href: "/blog/why-devops-hiring-got-harder-2026/", label: "Why DevOps hiring got harder" },
    ],
  },
  {
    id: "qa-engineers",
    title: "Hire QA and test automation engineers",
    body: "Manual and automated testers working with Playwright, Cypress and pytest, embedded in your sprint rather than testing after it ships.",
    links: [
      { href: "/blog/hire-software-testing-team-2026/", label: "How to hire a testing team" },
      { href: "/qa-testing-services/", label: "QA testing services" },
    ],
  },
  {
    id: "data-engineers",
    title: "Hire data engineers and analysts",
    body: "Pipeline, warehouse and reporting engineers, plus AI data agents that sit on top of the stack you already run.",
    links: [
      { href: "/hire-data-analysts-engineers/", label: "Data analysts and engineers" },
    ],
  },
  {
    id: "architects",
    title: "Hire software architects and fractional delivery leads",
    body: "Senior architects for design reviews, tech debt plans and platform decisions, and part-time delivery leads who keep a distributed team on track.",
    links: [
      { href: "/blog/fractional-engineering-what-it-means-when-it-beats-full-time-hire/", label: "What fractional engineering means" },
      { href: "/blog/how-to-tell-when-your-team-needs-a-specialist-not-more-hands/", label: "Specialist or more hands?" },
    ],
  },
];

const differentiators = [
  {
    icon: (
      <svg
        className="w-6 h-6 text-primary-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
        />
      </svg>
    ),
    title: "Pre-screened for your stack, not a job board",
    body: "We review code and run a technical screen before you meet anyone. The shortlist is 2 to 3 engineers, not 50 resumes.",
  },
  {
    icon: (
      <svg
        className="w-6 h-6 text-primary-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    title: "Integrated, not bolted on",
    body: "Your engineer sits in your standups, uses your tools, and reports to your lead. This is staff augmentation, not a subcontracted workstream.",
  },
  {
    icon: (
      <svg
        className="w-6 h-6 text-primary-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    title: "Long-tenure, not revolving door",
    body: (
      <>
        Most of our engineers are still with their client teams after 18 months.
        See{" "}
        <Link
          href="/why-teams-stay/"
          className="text-primary-600 dark:text-primary-400 underline underline-offset-2"
        >
          why teams stay
        </Link>{" "}
        for the retention model.
      </>
    ),
  },
];

const industries = [
  {
    title: "Healthcare AI",
    description:
      "Prior auth automation, clinical documentation, EHR integrations. HIPAA-aware engineers.",
    href: "/industries/healthcare/",
  },
  {
    title: "Logistics AI",
    description:
      "Route optimization, demand forecasting, warehouse automation. Supply chain AI agents.",
    href: "/industries/logistics/",
  },
];

const faqItems: FAQ[] = [
  {
    question: "Which developer roles can I hire through Workforce Next?",
    answer:
      "Node.js, React and full-stack developers, AI and LLM engineers, backend and API developers, mobile developers (React Native, Flutter, iOS, Android), DevOps and cloud engineers, QA and test automation engineers, data engineers, and software architects. Tell us your stack and we propose 2 to 3 pre-screened engineers.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "How fast can an engineer start?",
    answer:
      "Typically within 7 to 14 days of a brief conversation. We maintain a bench of pre-screened engineers across the most common stacks, so the timeline depends more on your interview scheduling than ours.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "Do I need to manage them?",
    answer:
      "No. They integrate into your existing team structure and report to your lead. You run the work; we handle HR, payroll, and anything India-side.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "What if the fit is wrong?",
    answer:
      "Replacement within days, no cost. The terms are plain: if it is not working, we find a better match. See the blog post on dedicated developer replacement and exit terms for the full picture.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "Is this staff augmentation or outsourcing?",
    answer:
      "Staff augmentation. Your engineer, your tools, your process. We do not take a spec and disappear. The engineer is part of your team for as long as the engagement runs.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "Can I hire them full-time later?",
    answer:
      "Yes. There is no non-solicit clause. If the relationship works and you want to bring the engineer on as a direct employee, that is a conversation we support.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
];

export default function HireDevelopersPage() {
  const serviceSchema = generateServiceSchema(
    "Dedicated Developer Hiring",
    "Hire pre-vetted dedicated developers from India. Full-stack, AI/ML, backend, mobile, DevOps, and QA engineers who integrate into your team and ship from week one.",
    `${siteMetadata.url}/hire/developers/`
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: siteMetadata.url },
    { name: "Hire Developers", url: `${siteMetadata.url}/hire/developers/` },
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
            DEDICATED DEVELOPERS
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark-900 dark:text-dark-50 leading-tight">
            Hire Dedicated Developers from India. One Partner, Every Stack.
          </h1>
          <p className="mt-4 text-lg text-dark-700 dark:text-dark-200 max-w-2xl leading-relaxed">
            We place senior engineers who understand your product, not just the
            technology title on their CV. Full-stack, AI/ML, backend, mobile,
            DevOps, and QA from one partner, integrated into your team from week
            one.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/contact/" size="lg">
              Start a conversation
            </Button>
            <Button href="/how-we-work/" variant="outline" size="lg">
              How we work
            </Button>
          </div>
        </div>
      </section>

      {/* Capability grid */}
      <section className="section-padding bg-white dark:bg-dark-900">
        <div className="container-custom">
          <h2 className="text-2xl md:text-3xl font-extrabold text-dark-900 dark:text-dark-50 text-center mb-12">
            What we place
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap) => (
              <div
                key={cap.title}
                className="p-6 rounded-xl bg-primary-50 dark:bg-dark-800 border border-primary-100 dark:border-dark-700 hover:shadow-card transition-all"
              >
                <h3 className="font-bold text-dark-900 dark:text-dark-50 mb-3">
                  {cap.title}
                </h3>
                <ul className="space-y-1.5">
                  {cap.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-start gap-2 text-sm text-dark-600 dark:text-dark-200"
                    >
                      <span
                        aria-hidden
                        className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary-500 flex-shrink-0"
                      />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role-by-role guide: buyer-intent role keywords */}
      <section className="section-padding bg-primary-50/60 dark:bg-dark-800/60">
        <div className="container-custom">
          <h2 className="text-2xl md:text-3xl font-extrabold text-dark-900 dark:text-dark-50 text-center mb-3">
            Which developers can you hire from India?
          </h2>
          <p className="text-center text-dark-600 dark:text-dark-200 max-w-2xl mx-auto mb-12">
            Tell us the stack and we propose 2 to 3 pre-screened engineers. Here
            is what each role covers.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {roleGuides.map((role) => (
              <div
                key={role.id}
                id={role.id}
                className="scroll-mt-28 p-6 rounded-xl bg-white dark:bg-dark-900 border border-primary-100 dark:border-dark-700"
              >
                <h3 className="font-bold text-dark-900 dark:text-dark-50 mb-2">
                  {role.title}
                </h3>
                <p className="text-sm text-dark-600 dark:text-dark-200 leading-relaxed">
                  {role.body}
                </p>
                <p className="mt-3 text-sm flex flex-wrap gap-x-4 gap-y-1">
                  {role.links.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="text-primary-600 dark:text-primary-400 underline underline-offset-2"
                    >
                      {l.label}
                    </Link>
                  ))}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button href="/contact/" size="lg">
              Tell us the role you need
            </Button>
          </div>
        </div>
      </section>

      {/* Why not a dev shop */}
      <section className="section-padding bg-primary-50 dark:bg-dark-800">
        <div className="container-custom max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-dark-900 dark:text-dark-50 mb-10">
            What makes this different from a staffing agency
          </h2>
          <div className="space-y-6">
            {differentiators.map((item) => (
              <div
                key={item.title}
                className="flex gap-5 p-6 rounded-xl bg-white dark:bg-dark-900 border border-dark-50 dark:border-dark-700"
              >
                <div className="flex-shrink-0 mt-0.5">{item.icon}</div>
                <div>
                  <h3 className="font-bold text-dark-900 dark:text-dark-50 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-dark-600 dark:text-dark-200 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries teaser */}
      <section className="section-padding bg-white dark:bg-dark-900">
        <div className="container-custom max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-dark-900 dark:text-dark-50 mb-8">
            Industries we know
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {industries.map((ind) => (
              <Link
                key={ind.title}
                href={ind.href}
                className="group p-6 rounded-xl bg-primary-50 dark:bg-dark-800 border border-primary-100 dark:border-dark-700 hover:shadow-card hover:border-primary-300 dark:hover:border-primary-700 transition-all"
              >
                <h3 className="font-bold text-dark-900 dark:text-dark-50 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors mb-2">
                  {ind.title}
                </h3>
                <p className="text-sm text-dark-600 dark:text-dark-200 leading-relaxed">
                  {ind.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary-600 dark:text-primary-400">
                  Learn more
                  <svg
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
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
            Tell us what you are building
          </h2>
          <p className="text-primary-100 max-w-xl mx-auto mb-8">
            Share your stack, your team structure, and the gap you are trying to
            fill. We will match the right engineer within 48 hours.
          </p>
          <Button href="/contact/" variant="white" size="lg">
            Start a conversation
          </Button>
        </div>
      </section>
    </>
  );
}

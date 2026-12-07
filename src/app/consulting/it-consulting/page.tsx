import { Metadata } from "next";
import {
  generateServiceSchema,
  generateBreadcrumbSchema,
  generateFAQPageSchema,
} from "@/lib/jsonLd";
import { siteMetadata, ogDefaults, ogImageUrl } from "@/data/siteMetadata";
import { FAQ } from "@/types";
import ConsultingPageTemplate, {
  type WhyPoint,
  type UseCase,
  type WhenToHireItem,
  type ScreeningSignal,
  type EngagementModel,
  type Step,
} from "@/components/consulting/ConsultingPageTemplate";

export const metadata: Metadata = {
  title: "IT Consulting for Startups and Enterprises",
  description:
    "Strategic IT consulting for startups to enterprises. Tech roadmaps, vendor selection, modernization, IT spend and security posture, led by senior engineers.",
  keywords: [
    "IT consulting",
    "IT consulting services",
    "strategic IT consulting",
    "fractional CTO",
    "technology roadmap consulting",
    "IT modernization consulting",
    "enterprise IT consulting",
    "IT vendor selection consulting",
    "IT spend optimization",
  ],
  openGraph: {
    ...ogDefaults("/consulting/it-consulting/"),
    images: [ogImageUrl("IT Consulting for Startups and Enterprises")],
    title: "IT Consulting for Startups and Enterprises",
    description:
      "Strategic IT consulting. Tech roadmaps, vendor selection, modernization, IT spend, security posture. Fractional CTO or project-based.",
  },
  alternates: {
    canonical: `${siteMetadata.url}/consulting/it-consulting/`,
  },
};

const skills = [
  "Technology Roadmap",
  "Vendor Selection (build vs buy)",
  "IT Modernization",
  "Cloud Strategy (AWS, GCP, Azure)",
  "Security Posture & Compliance",
  "Architecture Review",
  "Cost & FinOps",
  "M&A Tech Due Diligence",
  "Engineering Org Design",
  "AI Adoption Strategy",
  "Vendor Consolidation",
  "Platform Engineering",
];

const whyPoints: WhyPoint[] = [
  {
    title: "Hands-on consultants who have built and run real systems",
    description:
      "Our consultants are operators, not slide-deck strategists. They have built the platforms, lived through the incidents, and managed the budgets they advise on. Their recommendations work because they have shipped them.",
  },
  {
    title: "Vendor-agnostic recommendations",
    description:
      "We do not resell software, take referral fees, or have partnerships that color our advice. When we recommend a cloud, a stack, or a tool, it's because it fits your business, not because someone pays us.",
  },
  {
    title: "Fractional CTO or project engagement",
    description:
      "Fractional CTO (10 to 20 hours/week embedded with your team) for ongoing strategic input. Project-based engagements (1 to 8 weeks) for specific decisions like vendor selection, architecture review, or M&A diligence.",
  },
  {
    title: "Written deliverables you can act on",
    description:
      "Every engagement produces written outputs: roadmap docs, ADRs, vendor evaluation reports, security posture assessments, cost analyses. Not just calls and slides.",
  },
];

const responsibilities = [
  "Building a 12-to-36 month technology roadmap aligned to business goals, with quarterly milestones and explicit tradeoffs documented",
  "Evaluating vendors and tooling: build vs buy analysis, RFP design, scoring frameworks, contract review",
  "Designing modernization plans for legacy systems: strangler fig migrations, monolith-to-services patterns, cloud lift-and-shift vs replatform decisions",
  "Reviewing architecture for scalability, security, and cost; producing actionable Architecture Decision Records (ADRs)",
  "Assessing IT spend and identifying waste: cloud bill audits, license rationalization, vendor consolidation opportunities",
  "Building cloud strategies that fit the business: single-cloud vs multi-cloud, region selection, FinOps tagging strategy",
  "Designing engineering organizations: pod structure, hiring plans, career ladders, leveling, on-call models",
  "Running M&A technology due diligence: code quality assessment, security posture, vendor lock-in risk, integration cost",
  "Setting security posture: identity strategy, audit logging, encryption standards, incident response runbooks, compliance roadmap (SOC 2, ISO 27001, HIPAA)",
  "Advising on AI adoption: where AI earns its keep in your business, where it's overkill, build-vs-buy on AI tooling, hire vs train",
];

const useCases: UseCase[] = [
  {
    scenario: "Fractional CTO for a Series A startup",
    examples: "Founder is technical but stretched. We embed 15 hours/week to own architecture decisions, hiring, security posture, and vendor selection. Bridges the gap until a full-time CTO is hired.",
  },
  {
    scenario: "Pre-IPO technology audit",
    examples: "Comprehensive review of architecture, security posture, IP ownership, vendor concentration, and tech debt for a company preparing for IPO. Produces a board-ready written assessment.",
  },
  {
    scenario: "Cloud cost optimization initiative",
    examples: "Meaningful reduction in AWS or GCP bill via right-sizing, Savings Plans modeling, idle cleanup, NAT Gateway audit, data-transfer optimization, and FinOps tagging strategy.",
  },
  {
    scenario: "Modernization roadmap for legacy monolith",
    examples: "Phased plan to migrate a 10-year-old PHP/Java/Rails monolith to a modern stack. Strangler fig pattern, risk mitigation, team training plan, 18-24 month sequencing.",
  },
  {
    scenario: "M&A technology due diligence",
    examples: "Acquirer hires us to assess a target's codebase, security posture, vendor risk, and integration complexity. 2 to 4 week engagement producing a written assessment with deal-relevant recommendations.",
  },
  {
    scenario: "AI adoption strategy for a mid-market company",
    examples: "Where AI fits, where it doesn't, build-vs-buy, vendor evaluation (OpenAI vs Anthropic vs open-weight), hiring vs training existing team, governance and security implications.",
  },
];

const whenToHire: WhenToHireItem[] = [
  {
    scenario: "You need a strategic IT advisor but cannot justify a full-time CTO yet",
    recommendation: "Hire a fractional CTO (10 to 20 hours/week)",
    reason:
      "Common for Series A to early B companies. The fractional CTO embeds with the team, owns major decisions, runs technical interviews for senior hires, and unblocks the founder.",
  },
  {
    scenario: "You have a specific high-stakes decision to make in the next 90 days",
    recommendation: "Hire on a fixed-scope project engagement",
    reason:
      "Vendor selection, architecture review, M&A diligence, modernization scoping. Project engagements run 1 to 8 weeks, produce a written deliverable, and end cleanly.",
  },
  {
    scenario: "You have a CTO but want a second opinion on a major direction",
    recommendation: "Hire on an architecture review engagement",
    reason:
      "Two-week deep dive that produces an independent ADR-quality assessment. Best when the in-house team is too close to the problem or the CTO wants outside validation for the board.",
  },
  {
    scenario: "You need someone to write tickets and ship features",
    recommendation: "Hire developers, not consultants",
    reason:
      "IT consulting is advisory work. If you need execution capacity, see our software engineers, full-stack developers, or DevOps engineers pages.",
  },
];

const screeningSignals: ScreeningSignal[] = [
  {
    signal: "Code-credible operator",
    detail:
      "We screen for consultants who have shipped code in the last 12 months, not just managed teams. Consultants who haven't operated in years give advice that doesn't match production reality.",
  },
  {
    signal: "Stakeholder communication",
    detail:
      "Can the consultant translate technical tradeoffs into business language for product, finance, and the board? IT consulting is half engineering, half stakeholder management.",
  },
  {
    signal: "Written deliverable quality",
    detail:
      "We test consultants on ADR-quality reasoning: given a real decision, can they produce a one-page assessment with context, options, tradeoffs, and recommendation? Not all senior engineers can do this.",
  },
  {
    signal: "Vendor and tooling fluency",
    detail:
      "Real exposure to the major clouds (AWS, GCP, Azure), modern frameworks, SaaS landscape, and AI tooling. Generalists who only know one stack give one-stack advice.",
  },
  {
    signal: "Cost and budget literacy",
    detail:
      "Reading a cloud bill, understanding FinOps, modeling licensing tradeoffs, building a 3-year TCO. IT consultants who don't think about cost give advice the CFO won't fund.",
  },
  {
    signal: "Independence from vendor incentives",
    detail:
      "We screen for consultants who don't resell, take referral fees, or have partnerships that color their advice. Vendor-agnostic recommendations are the table stakes of real IT consulting.",
  },
];

const engagementModels: EngagementModel[] = [
  {
    name: "Fractional CTO",
    hours: "10 to 20 hours per week",
    best: "Best for startups (Series A to early B) needing strategic IT leadership without a full-time hire.",
    includes:
      "Embedded consultant, weekly sync, architecture and hiring decision ownership, board meeting support, on-demand consults.",
  },
  {
    name: "Project engagement",
    hours: "1 to 8 weeks fixed scope",
    best: "Best for one specific decision: vendor selection, architecture review, M&A diligence, modernization scoping, cost audit.",
    includes:
      "Defined scope, written deliverable, stakeholder presentation, follow-up session. Fixed-price quote upfront.",
  },
  {
    name: "Strategic retainer",
    hours: "5 to 10 hours per month",
    best: "Best for established teams that want on-demand advisory without a full fractional engagement.",
    includes:
      "Monthly sync, on-demand consults, quarterly written assessment of strategic priorities, ad-hoc decision support.",
  },
];

const steps: Step[] = [
  { step: "01", title: "Share your context", description: "Tell us your stage, team size, the decisions on your plate, and what you need help with." },
  { step: "02", title: "SethAI matches consultants", description: "SethAI screens for relevant industry, stack, and engagement-model fit. Shortlist in 48 hours." },
  { step: "03", title: "You interview your picks", description: "Talk to consultants directly. Test reasoning, communication, and working style." },
  { step: "04", title: "Scoping call, then start", description: "Free 30-min scoping call. Fixed-price quote for projects, monthly rate for fractional or retainer. Start within a week." },
];

const faqItems: FAQ[] = [
  {
    question: "What is IT consulting and what does an IT consultant actually do?",
    answer:
      "IT consulting is strategic advisory on technology decisions: tech roadmaps, vendor selection, architecture, modernization, cost optimization, security posture, and engineering org design. An IT consultant produces written deliverables (roadmap docs, ADRs, assessment reports) and unblocks key decisions. It is distinct from staff augmentation (which is execution capacity) and software development (which is building specific systems).",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "How much does IT consulting cost in 2026?",
    answer:
      "Fractional CTO engagements (10 to 20 hours/week), project engagements (1 to 8 weeks), and strategic retainers (5 to 10 hours/month) are all priced to scope on a discovery call rather than published as flat rates. Pricing reflects the seniority and judgment required; consultants are typically 10+ years experienced operators.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "Do you do fractional CTO engagements?",
    answer:
      "Yes. Fractional CTO is our most common engagement for Series A to early B startups. The consultant embeds 10 to 20 hours/week, owns architecture decisions, runs senior technical interviews, joins board meetings on technical topics, and unblocks the founder. Typical engagement length is 6 to 18 months until a full-time CTO is hired.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "Are your IT consultants vendor-agnostic?",
    answer:
      "Yes. We do not resell software, take referral fees, or have partnerships that color advice. When we recommend a cloud, a database, or a SaaS tool, the recommendation reflects what fits your business. We will tell you when an in-house build beats a vendor and vice versa.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "Can you help with M&A technology due diligence?",
    answer:
      "Yes. Acquirers and PE firms hire us to assess target companies' code quality, architecture, security posture, vendor concentration, IP ownership, tech debt, and integration cost. Engagements run 2 to 4 weeks and produce a board-ready written assessment with deal-relevant recommendations.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "What's the difference between IT consulting and hiring developers?",
    answer:
      "IT consulting is advisory: deciding what to build, what to buy, and how to organize. Hiring developers is execution: building the systems and shipping the code. Most companies need both. We do both, on separate engagements. See our software engineers and full-stack developers pages for execution work.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "Do you work with enterprises or just startups?",
    answer:
      "Both. Startups (Series A to D) typically engage on fractional CTO or project work. Enterprises engage on architecture review, modernization planning, cloud cost optimization, M&A diligence, and AI adoption strategy. The engagement model differs but the consultants and the rigor are the same.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "Can your IT consultants work in our timezone?",
    answer:
      "Yes. Our consultants in India routinely overlap with US Eastern, US Pacific, UK, EU, Australia, and Dubai timezones. Most engagements include weekly sync calls in your business hours plus on-demand availability via Slack or email during overlap windows.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
];

export default function ITConsultingPage() {
  const serviceSchema = generateServiceSchema(
    "IT Consulting Services",
    "Strategic IT consulting for startups to enterprises. Tech roadmaps, vendor selection, modernization, IT spend, security posture. Fractional CTO or project-based.",
    `${siteMetadata.url}/consulting/it-consulting/`,
    "Consulting"
  );
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: siteMetadata.url },
    { name: "Consulting", url: `${siteMetadata.url}/consulting/` },
    { name: "IT Consulting", url: `${siteMetadata.url}/consulting/it-consulting/` },
  ]);
  const faqSchema = generateFAQPageSchema(faqItems);

  return (
    <ConsultingPageTemplate
      badge="IT CONSULTING"
      h1="IT Consulting Services for Startups to Enterprises"
      heroDescription="Hands-on, code-credible IT consultants who have built and run the systems they advise on. Fractional CTO, project engagements, or strategic retainer. Vendor-agnostic recommendations, written deliverables."
      heroPrimaryCta="Start a project"
      introHeading="What real IT consulting looks like in 2026"
      introBody={
        <>
          <p>
            IT consulting got a bad name from the era of partners who flew in,
            ran a 6-month engagement, produced a deck, and left the team to
            figure out implementation. That model is dead. What works in 2026
            is hands-on consultants who write code, draw real systems, defend
            ADRs with explicit tradeoffs, and stay through implementation so
            the advice adapts to reality.
          </p>
          <p>
            An IT consultant worth hiring picks vendors pragmatically (not
            based on partnerships or referral fees), thinks about cost as a
            first-class constraint, and produces written deliverables you can
            actually act on. They have built the systems they advise on and
            been on-call for the incidents.
          </p>
          <p>
            Every consultant we place is screened for this. For execution
            capacity instead of advisory, see our{" "}
            <a href="/hire/developers/" className="text-primary-600 hover:underline">software engineers</a> or{" "}
            <a href="/hire/developers/" className="text-primary-600 hover:underline">software architects</a>.
            For automation-specific advisory, see{" "}
            <a href="/ai-automation-agency/" className="text-primary-600 hover:underline">AI automation</a>.
          </p>
        </>
      }
      whyHeading="Why hire IT consultants from Workforce Next"
      whyPoints={whyPoints}
      responsibilitiesHeading="What an IT consultant actually does"
      responsibilitiesIntro="When you hire an IT consultant through Workforce Next, here is the work they take ownership of:"
      responsibilities={responsibilities}
      useCasesHeading="Common IT consulting engagements"
      useCasesIntro="A snapshot of the kinds of work IT consultants take on for our customers."
      useCases={useCases}
      whenToHireHeading="Fractional CTO, project, or retainer: which engagement?"
      whenToHireIntro="Different problems need different engagement shapes. Here is how we help customers decide."
      whenToHire={whenToHire}
      skills={skills}
      screeningSignals={screeningSignals}
      engagementModelsIntro="Three ways to work with our IT consultants. Match the shape to your problem."
      engagementModels={engagementModels}
      steps={steps}
      faqHeading="Common questions about IT consulting"
      faqItems={faqItems}
      ctaHeading="Ready to talk IT strategy?"
      ctaDescription="Tell us what decision you're trying to make and we will scope an engagement within 48 hours."
      serviceSchema={serviceSchema}
      breadcrumbSchema={breadcrumbSchema}
      faqSchema={faqSchema}
    />
  );
}

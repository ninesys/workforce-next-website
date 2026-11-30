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
  title: "MVP Consulting for Founders",
  description:
    "MVP consulting for pre-seed and seed founders. Scope advisory, tech stack selection, build vs no-code, team shape, and a 12-week MVP roadmap.",
  keywords: [
    "MVP consulting",
    "MVP consultant",
    "MVP development consulting",
    "MVP scoping advisor",
    "fractional CTO MVP",
    "MVP tech stack consultant",
    "startup MVP advisor",
    "minimum viable product consulting",
    "MVP roadmap",
  ],
  openGraph: {
    ...ogDefaults("/consulting/mvp-consulting/"),
    images: [ogImageUrl("MVP Consulting for Founders")],
    title: "MVP Consulting for Founders",
    description:
      "Scope advisory, tech stack selection, build vs no-code, founding team shape, prelaunch validation. For pre-seed and seed founders.",
  },
  alternates: {
    canonical: `${siteMetadata.url}/consulting/mvp-consulting/`,
  },
};

const skills = [
  "MVP Scoping",
  "Tech Stack Selection",
  "Build vs Buy vs No-Code",
  "Founding Team Shape",
  "12-week Roadmap Design",
  "Prelaunch Validation",
  "Cost Modeling",
  "Modern Stack (Next.js, FastAPI, Supabase)",
  "AI-Augmented MVPs (Claude, GPT, RAG)",
  "Mobile MVP (Flutter, React Native)",
  "B2B SaaS Patterns",
  "Consumer App Patterns",
];

const whyPoints: WhyPoint[] = [
  {
    title: "Consultants who have shipped real MVPs, not just advised on them",
    description:
      "Our MVP consultants have founded companies, led MVP teams, and shipped 0-to-1 products in production. The advice is grounded in what works under real founder constraints (no budget, no team, no time).",
  },
  {
    title: "Honest about what an MVP actually is",
    description:
      "A real MVP is the smallest thing that lets you test whether anyone wants this. It is not a product. It is not a v1. We help you scope mercilessly so you ship in 8 to 12 weeks, not 6 months.",
  },
  {
    title: "Stack picks for the next 18 months, not the next 10 years",
    description:
      "MVP stacks should optimize for shipping speed and pivot flexibility, not for scaling to 10M users. We pick stacks that are easy to iterate on, easy to hire for, and easy to throw away if the MVP fails.",
  },
  {
    title: "Build advisory, team advisory, or both",
    description:
      "Project advisory (1 to 4 weeks) for founders who want a written MVP roadmap. Fractional CTO (10 to 20 hrs/week) for founders who want ongoing technical guidance through the build. Both produce written deliverables you keep.",
  },
];

const responsibilities = [
  "Scoping the MVP mercilessly: defining the smallest possible thing that tests your core hypothesis with real users",
  "Picking the tech stack for the next 18 months, not the next 10 years: Next.js or Astro for web, FastAPI or Node for backend, Supabase or Firebase for fast-launch data, Vercel for hosting",
  "Designing the AI layer when it makes sense: where Claude/GPT genuinely improves the MVP, where it is overkill, build vs API vs RAG decisions",
  "Choosing build vs no-code vs hybrid: when Webflow + Airtable beats custom code, when no-code hits walls fast, when to start custom from day one",
  "Designing the founding engineering team shape: solo technical founder, founder + 1 engineer, founder + small offshore pod, fractional CTO + offshore",
  "Building the 12-week MVP roadmap: what ships in week 4, week 8, week 12; what gets cut; what gets faked with manual ops",
  "Setting the prelaunch validation plan: how to recruit beta users, what to measure, how to know the MVP is working",
  "Cost modeling the MVP build: realistic price tags for build, infra, AI API spend, and ongoing costs after launch",
  "Helping founders interview engineering candidates: technical screens, scope-fit conversations, fractional vs full-time decisions",
  "Avoiding the common MVP mistakes: over-engineering, building before talking to users, premature optimization, wrong stack picks",
];

const useCases: UseCase[] = [
  {
    scenario: "Pre-seed founder with a lean MVP budget",
    examples: "Scope to the smallest testable hypothesis. Recommend Next.js + Supabase + Vercel + Claude for AI features. Identify what gets faked manually for the first 100 users. Ship in 10 weeks.",
  },
  {
    scenario: "Seed-funded founder with a CTO but unsure of stack and scope",
    examples: "Architecture review of CTO's proposed plan. Negotiated scope cut (kill features 4 to 7 of the original spec). Validated stack picks. Shipped in 11 weeks vs planned 20.",
  },
  {
    scenario: "Non-technical founder needing technical co-founder substitute",
    examples: "Fractional CTO (15 hours/week) embedded with the team. Hired 2 engineers via our staff aug. Owned architecture, code review, hiring. Replaced after 8 months by full-time CTO.",
  },
  {
    scenario: "AI-native MVP from a founder who isn't deep in AI",
    examples: "Where AI earns its keep in the MVP (LLM-powered onboarding, classification), where it's overkill (a chatbot for a 50-user MVP). Build vs API decisions. Cost modeling for inference at MVP scale.",
  },
  {
    scenario: "B2B SaaS MVP for an enterprise customer's pilot",
    examples: "Scoping for a single-tenant pilot with one paying customer, not a multi-tenant platform from day one. Auth choice (Clerk vs Auth0 vs roll-your-own), data model that supports future multi-tenancy, deployment shape.",
  },
  {
    scenario: "Mobile MVP for a consumer app",
    examples: "Flutter vs React Native vs native decision based on team and roadmap. Backend choice (Firebase vs Supabase vs custom). App Store launch plan, beta cohort design, analytics instrumentation.",
  },
];

const whenToHire: WhenToHireItem[] = [
  {
    scenario: "You have an idea, a defined budget, and no technical co-founder",
    recommendation: "Hire on MVP advisory + execution (project, 8 to 12 weeks)",
    reason:
      "We scope, pick the stack, build with our engineers (or your hires), and ship. Founder runs product and user research; we run the build. Most common engagement for non-technical founders.",
  },
  {
    scenario: "You have a CTO but want a second opinion on scope and stack",
    recommendation: "Project advisory (1 to 4 weeks)",
    reason:
      "Independent review of the proposed MVP, scope, stack, and team shape. Written report with recommendations. Often saves 1 to 3 months of build time by killing the right scope.",
  },
  {
    scenario: "You want ongoing technical leadership through the MVP build",
    recommendation: "Fractional CTO (10 to 20 hours/week)",
    reason:
      "Best when the founder is non-technical and wants embedded technical leadership through the 12-week build. Hires engineers, owns architecture, runs code review, joins investor calls on technical topics.",
  },
  {
    scenario: "You just want someone to build the MVP",
    recommendation: "Skip the consulting, hire the engineers directly",
    reason:
      "If you have a clear scope and stack picked, you do not need MVP consulting. See our software engineers, full-stack developers, or for/founders MVP Sprint page.",
  },
];

const screeningSignals: ScreeningSignal[] = [
  {
    signal: "0-to-1 shipping experience",
    detail:
      "We screen for consultants who have founded companies or led MVP teams to launch. Engineers who have only worked on scale-stage products are great at scale problems but often wrong about MVP tradeoffs.",
  },
  {
    signal: "Scope discipline",
    detail:
      "Can the consultant kill features ruthlessly? We test by giving a typical bloated MVP scope and asking what they'd cut. Consultants who add features rather than remove are dangerous.",
  },
  {
    signal: "Stack pragmatism",
    detail:
      "Right stack for MVPs is what ships fast and is easy to iterate, not what's technically interesting. We test whether candidates push their preferred stack regardless of context, or pick based on founder constraints.",
  },
  {
    signal: "AI judgment",
    detail:
      "Modern MVPs have AI questions. When does Claude/GPT in the loop earn its keep, when is it overkill, when is RAG better than fine-tuning. Cost modeling for inference at MVP scale.",
  },
  {
    signal: "Founder communication",
    detail:
      "MVP consulting talks to non-technical founders constantly. We test ability to translate stack tradeoffs into business language without dumbing down.",
  },
  {
    signal: "Cost-awareness",
    detail:
      "Real MVPs run on modest infra spend. Consultants who default to enterprise-grade infrastructure burn founder budget for no MVP benefit.",
  },
];

const engagementModels: EngagementModel[] = [
  {
    name: "MVP advisory (project)",
    hours: "1 to 4 week engagement",
    best: "Best for founders who want a written MVP roadmap before they spend on building.",
    includes:
      "Scoping sessions, stack recommendation, team shape design, 12-week roadmap, cost model, prelaunch validation plan. Written deliverable.",
  },
  {
    name: "Fractional CTO",
    hours: "10 to 20 hours per week",
    best: "Best for non-technical founders building an MVP without a technical co-founder.",
    includes:
      "Embedded consultant through the 12-week build, hiring support, architecture decisions, code review, investor call participation on technical topics.",
  },
  {
    name: "MVP build (project)",
    hours: "8 to 12 weeks fixed price",
    best: "Best when you want advisory + execution in one engagement (paired with our engineers).",
    includes:
      "Scoping + stack picks + team of 2 to 3 engineers + tech lead + delivery to MVP launch. Predictable fixed-price quote.",
  },
];

const steps: Step[] = [
  { step: "01", title: "Share your idea", description: "Tell us what you're building, your stage, your budget, and your timeline." },
  { step: "02", title: "SethAI matches consultants", description: "SethAI screens for 0-to-1 experience, relevant industry context, and engagement-model fit. Shortlist in 48 hours." },
  { step: "03", title: "You interview your picks", description: "Talk to consultants directly. Test scope discipline, stack reasoning, and founder communication." },
  { step: "04", title: "Scoping call, then start", description: "Free 30-min scoping. Fixed-price quote for advisory or build, monthly rate for fractional CTO. Start within a week." },
];

const faqItems: FAQ[] = [
  {
    question: "What is MVP consulting and when do founders need it?",
    answer:
      "MVP consulting is strategic advisory for founders building their first product: scope, tech stack, team shape, build vs no-code decisions, 12-week roadmap, prelaunch validation plan. You need it when you have an idea but are unsure what to build first, what tech to use, who to hire, or how much it should cost. Most common for non-technical founders or founders with technical experience who want an outside read.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "How much does MVP consulting cost?",
    answer:
      "MVP advisory project (1 to 4 weeks), fractional CTO (10 to 20 hours/week), and full MVP build (advisory + execution, 8 to 12 weeks) are all priced to scope on a discovery call rather than published as flat rates. Pricing reflects the seniority of the consultants (typically 8+ years experienced founders or ex-CTOs).",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "Can you also build the MVP, not just advise?",
    answer:
      "Yes. Our MVP build engagement combines advisory + execution: scoping, stack picks, plus a team of 2 to 3 engineers + tech lead delivering the actual build in 8 to 12 weeks. Most non-technical founders pick this. Technical founders often pick advisory-only and use their own team for execution.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "What tech stacks do you recommend for MVPs in 2026?",
    answer:
      "Default web stack: Next.js + TypeScript + Supabase or Postgres + Vercel. Default mobile: Flutter or React Native + Firebase or Supabase. Default AI integration: OpenAI or Anthropic APIs via FastAPI or Node. We recommend boring, well-trodden stacks for MVPs because they ship faster and are easier to hire for. Optimize for shipping speed and pivot flexibility, not for scaling to 10M users.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "Should we use no-code for our MVP?",
    answer:
      "Sometimes yes. Webflow + Airtable + Zapier or Make works for marketing sites, basic admin tools, and many B2B internal-tool MVPs. No-code hits walls fast on: AI-augmented workflows, complex business logic, mobile apps, multi-tenant SaaS, real-time features. We help founders pick the right approach instead of defaulting to either side.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "How long does an MVP take to build in 2026?",
    answer:
      "Real MVPs (smallest thing that tests your hypothesis with real users) should ship in 8 to 12 weeks with a 2 to 3 person team. Anything taking 6 months is not an MVP, it is a v1 product. The discipline of scoping to 12 weeks is one of the highest-value parts of MVP consulting.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "What's the difference between MVP consulting and just hiring developers?",
    answer:
      "MVP consulting decides what to build, what stack to use, what team shape to hire, and how to validate. Hiring developers executes the build. Many non-technical founders need both, often in the same engagement. Technical founders often need only the build (and skip advisory) because they already know what they want.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
  {
    question: "Can your MVP consultants work in our timezone?",
    answer:
      "Yes. Our consultants in India routinely overlap with US Eastern, US Pacific, UK, EU, Australia, and Dubai timezones. MVP work typically includes 2 to 3 sync calls per week plus async on Slack during overlap windows. For solo founders working evenings, we can structure shifted hours.",
    category: "hiring",
    categoryLabel: "Hiring",
  },
];

export default function MVPConsultingPage() {
  const serviceSchema = generateServiceSchema(
    "MVP Consulting for Founders",
    "MVP consulting for pre-seed and seed founders. Scope advisory, tech stack selection, build vs no-code, founding team shape, prelaunch validation.",
    `${siteMetadata.url}/consulting/mvp-consulting/`,
    "Consulting"
  );
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: siteMetadata.url },
    { name: "Consulting", url: `${siteMetadata.url}/consulting/` },
    { name: "MVP Consulting", url: `${siteMetadata.url}/consulting/mvp-consulting/` },
  ]);
  const faqSchema = generateFAQPageSchema(faqItems);

  return (
    <ConsultingPageTemplate
      badge="MVP CONSULTING"
      h1="MVP Consulting for Founders: Scope, Stack, and Ship"
      heroDescription="Scope advisory, tech stack selection, build vs no-code, founding team shape, prelaunch validation. For pre-seed and seed founders building their first product. Project advisory, fractional CTO, or full build."
      heroPrimaryCta="Scope an MVP"
      introHeading="The biggest MVP mistake is building one in the first place"
      introBody={
        <>
          <p>
            Most MVPs that ship in 2026 should not have. The founders did not
            talk to enough users first, the scope was 5x what was needed to
            test the hypothesis, the stack was chosen for &ldquo;scaling to 10
            million users&rdquo; instead of &ldquo;shipping in 10 weeks&rdquo;, and the team
            was built for a v1 product instead of a learning experiment.
            Then 6 months later the MVP launches, nobody wants it, and the
            founder is out of runway.
          </p>
          <p>
            An MVP consultant worth hiring is honest about what an MVP
            actually is: the smallest thing that lets you test whether
            anyone wants this. They cut scope ruthlessly, pick boring stacks
            that ship fast, design teams for the next 12 weeks rather than
            the next 12 months, and tell founders what NOT to build as much
            as what to build.
          </p>
          <p>
            Every consultant we place is screened for this. For execution
            capacity, see our{" "}
            <a href="/for/founders/" className="text-primary-600 hover:underline">MVP Sprint engagement</a>{" "}
            or{" "}
            <a href="/hire/developers/" className="text-primary-600 hover:underline">full-stack developers</a>.
            For broader strategic IT advisory, see{" "}
            <a href="/consulting/it-consulting/" className="text-primary-600 hover:underline">IT consulting</a>.
          </p>
        </>
      }
      whyHeading="Why hire MVP consultants from Workforce Next"
      whyPoints={whyPoints}
      responsibilitiesHeading="What an MVP consultant actually does"
      responsibilitiesIntro="When you hire an MVP consultant through Workforce Next, here is the work they take ownership of:"
      responsibilities={responsibilities}
      useCasesHeading="Common MVP engagements"
      useCasesIntro="A snapshot of recent founder engagements we have run."
      useCases={useCases}
      whenToHireHeading="Advisory, fractional CTO, or full build: which engagement?"
      whenToHireIntro="Match the engagement to your founder stage and budget."
      whenToHire={whenToHire}
      skills={skills}
      screeningSignals={screeningSignals}
      engagementModelsIntro="Three ways to work with our MVP consultants."
      engagementModels={engagementModels}
      steps={steps}
      faqHeading="Common questions about MVP consulting"
      faqItems={faqItems}
      ctaHeading="Ready to scope your MVP?"
      ctaDescription="Tell us your idea and we will scope an engagement within 48 hours."
      serviceSchema={serviceSchema}
      breadcrumbSchema={breadcrumbSchema}
      faqSchema={faqSchema}
    />
  );
}

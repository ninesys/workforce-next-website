import { NavItem } from "@/types";

export const mainNavItems: NavItem[] = [
  {
    label: "Services",
    href: "/hire",
    groups: [
      {
        title: "1. Consulting",
        description: "Product development consulting. Architecture, stack, scope.",
        items: [
          { label: "IT Consulting", href: "/consulting/it-consulting" },
          { label: "MVP Consulting", href: "/consulting/mvp-consulting" },
          { label: "Scalability Consulting", href: "/consulting/scalability-consulting" },
        ],
      },
      {
        title: "2. AI & Automation",
        description: "AI agents, workflow automation, and agentic frameworks.",
        items: [
          { label: "AI Automation Agency", href: "/ai-automation-agency" },
          { label: "AEO / SEO for SaaS", href: "/aeo-seo-for-saas" },
        ],
      },
      {
        title: "3. Dedicated Engineers",
        description: "Pre-vetted engineers who integrate into your team from week one.",
        items: [
          { label: "Hire Developers", href: "/hire/developers" },
          { label: "Nearshore Software Development", href: "/nearshore-software-development" },
          { label: "QA & Testing Services", href: "/qa-testing-services" },
        ],
      },
      {
        title: "4. Industries",
        description: "AI automation built for how your industry actually works.",
        items: [
          { label: "Healthcare AI", href: "/industries/healthcare" },
          { label: "Logistics & Supply Chain AI", href: "/industries/logistics" },
        ],
      },
      {
        title: "By company stage",
        description: "Tailored offers by funding stage and team size.",
        items: [
          { label: "For Founders (MVP Sprint)", href: "/for/founders" },
          { label: "For Funded Startups", href: "/for/startups" },
          { label: "For Enterprise", href: "/for/enterprise" },
          { label: "GCC India (Build-Operate-Transfer)", href: "/for/gcc-india" },
        ],
      },
      {
        title: "By region",
        description: "Engagements shaped for your timezone.",
        items: [
          { label: "For USA & Canada", href: "/for/usa-canada" },
          { label: "For Europe", href: "/for/europe" },
          { label: "For Australia", href: "/for/australia" },
          { label: "For Dubai & UAE", href: "/for/dubai" },
        ],
      },
    ],
  },
  { label: "How We Work", href: "/how-we-work" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
];

export const footerLinks = {
  services: [
    { label: "AI Automation Agency", href: "/ai-automation-agency" },
    { label: "Hire Developers", href: "/hire/developers" },
    { label: "Nearshore Software Development", href: "/nearshore-software-development" },
    { label: "QA & Testing Services", href: "/qa-testing-services" },
    { label: "Healthcare AI Automation", href: "/industries/healthcare" },
    { label: "Logistics AI Automation", href: "/industries/logistics" },
    { label: "IT Consulting", href: "/consulting/it-consulting" },
    { label: "MVP Consulting", href: "/consulting/mvp-consulting" },
    { label: "Scalability Consulting", href: "/consulting/scalability-consulting" },
    { label: "AEO / SEO for SaaS", href: "/aeo-seo-for-saas" },
    { label: "India GCC Setup", href: "/for/gcc-india" },
  ],
  byRegion: [
    { label: "For Europe", href: "/for/europe" },
    { label: "For USA & Canada", href: "/for/usa-canada" },
    { label: "For Australia", href: "/for/australia" },
    { label: "For Dubai & UAE", href: "/for/dubai" },
    { label: "For Founders", href: "/for/founders" },
    { label: "For Funded Startups", href: "/for/startups" },
    { label: "For Enterprise", href: "/for/enterprise" },
    { label: "GCC India (Build-Operate-Transfer)", href: "/for/gcc-india" },
  ],
  company: [
    { label: "How We Work", href: "/how-we-work" },
    { label: "Why Developers Stay", href: "/why-teams-stay" },
    { label: "FAQ", href: "/faq" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
};

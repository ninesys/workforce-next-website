import type { BlogPost } from "./types";

const post: BlogPost = {
  body: `<p>Day one looks like any new hire's first day: accounts provisioned, a Slack handle, access to the repo. By day three, the real test starts. Can this engineer actually ship something real without you holding their hand through every decision? Here's what the first two weeks of adding a remote developer to an existing team actually look like, not the sanitized version from a sales deck.</p>

<h2>What happens in the first 48 hours?</h2>
<p>Access and context, in that order. GitHub or GitLab, Slack or Microsoft Teams, Jira or Linear, your CI/CD pipeline, and whatever internal docs exist in Notion or Confluence. A good engineer spends day one reading, not writing: the codebase's actual architecture, not just the README, plus the last 10 or so closed PRs to see how your team actually reviews code versus how the style guide says it should work. If someone's assigned a ticket and shipping code within the first few hours, that's usually a red flag, not a win. It means they skipped the reading.</p>

<h2>When does the new engineer actually start writing real code?</h2>
<p>Usually day 3 or 4, on something small and low-risk by design. A bug fix, a small feature with a clear spec, a test suite gap. The goal isn't speed yet, it's calibration: does their code match your conventions, do their PRs come with the right context, do they ask good questions when something's ambiguous instead of guessing and shipping anyway. Week one is diagnostic. Anyone selling "productive from hour one" is selling a myth, or selling a developer who got lucky with an unusually simple first ticket.</p>

<h2>What should the standups actually look like in week one?</h2>
<p>More check-ins than usual, tapering fast. Daily 1:1s with whoever's onboarding them for the first 3 to 5 days, not just the regular team standup. The new engineer should be asking more questions than they answer in week one. If they're quiet in standups and their PRs come back clean on the first review, that's the actual signal things are going well, not a 15-minute daily scrum ritual where nobody says anything useful.</p>

<h2>How much should a new remote engineer actually ship in the first two weeks?</h2>
<p>Less than you'd think, and that's fine. One to three shipped PRs of real size by the end of week two is a reasonable bar for a senior engineer joining a codebase they've never seen, more if the task is narrow and well-scoped, less if your codebase has unusual architecture or thin documentation. Judging week-two output against a developer who's been on your team for 2 years is comparing two different jobs. Context takes time to build regardless of seniority.</p>

<h2>What goes wrong most often in the first two weeks?</h2>
<p>Two things, almost every time. First, nobody owns onboarding, so the new engineer bounces between three people's half-remembered explanations of how the system works, and pieces together a wrong mental model nobody catches until week three. Second, the engineer gets handed an ambiguous, high-stakes ticket on day two because "they're senior, they'll figure it out," which tests the wrong thing at the wrong time. A dedicated onboarding owner and a deliberately low-stakes first ticket fix both.</p>

<h2>How do you actually know by day 14 if the fit is right?</h2>
<p>Three signals matter more than velocity. Does their code need major rework after review, or just the normal nitpicks every PR gets? Are they asking sharper questions in week two than week one, meaning their mental model is actually improving? And do they flag risk before you ask, the kind of thing covered in depth in <a href="/blog/hire-dedicated-developers-who-take-ownership/">hire dedicated developers who actually take ownership</a>. If all three point the right way, the engagement is working. If none of them do by day 14, that's worth a direct conversation, not a wait-and-see extension.</p>

<p>If you're about to add a remote engineer and want the onboarding structured properly from day one, see our <a href="/hire/developers/#nodejs-react">dedicated full-stack developers</a> or <a href="/hire/developers/#backend-developers">backend engineers</a> pages, or read <a href="/how-we-work/">how we actually run engagements</a> before you commit. For what should happen next, see <a href="/blog/first-30-days-with-new-dedicated-engineer/">the first 30 days with a new dedicated engineer</a>, and if you're still deciding whether this is augmentation or a replacement hire, read <a href="/blog/augmenting-vs-replacing-dedicated-remote-developer/">augmenting vs replacing</a>. And if retention after the first few months is the bigger worry, <a href="/why-teams-stay/">why teams stay with us 18+ months</a> covers what we do differently.</p>`,
  slug: "what-adding-remote-engineer-looks-like-first-two-weeks",
  image: "/images/blog/what-adding-remote-engineer-looks-like-first-two-weeks.webp",
  title: "What Adding a Remote Engineer to Your Team Actually Looks Like in the First Two Weeks",
  seoTitle: "Adding a Remote Engineer: The First Two Weeks",
  excerpt:
    "Day one is accounts and access. The real test starts around day three. Here's what actually happens when you add a remote developer to an existing team, week by week, not the sanitized sales-deck version.",
  tldr:
    "The first two weeks of adding a remote engineer are diagnostic, not productive in the usual sense: days 1-2 are context-building, first real code lands around day 3-4 on something low-risk, and 1 to 3 shipped PRs by day 14 is a reasonable bar. What actually predicts fit: whether their questions get sharper in week two, whether their code needs major rework, and whether they flag risk before being asked.",
  category: "hiring",
  categoryLabel: "Hiring & Teams",
  author: "Gaurav",
  authorRole: "Founder & Solution Architect",
  publishedAt: "2026-11-12",
  readTime: 8,
  metaDescription:
    "What actually happens in the first two weeks of adding a remote engineer to an existing team: onboarding, first real code, standups, and the real signals that predict fit by day 14.",
  ogTitle: "Adding a Remote Engineer: The First Two Weeks, Honestly",
  ogDescription:
    "Day one is access. Real code starts around day 3-4. Here's the realistic week-by-week timeline for onboarding a remote developer, and what actually predicts fit.",
  keywords: [
    "add remote developer to existing team",
    "staff augmentation onboarding",
    "onboarding a remote engineer",
    "remote developer first two weeks",
    "integrating a remote developer into your team",
  ],
  faq: [
    {
      q: "How long does it take a remote engineer to become productive on an existing team?",
      a: "Real productivity usually starts around week 2 to 3, with 1 to 3 shipped PRs of real size by day 14 being a reasonable bar for a senior engineer in an unfamiliar codebase. Anyone claiming full productivity from hour one is either overselling or got an unusually simple first task.",
    },
    {
      q: "What should a new remote developer do on their first day?",
      a: "Mostly read, not write: the actual architecture of the codebase, recent closed pull requests to see real review norms, and whatever internal documentation exists. Shipping code on day one is usually a sign they skipped this step, not a sign of speed.",
    },
    {
      q: "What is the biggest mistake teams make when onboarding a remote engineer?",
      a: "Not assigning a dedicated onboarding owner, which leaves the new engineer piecing together a mental model from fragmented explanations. The second most common mistake is handing them an ambiguous, high-stakes ticket in the first few days to 'test' them, which tests the wrong thing at the wrong time.",
    },
    {
      q: "How do you know if a new remote engineer is actually a good fit by week two?",
      a: "Three signals: whether their code needs major rework beyond normal review nitpicks, whether their questions get sharper from week one to week two (showing their mental model is improving), and whether they flag risks proactively rather than waiting to be asked.",
    },
    {
      q: "Should standups change when a new remote engineer joins?",
      a: "Yes, temporarily. Daily 1:1 check-ins with whoever is onboarding them for the first 3 to 5 days, in addition to the regular team standup, catch misunderstandings early. This should taper off quickly once the engineer is asking fewer basic questions.",
    },
  ],
};

export default post;

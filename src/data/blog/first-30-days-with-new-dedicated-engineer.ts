import type { BlogPost } from "./types";

const post: BlogPost = {
  body: `<p>Thirty days isn't enough time to judge a dedicated engineer on output alone, but it's plenty of time to judge the trajectory. By day 30, you should be able to tell whether this person is heading toward full integration or stuck in a holding pattern where they're still waiting to be told what to do. Here's what actually distinguishes the two.</p>

<h2>What should be true by the end of week one?</h2>
<p>The engineer should understand the shape of the codebase and the shape of the team, not necessarily have shipped much yet. They should know who to ask for what, roughly how your release process works, and where the parts of the system that scare everyone actually are. If by day 5 they're still asking where to find basic things like the staging environment or the deploy pipeline, that's usually an onboarding gap on your side, not a red flag on theirs.</p>

<h2>What does good look like by the end of week two?</h2>
<p>A first real contribution, reviewed and merged, even if it's small. Alongside that, their questions should be getting more specific. Week one questions sound like "how does this system work." Week two questions sound like "why does this specific function handle the edge case this way instead of that way." That shift from general to specific is the clearest sign someone's building a real mental model instead of just coasting on surface familiarity.</p>

<h2>What should be happening by the end of week three?</h2>
<p>Independent work on moderately complex tickets, with a declining need for hand-holding on things they've touched before. This is also the point where retention signals start to show. Are they engaging in planning discussions, or just executing what's assigned? Are they flagging technical debt or risk they notice, even on tickets outside their immediate scope? An engineer who's only ever reactive by week three usually stays reactive, which caps how much value the engagement ever delivers.</p>

<h2>What should the 30-day mark actually tell you?</h2>
<p>Whether this is a long-term fit, not whether they're fully ramped. Full ramp on a non-trivial codebase realistically takes 2 to 3 months, sometimes longer on legacy systems with thin documentation. What 30 days should tell you is trajectory: is output per week increasing, are review comments shrinking in volume and severity, is the engineer starting to take initiative instead of waiting for direction. If the trend line is up, the engagement is working even if raw output still looks modest. If the trend line is flat, that's worth addressing at 30 days rather than hoping it improves at 60.</p>

<h2>What's the single biggest mistake companies make in the first month?</h2>
<p>Judging day 30 against day 1 of a developer who's been on the team for 2 years. That comparison is set up to make every new hire look slow, dedicated or not, remote or local. The honest comparison is this engineer's day 30 against their own day 1, and against the realistic ramp curve for your specific codebase's complexity. A team with clean documentation and clear ownership boundaries should see faster ramp than a team running on 5 years of undocumented tribal knowledge, and judging both against the same 30-day bar isn't fair to either the engineer or the comparison.</p>

<h2>What should you actually review at the 30-day mark?</h2>
<p>A short, honest conversation covering three things: what's gone well, what's been harder than expected, and what needs to change for month two. This isn't a performance review, it's a calibration check for both sides. The engineer should leave it knowing exactly what's expected next. You should leave it with a clear read on trajectory, not just a gut feeling. Teams that skip this conversation and just let the engagement run tend to discover problems at month three that were visible, and fixable, at day 30.</p>

<p>For how we structure the first month on every engagement, including what we actually track at the 30-day mark, see <a href="/how-we-work/">how we work</a>. If you're earlier in the decision and still weighing whether a dedicated engineer is the right call, <a href="/blog/why-offshore-developers-keep-leaving/">why offshore developers keep leaving</a> covers the retention side of this, and <a href="/why-teams-stay/">why teams stay with us 18+ months</a> covers what we do to keep the trajectory pointed up past month one. For what should already be true before day 30, see <a href="/blog/what-adding-remote-engineer-looks-like-first-two-weeks/">the first two weeks</a> and <a href="/blog/augmenting-vs-replacing-dedicated-remote-developer/">augmenting vs replacing</a>.</p>`,
  slug: "first-30-days-with-new-dedicated-engineer",
  image: "/images/blog/first-30-days-with-new-dedicated-engineer.webp",
  title: "The First 30 Days With a New Dedicated Engineer: What Good Actually Looks Like",
  seoTitle: "First 30 Days With a Dedicated Engineer",
  excerpt:
    "Thirty days isn't enough time to judge output, but it's enough to judge trajectory. Here's what should actually be true at the end of each week in the first month, and what the 30-day mark should actually tell you.",
  tldr:
    "By week one, the engineer should understand the shape of the codebase and team, not necessarily have shipped much. By week two, questions should shift from general to specific. By week three, independent work on moderate tickets with declining hand-holding. The 30-day mark should reveal trajectory (is output and initiative increasing), not full ramp, which realistically takes 2 to 3 months on a non-trivial codebase.",
  category: "hiring",
  categoryLabel: "Hiring & Teams",
  author: "Gaurav",
  authorRole: "Founder & Solution Architect",
  publishedAt: "2026-11-12",
  readTime: 8,
  metaDescription:
    "What good actually looks like in the first 30 days with a new dedicated engineer: week-by-week signals, what the 30-day mark should tell you, and the comparison trap most teams fall into.",
  ogTitle: "First 30 Days With a Dedicated Engineer: What Good Looks Like",
  ogDescription:
    "Thirty days isn't enough to judge output, but it's enough to judge trajectory. Here's what should be true week by week, and what the 30-day review should actually cover.",
  keywords: [
    "onboarding a remote developer",
    "dedicated developer ramp-up",
    "first 30 days new engineer",
    "new developer onboarding timeline",
    "remote engineer ramp up time",
  ],
  faq: [
    {
      q: "How long does it take a dedicated engineer to fully ramp up?",
      a: "Realistically 2 to 3 months on a non-trivial codebase, sometimes longer on legacy systems with thin documentation. The 30-day mark should show trajectory toward that ramp, not completion of it.",
    },
    {
      q: "What should a new dedicated engineer accomplish by the end of week two?",
      a: "A first real contribution, reviewed and merged, even if small, and a shift in their questions from general ('how does this system work') to specific ('why does this function handle this edge case this way'). That shift signals a real mental model is forming.",
    },
    {
      q: "Is it fair to compare a new engineer's day 30 output to an existing team member's?",
      a: "No. The honest comparison is the new engineer's day 30 against their own day 1, and against a realistic ramp curve for your codebase's specific complexity. Comparing against someone with years of context makes every new hire look slow regardless of actual performance.",
    },
    {
      q: "What should a 30-day check-in with a new dedicated engineer cover?",
      a: "A short, honest conversation on what's gone well, what's been harder than expected, and what needs to change for month two. It's a calibration check, not a performance review, and it surfaces problems while they're still easy to fix.",
    },
    {
      q: "What is the biggest red flag in the first 30 days?",
      a: "A flat trend line: no increase in independent work, no shift toward more specific questions, no initiative beyond what's directly assigned. A flat trajectory at day 30 tends to stay flat at day 60 if nothing changes.",
    },
  ],
};

export default post;

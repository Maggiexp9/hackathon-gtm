import {
  TrendingUp,
  Handshake,
  UserPlus,
  HeartHandshake,
  LineChart,
  ShoppingBag,
  Users,
  MessageSquare,
  Heart,
  Sparkles,
  Target,
  type LucideIcon,
} from "lucide-react";

export const whyEmailsMatter = [
  {
    title: "Relationships",
    description: "The best emails strengthen human connection.",
    icon: Heart,
  },
  {
    title: "Clarity",
    description: "Great communication reduces friction.",
    icon: Sparkles,
  },
  {
    title: "Opportunity",
    description:
      "One well-written email can change a career, partnership, or business.",
    icon: Target,
  },
] as const;

export type Category = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const categories: Category[] = [
  {
    title: "Fundraising",
    description: "Emails that open doors with investors and build conviction.",
    icon: TrendingUp,
  },
  {
    title: "Partnership Outreach",
    description: "Thoughtful intros that spark genuine collaboration.",
    icon: Handshake,
  },
  {
    title: "Hiring",
    description: "Messages that attract exceptional talent and earn replies.",
    icon: UserPlus,
  },
  {
    title: "Customer Success",
    description: "Notes that turn users into advocates and loyal partners.",
    icon: HeartHandshake,
  },
  {
    title: "Investor Updates",
    description: "Transparent updates that build confidence over time.",
    icon: LineChart,
  },
  {
    title: "Sales",
    description: "Outreach that respects attention and earns the next step.",
    icon: ShoppingBag,
  },
  {
    title: "Community Building",
    description: "Words that bring people together around shared purpose.",
    icon: Users,
  },
  {
    title: "Founder Communication",
    description: "Authentic voice that inspires teams and stakeholders.",
    icon: MessageSquare,
  },
];

export const emailScores = [
  {
    label: "Specificity",
    score: 92,
    explanation: "References something real about the recipient.",
  },
  {
    label: "Humanity",
    score: 95,
    explanation: "Feels written by a person rather than a template.",
  },
  {
    label: "Clarity",
    score: 90,
    explanation: "One clear ask, no unnecessary complexity.",
  },
  {
    label: "Memorability",
    score: 88,
    explanation: "Distinct enough to stand out in a crowded inbox.",
  },
  {
    label: "Trust",
    score: 93,
    explanation: "Respectful tone that signals genuine intent.",
  },
] as const;

export const shameBadges = [
  "Generic",
  "Forgettable",
  "No Personal Context",
  "AI-Sounding",
] as const;

export const principles = [
  {
    title: "Be specific",
    description:
      "Reference something real — a post, a project, a shared connection.",
  },
  {
    title: "Show genuine interest",
    description:
      "Curiosity about the other person, not just what they can do for you.",
  },
  {
    title: "Respect attention",
    description: "Short, purposeful, and easy to respond to.",
  },
  {
    title: "Write like a human",
    description: "Natural rhythm and voice beat polished corporate prose.",
  },
  {
    title: "Value clarity over complexity",
    description: "One idea per sentence. One ask per email.",
  },
  {
    title: "Earn trust",
    description: "Honesty and restraint build more than hype ever will.",
  },
] as const;

export const featuredEmail = `Hi Sarah,

I've followed your work in the startup ecosystem for some time and particularly enjoyed your recent thoughts on community-led growth.

We're building something that aligns closely with that philosophy and I thought it may be worth sharing.

Would you be open to a brief conversation next week?

Best,
Alex`;

export const shameEmail = `Hope you're doing well.

I wanted to reach out because I think there may be synergies between our companies.

Let me know if you'd be interested in learning more.`;

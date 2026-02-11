export const siteConfig = {
  name: "KiloCodist",
  description:
    "Turn your Todoist tasks into code. The AI-powered coding assistant that integrates directly with your workflow.",
  tagline: "Code directly from Todoist",
  cta: {
    primary: "Install Extension",
    secondary: "Watch Demo",
  },
};

export const trustIndicators = [
  "Works with VS Code & JetBrains",
  "Syncs with all Todoist views",
  "AI-powered code suggestions",
];

export const navigation = [
  { name: "Features", href: "#features" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "Pricing", href: "#pricing" },
  { name: "Docs", href: "#" },
];

export const features = [
  {
    title: "Task-to-Code Sync",
    description:
      "Your Todoist tasks appear as coding challenges in your IDE. Pick a task, start coding — no context switching needed.",
    icon: "CheckCircle",
  },
  {
    title: "AI-Powered Context",
    description:
      "KiloCodist reads your task descriptions and Pull Requests to suggest relevant code changes automatically.",
    icon: "Sparkles",
  },
  {
    title: "Multi-Project Support",
    description:
      "Connect multiple Todoist projects to different codebases. Keep your tasks organized across all your repos.",
    icon: "FolderGit2",
  },
  {
    title: "IDE Integration",
    description:
      "Native extensions for VS Code, JetBrains, and Neovim. Stay in your IDE while managing your task queue.",
    icon: "Code2",
  },
  {
    title: "Time Tracking",
    description:
      "Log time on tasks automatically. See how long each coding task takes directly in Todoist.",
    icon: "Clock",
  },
  {
    title: "Team Collaboration",
    description:
      "Share tasks, comment on code, and review changes — all without leaving your development workflow.",
    icon: "Users",
  },
];

export const howItWorks = [
  {
    step: 1,
    title: "Install the Extension",
    description:
      "Add KiloCodist to VS Code, JetBrains, or Neovim. Sign in with your Todoist account to connect.",
  },
  {
    step: 2,
    title: "Select Your Tasks",
    description:
      "Choose any Todoist task from the sidebar. KiloCodist pulls in all the context you need.",
  },
  {
    step: 3,
    title: "Code with AI Assist",
    description:
      "Get intelligent code suggestions based on your task. Let AI handle boilerplate and focus on logic.",
  },
  {
    step: 4,
    title: "Ship Faster",
    description:
      "Complete tasks and mark them done in Todoist automatically. Track progress across your team.",
  },
];

export const testimonials = [
  {
    quote:
      "KiloCodist transformed how our team works. We're shipping 3x faster because coding feels like checking off a todo list.",
    author: "Alex Rivera",
    title: "Senior Engineer",
    company: "Vercel",
    avatar: "AR",
  },
  {
    quote:
      "The AI context awareness is incredible. It understands our codebase better than some junior devs after a week.",
    author: "Jordan Lee",
    title: "Tech Lead",
    company: "Linear",
    avatar: "JL",
  },
  {
    quote:
      "Finally, a tool that bridges the gap between task management and actual development. My productivity doubled.",
    author: "Sam Chen",
    title: "Full Stack Developer",
    company: "Stripe",
    avatar: "SC",
  },
];

export const pricing = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "For individual developers getting started",
    features: [
      "1 Todoist project",
      "VS Code extension",
      "Basic AI suggestions",
      "Community support",
    ],
    cta: "Get Started Free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$19",
    period: "month",
    description: "For power users and freelancers",
    features: [
      "Unlimited projects",
      "All IDE extensions",
      "Advanced AI context",
      "Time tracking",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Team",
    price: "$49",
    period: "month",
    description: "For engineering teams",
    features: [
      "Everything in Pro",
      "Unlimited team members",
      "Team analytics",
      "Shared contexts",
      "SSO & admin controls",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export const faqs = [
  {
    question: "Which IDEs does KiloCodist support?",
    answer:
      "KiloCodist works with VS Code, JetBrains (IntelliJ, WebStorm, PyCharm), and Neovim. More editors coming soon!",
  },
  {
    question: "Is my Todoist data secure?",
    answer:
      "Absolutely. We use read-only access to your Todoist tasks and never store your credentials. All data is encrypted in transit and at rest.",
  },
  {
    question: "Can I use KiloCodist with existing Todoist filters?",
    answer:
      "Yes! KiloCodist syncs with any Todoist filter, view, or saved search. Set up multiple connections to different codebases.",
  },
  {
    question: "How does the AI context work?",
    answer:
      "KiloCodist reads your task description, comments, and linked PRs to understand what needs to be done. It then suggests code changes that fit your codebase style.",
  },
  {
    question: "Is there a self-hosted option?",
    answer:
      "Yes, our Team and Enterprise plans include self-hosted options. Contact sales for custom deployments.",
  },
  {
    question: "Can I try KiloCodist for free?",
    answer:
      "The Free plan is available forever with basic features. Pro has a 14-day free trial with full functionality.",
  },
];

export const logoCloud = [
  "Vercel",
  "Stripe",
  "Linear",
  "Notion",
  "GitHub",
  "Slack",
];

export const footerLinks = {
  product: [
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "Changelog", href: "#" },
    { name: "Roadmap", href: "#" },
  ],
  company: [
    { name: "About", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Contact", href: "#" },
  ],
  resources: [
    { name: "Documentation", href: "#" },
    { name: "API Reference", href: "#" },
    { name: "Community", href: "#" },
    { name: "Status", href: "#" },
  ],
  legal: [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Cookie Policy", href: "#" },
  ],
};

export const socialLinks = [
  { name: "Twitter", href: "#", icon: "Twitter" },
  { name: "GitHub", href: "#", icon: "Github" },
  { name: "LinkedIn", href: "#", icon: "Linkedin" },
];

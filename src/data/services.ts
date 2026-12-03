import {
  BarChart3,
  Bot,
  Building2,
  ClipboardCheck,
  Code2,
  Compass,
  FileSearch,
  FileText,
  Gauge,
  Globe,
  Handshake,
  LayoutTemplate,
  Link2,
  ListChecks,
  MapPin,
  Megaphone,
  MonitorSmartphone,
  MousePointerClick,
  Paintbrush,
  PenLine,
  RefreshCw,
  Rocket,
  Search,
  Settings2,
  Share2,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Target,
  TrendingUp,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { PackageCategory } from "./packages";

export type SubService = { title: string; description: string; icon: LucideIcon };
export type FAQ = { question: string; answer: string };

export type ServiceCategory = {
  id: PackageCategory;
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  intro: string;
  overview: string;
  services: SubService[];
  benefits: { title: string; description: string }[];
  process: { title: string; description: string }[];
  faqs: FAQ[];
  keywords: string[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    href: "/services/digital-marketing",
    title: "Digital Marketing",
    shortTitle: "Marketing",
    icon: Megaphone,
    metaTitle: "Digital Marketing Agency UK | Social Media & Paid Ads",
    metaDescription:
      "Small business digital marketing in the UK: social media management, Facebook & Instagram marketing, Google Ads and lead generation from £49/month.",
    eyebrow: "Digital Marketing Agency UK",
    headline: "Marketing that reaches the right people — and turns attention into enquiries.",
    intro:
      "From consistent social media to carefully managed paid advertising, we plan, create and optimise campaigns that help UK businesses grow their audience and generate qualified leads.",
    overview:
      "Good marketing is not about posting more — it is about saying the right thing to the right audience, consistently, and learning from the results. We combine clear strategy, quality content and data-led optimisation so every pound you invest has a purpose.",
    services: [
      {
        title: "Social Media Marketing",
        description:
          "Strategic content that builds awareness, trust and community across the platforms your customers actually use.",
        icon: Share2,
      },
      {
        title: "Facebook & Instagram Marketing",
        description:
          "Organic and paid Meta campaigns with audience targeting, creative testing and conversion tracking.",
        icon: Users,
      },
      {
        title: "Social Media Management",
        description:
          "Content calendars, scheduling, publishing and monitoring handled for you, every month.",
        icon: ListChecks,
      },
      {
        title: "Paid Advertising Campaigns",
        description:
          "Campaigns planned around clear objectives and budgets, with ongoing optimisation and transparent reporting.",
        icon: MousePointerClick,
      },
      {
        title: "Google Ads Management",
        description:
          "Search, Performance Max and remarketing campaigns built around high-intent keywords and conversion goals.",
        icon: Search,
      },
      {
        title: "Lead Generation",
        description:
          "Landing pages, lead forms and campaigns designed to capture enquiries from genuinely interested prospects.",
        icon: Target,
      },
      {
        title: "Content Marketing",
        description:
          "Helpful posts, articles and visuals that answer customer questions and position you as the expert.",
        icon: PenLine,
      },
      {
        title: "Marketing Strategy",
        description:
          "A practical plan covering audiences, messaging, channels, budgets and the metrics that matter.",
        icon: Compass,
      },
      {
        title: "Business Growth Consulting",
        description:
          "One-to-one guidance to identify growth opportunities and prioritise the activities with the best return.",
        icon: TrendingUp,
      },
      {
        title: "Marketing Campaign Management",
        description:
          "End-to-end planning, launch and monitoring of seasonal promotions, product launches and campaigns.",
        icon: Rocket,
      },
    ],
    benefits: [
      {
        title: "Strategy before posting",
        description: "Every activity is tied to a clear business objective and audience.",
      },
      {
        title: "Transparent budgets",
        description:
          "Management fees and ad spend are kept separate, so you always know where your money goes.",
      },
      {
        title: "Plain-English reporting",
        description: "Monthly reports that explain what happened, why, and what we will do next.",
      },
      {
        title: "No long lock-ins",
        description: "Monthly plans with a simple 30-day notice period after the initial term.",
      },
    ],
    process: [
      { title: "Discover", description: "We learn about your business, customers, competitors and goals." },
      { title: "Plan", description: "We build a channel strategy, content plan and campaign structure." },
      { title: "Launch", description: "Content and campaigns go live with tracking properly configured." },
      { title: "Optimise", description: "We review performance monthly and refine what works." },
    ],
    faqs: [
      {
        question: "Is advertising spend included in your marketing packages?",
        answer:
          "No. Our packages cover management, strategy and creative work. Your advertising budget is paid directly to the platform (for example Meta or Google), so you stay in full control of spend and billing.",
      },
      {
        question: "Which social media platforms do you manage?",
        answer:
          "We typically work with Facebook, Instagram, LinkedIn, TikTok, X and Google Business Profile. We will recommend the platforms that best suit your audience.",
      },
      {
        question: "Can you guarantee a number of leads or sales?",
        answer:
          "No honest agency can guarantee results, because outcomes depend on your market, offer, budget and many external factors. What we do guarantee is professional work, clear reporting and continuous optimisation.",
      },
      {
        question: "Do I need to supply photos and content?",
        answer:
          "Your own photos usually perform best, but we can work with licensed stock imagery and create graphics. Our Premium Marketing package includes content creation.",
      },
    ],
    keywords: [
      "digital marketing agency UK",
      "small business digital marketing",
      "social media management UK",
      "Google Ads management UK",
      "Facebook and Instagram marketing",
    ],
  },
  {
    id: "seo",
    slug: "seo",
    href: "/services/seo",
    title: "SEO Services",
    shortTitle: "SEO",
    icon: Search,
    metaTitle: "SEO Services UK | Local, Technical & E-commerce SEO",
    metaDescription:
      "Ethical SEO services for UK businesses: technical SEO, on-page optimisation, local SEO and Google Business Profile optimisation. Audits from £49.",
    eyebrow: "SEO Services UK",
    headline: "Get found by customers who are already searching for you.",
    intro:
      "We improve the technical health, content and authority of your website so search engines understand it — and customers can find it. Ethical, transparent SEO with no shortcuts.",
    overview:
      "Search engine optimisation is a long-term investment. We focus on the fundamentals that consistently matter: a technically sound website, content that genuinely answers search intent, a strong local presence and a steady, natural growth in authority.",
    services: [
      {
        title: "Technical SEO",
        description:
          "Crawlability, indexing, site structure, Core Web Vitals, schema markup and fixing the errors that hold you back.",
        icon: Settings2,
      },
      {
        title: "On-Page SEO",
        description:
          "Optimised titles, meta descriptions, headings, internal links and content aligned to search intent.",
        icon: FileText,
      },
      {
        title: "Off-Page SEO",
        description:
          "Building brand authority and trust signals beyond your website through ethical outreach and mentions.",
        icon: Globe,
      },
      {
        title: "Local SEO",
        description:
          "Visibility in local search and map results for customers searching in your town or region.",
        icon: MapPin,
      },
      {
        title: "Keyword Research",
        description:
          "Finding the terms your customers really use, balanced by search volume, intent and competition.",
        icon: Search,
      },
      {
        title: "Competitor Analysis",
        description:
          "Understanding what is working for competitors and where the opportunities are for you.",
        icon: BarChart3,
      },
      {
        title: "Website SEO Audits",
        description: "A thorough health check with prioritised, practical recommendations.",
        icon: FileSearch,
      },
      {
        title: "Link Building",
        description:
          "Earning relevant, high-quality links through guideline-compliant methods — never link schemes.",
        icon: Link2,
      },
      {
        title: "Content SEO",
        description:
          "Planning and optimising content that ranks for valuable topics and supports conversions.",
        icon: PenLine,
      },
      {
        title: "Google Business Profile Optimisation",
        description:
          "A complete, accurate and active profile to help you appear in Google Maps and the local pack.",
        icon: Building2,
      },
      {
        title: "E-commerce SEO",
        description:
          "Category, product and technical optimisation for Shopify, WooCommerce and custom stores.",
        icon: ShoppingCart,
      },
      {
        title: "Monthly SEO Management",
        description: "Ongoing optimisation, tracking and reporting to build visibility month on month.",
        icon: ClipboardCheck,
      },
    ],
    benefits: [
      {
        title: "Ethical, guideline-compliant",
        description: "We follow Google's Search Essentials — no risky tactics that could harm your site.",
      },
      {
        title: "Built for the UK market",
        description: "Keyword research and local optimisation focused on UK search behaviour.",
      },
      {
        title: "Clear monthly reporting",
        description: "Rankings, traffic and work completed — explained in plain English.",
      },
      {
        title: "Honest expectations",
        description: "We never guarantee rankings. We show you exactly what we are doing and why.",
      },
    ],
    process: [
      { title: "Audit", description: "We review your website's technical health, content and competitors." },
      { title: "Strategy", description: "We agree target keywords, priorities and a monthly roadmap." },
      { title: "Optimise", description: "We implement technical, on-page and local improvements." },
      { title: "Measure", description: "We track progress, report monthly and refine the plan." },
    ],
    faqs: [
      {
        question: "How long does SEO take to work?",
        answer:
          "Most websites start to see meaningful movement within 3 to 6 months, depending on competition, the site's history and how much work is needed. SEO is a long-term investment rather than an instant fix.",
      },
      {
        question: "Do you guarantee first-page rankings?",
        answer:
          "No. Nobody can guarantee rankings because search engines control their own algorithms. Be cautious of any agency that does. We focus on proven best practice and transparent reporting.",
      },
      {
        question: "What is the difference between SEO Starter and SEO Growth?",
        answer:
          "SEO Starter covers 10 keywords with on-page and basic technical work. SEO Growth doubles the keyword coverage and adds deeper technical SEO, content optimisation and competitor analysis.",
      },
      {
        question: "Do I need access to my website for SEO work?",
        answer:
          "Yes. We will need access to your website's admin area, and ideally Google Search Console, Google Analytics and your Google Business Profile. We can help you set these up if needed.",
      },
    ],
    keywords: [
      "SEO services UK",
      "local SEO services",
      "technical SEO",
      "Google Business Profile optimisation",
      "e-commerce SEO UK",
    ],
  },
  {
    id: "website-development",
    slug: "website-development",
    href: "/services/website-development",
    title: "Website Development",
    shortTitle: "Websites",
    icon: Code2,
    metaTitle: "Website Development UK | Professional Website Design",
    metaDescription:
      "Professional website design and development in the UK: WordPress, Shopify and custom websites that are fast, responsive and SEO-ready. From £149.",
    eyebrow: "Website Development UK",
    headline: "Fast, beautiful websites built to win customers.",
    intro:
      "We design and build modern, responsive websites and online stores that load quickly, look professional on every device and are structured for search engines from day one.",
    overview:
      "Your website is often the first impression a customer has of your business. We combine thoughtful UX, clean design and solid engineering to create sites that are easy to use, easy to manage and built to convert visitors into enquiries and sales.",
    services: [
      {
        title: "Business Website Development",
        description: "Professional websites that present your business clearly and generate enquiries.",
        icon: Building2,
      },
      {
        title: "WordPress Website Development",
        description: "Flexible, easy-to-manage WordPress sites with clean, lightweight themes.",
        icon: LayoutTemplate,
      },
      {
        title: "Shopify Store Development",
        description: "Shopify stores configured for UK payments, shipping and conversion.",
        icon: ShoppingBag,
      },
      {
        title: "E-commerce Website Development",
        description: "Online stores with product management, secure checkout and order workflows.",
        icon: ShoppingCart,
      },
      {
        title: "Custom Website Development",
        description: "Bespoke websites and web apps built with modern frameworks such as Next.js and React.",
        icon: Code2,
      },
      {
        title: "Landing Page Development",
        description: "Focused, fast-loading pages built to convert campaign traffic into leads.",
        icon: Target,
      },
      {
        title: "Website Redesign",
        description: "Modernising outdated websites while protecting existing SEO value.",
        icon: Paintbrush,
      },
      {
        title: "Website Maintenance",
        description: "Updates, backups, monitoring and small changes so your site stays healthy.",
        icon: Wrench,
      },
      {
        title: "Responsive Website Design",
        description: "Layouts that work beautifully on phones, tablets, laptops and large screens.",
        icon: MonitorSmartphone,
      },
      {
        title: "Website Speed Optimisation",
        description: "Faster load times and better Core Web Vitals for users and search engines.",
        icon: Gauge,
      },
      {
        title: "Website Security & Performance",
        description: "SSL, hardening, updates and performance tuning to keep your site secure and reliable.",
        icon: ShieldCheck,
      },
    ],
    benefits: [
      {
        title: "Fixed, transparent pricing",
        description: "Clear project fees agreed in writing before any work starts.",
      },
      {
        title: "Mobile-first and fast",
        description: "Built for performance and Core Web Vitals on every device.",
      },
      {
        title: "SEO-ready from launch",
        description: "Clean structure, metadata and best practice built in from day one.",
      },
      {
        title: "You own your website",
        description: "Once paid in full, the website and content are yours.",
      },
    ],
    process: [
      { title: "Brief", description: "We agree goals, pages, features, content and timeline." },
      { title: "Design", description: "We create the look and user journey for your approval." },
      { title: "Build", description: "We develop, populate and test across devices and browsers." },
      { title: "Launch", description: "We go live, hand over and provide post-launch support." },
    ],
    faqs: [
      {
        question: "Are hosting and domain names included?",
        answer:
          "No. Hosting and domain registration are paid separately so that they are registered in your name and you keep full ownership. We are happy to recommend providers and set everything up for you.",
      },
      {
        question: "How long does a website take to build?",
        answer:
          "A landing page usually takes 5–7 working days and a starter website 10–14 working days once we have your content. Larger and custom projects follow the timeline in your proposal.",
      },
      {
        question: "Will I be able to update my website myself?",
        answer:
          "Yes. WordPress and Shopify websites include a simple handover so you can update content, products and images yourself.",
      },
      {
        question: "Do you redesign existing websites?",
        answer:
          "Yes. We can modernise your current website while carefully preserving URLs and SEO value, with redirects where needed.",
      },
    ],
    keywords: [
      "website development UK",
      "professional website design UK",
      "Shopify website development UK",
      "WordPress website development",
      "small business website design",
    ],
  },
];

export function getServiceCategory(slug: string) {
  return serviceCategories.find((c) => c.slug === slug);
}

export const whyChoose = [
  {
    title: "Three disciplines, one team",
    description:
      "Marketing, SEO and web development under one roof, so your strategy is joined up rather than fragmented across suppliers.",
    icon: Handshake,
  },
  {
    title: "Transparent UK pricing",
    description:
      "Clear packages in GBP with deliverables, timelines and exclusions spelled out. No hidden fees, no surprises.",
    icon: ClipboardCheck,
  },
  {
    title: "Honest, ethical approach",
    description:
      "We never promise guaranteed rankings or sales. We set realistic expectations and report openly on progress.",
    icon: ShieldCheck,
  },
  {
    title: "Modern technology",
    description:
      "Fast, secure, mobile-first websites and data-led marketing using current tools and best practice.",
    icon: Bot,
  },
  {
    title: "Focused on growth",
    description:
      "Every recommendation is tied to your business goals — more visibility, more enquiries, more customers.",
    icon: TrendingUp,
  },
  {
    title: "Responsive communication",
    description:
      "Direct access to the people doing the work, with replies to enquiries within one working day.",
    icon: RefreshCw,
  },
];

export const workingProcess = [
  {
    title: "Free consultation",
    description:
      "Tell us about your business and goals. We listen, ask the right questions and identify opportunities.",
  },
  {
    title: "Clear proposal",
    description:
      "You receive a written plan with recommended services, deliverables, timeline and a fixed price.",
  },
  {
    title: "Build & launch",
    description:
      "We get to work — designing, building, optimising and launching with regular updates along the way.",
  },
  {
    title: "Report & grow",
    description:
      "We measure results, report in plain English and keep refining to help your business grow.",
  },
];

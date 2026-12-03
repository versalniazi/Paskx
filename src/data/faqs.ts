import type { FAQ } from "./services";

export const faqGroups: { title: string; id: string; faqs: FAQ[] }[] = [
  {
    title: "Getting started",
    id: "getting-started",
    faqs: [
      {
        question: "Who do you work with?",
        answer:
          "We work with UK-based small businesses, startups, entrepreneurs, sole traders and e-commerce brands that want a professional online presence and steady, sustainable growth.",
      },
      {
        question: "Is the first consultation really free?",
        answer:
          "Yes. The initial consultation is free and without obligation. We will discuss your goals, look at your current online presence and recommend the most suitable next steps.",
      },
      {
        question: "How do I get started?",
        answer:
          "Choose a package and click “Get Started”, request a free quote, or contact us by email. We will reply within one working day to arrange a short call and confirm your requirements in writing.",
      },
      {
        question: "Do you work with businesses outside the UK?",
        answer:
          "Our services are designed for the UK market and we price in GBP, but we are happy to discuss projects for businesses elsewhere. Please get in touch with your requirements.",
      },
    ],
  },
  {
    title: "Pricing & payments",
    id: "pricing",
    faqs: [
      {
        question: "Are your prices fixed?",
        answer:
          "Our published package prices are fixed for the stated deliverables. If your project needs something outside a package, we will provide a written custom quote before any work begins.",
      },
      {
        question: "What is not included in the package prices?",
        answer:
          "Hosting, domain registration, premium software or plugin licences, advertising spend and third-party subscriptions (such as your Shopify plan) are not included and are paid directly by you.",
      },
      {
        question: "How do payments work?",
        answer:
          "Monthly packages are billed in advance each month. One-time website projects are usually split into a 50% deposit to start and 50% on completion before launch. Larger projects can be staged.",
      },
      {
        question: "Is there a minimum contract for monthly packages?",
        answer:
          "Monthly marketing and SEO packages have a minimum initial term of 3 months, because results take time to build. After that, they continue month to month with 30 days' written notice to cancel.",
      },
      {
        question: "Do your prices include VAT?",
        answer:
          "Prices are shown in GBP. If VAT applies, it will be clearly shown on your quote and invoice before you commit.",
      },
    ],
  },
  {
    title: "Results & reporting",
    id: "results",
    faqs: [
      {
        question: "Do you guarantee rankings, leads or sales?",
        answer:
          "No. Results depend on your market, competition, budget, offer and factors outside anyone's control, such as search engine algorithms. We guarantee professional work, honest advice and transparent reporting — never specific outcomes.",
      },
      {
        question: "How will I know what you are doing each month?",
        answer:
          "Every monthly package includes a written report that covers the work completed, key performance metrics and our plan for the next month.",
      },
      {
        question: "Who owns the accounts and content?",
        answer:
          "You do. Ad accounts, analytics, social profiles and Google Business Profile should be owned by your business, with us added as a manager. Website files and content are yours once paid in full.",
      },
    ],
  },
  {
    title: "Websites",
    id: "websites",
    faqs: [
      {
        question: "Which platforms do you build on?",
        answer:
          "We build on WordPress, Shopify and modern frameworks such as Next.js and React. We will recommend the right platform based on your goals, budget and how you want to manage the site.",
      },
      {
        question: "Can you help with hosting and domains?",
        answer:
          "Yes. Although hosting and domains are not included in our prices, we can recommend reliable providers and set everything up in your name.",
      },
      {
        question: "Do you offer website maintenance?",
        answer:
          "Yes. We offer maintenance covering updates, backups, security monitoring and small content changes. Ask us for a quote based on your website.",
      },
    ],
  },
];

export const homeFaqs: FAQ[] = [
  faqGroups[0].faqs[1],
  faqGroups[1].faqs[1],
  faqGroups[2].faqs[0],
  faqGroups[1].faqs[3],
  faqGroups[3].faqs[0],
];

import { IExperience } from '@/types';

export const MY_EXPERIENCE: IExperience[] = [
    {
        title: 'Shopify Developer',
        company: 'NUT Botanicals',
        duration: 'Feb 2026 – Present',
        description: [
            'Sole developer of the in-house Shopify app suite for an Egyptian skincare brand with a mobile-first English/Arabic store. The apps replace paid apps; I design, build, test, document and deploy each one',
            'Promo Manager: scheduled campaigns (Buy X Get Y, tiered offers, gift picker, flash sales) with a price engine that snapshots and safely restores prices; ran the store’s Q4 2026 campaigns',
            '“Create Your Own Routine” bundles: Liquid builder section, Node/Express draft-order backend and a cart-discount Shopify Function that discounts only complete bundles',
            'Risk Manager for repeat returners, LocaleMaster Arabic/English translation app (439 test cases) and Checkout Guard (MVP) built on three Shopify Functions',
            'Theme (Liquid OS 2.0): raised mobile PageSpeed from 30 to over 80 by fixing storefront errors and replacing apps with native code',
            'Suite totals, including my own Commerce AI pilot: 357 commits, ~919 test cases, 7 extensions, 4 Shopify Functions',
        ],
    },
    {
        title: 'Freelance Developer',
        company: 'Self-employed · Remote',
        duration: 'Jul 2025 – Present',
        description: [
            'Shopify, full-stack and frontend work for clients in the Netherlands and Egypt, owning each project from briefing to deployment',
            'MOOD Hair Care (moodmee.nl): customised the Shopify theme with 38 custom theme files (hair quiz, routine builder, salon map, B2B salon portal), verified with Playwright visual QA (40/40 checks)',
            'Plus Tensions CRM: production CRM for a Dutch B2B distributor (Next.js 15, TypeScript, PostgreSQL) with n8n + LLM invoice intake, human approval and Mollie payment links; 1,017 tests, GitHub Actions CI, Docker',
            'plustensions.nl (WooCommerce) and innovatisworld.nl (Wix): developed and modified the live shops, including campaign landing pages and a free-gift cart upsell',
            'Also for clients: a role-based CRM for a Dutch hair salon and the Era of Legends launch site',
        ],
    },
    {
        title: 'Frontend Developer Intern',
        company: 'Mega Dev',
        duration: 'Jul 2024 – Dec 2024',
        description: [
            'Built a 4+ page admin dashboard for a pharmaceutical e-commerce platform using React.js, TypeScript, and Tailwind CSS, delivering all screens on schedule within a cross-functional Agile team',
            'Integrated 10+ REST API endpoints via Axios; optimized server state with React Query and Redux Toolkit, measurably reducing redundant network requests',
            'Designed and maintained a reusable Tailwind CSS component library, reducing duplicated UI code and accelerating feature delivery across the team',
        ],
    },
];

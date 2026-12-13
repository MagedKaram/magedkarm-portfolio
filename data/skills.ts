import { ISkillItem } from '@/types';

export const MY_STACK: Record<string, ISkillItem[]> = {
    shopify: [
        { name: 'Shopify Apps', icon: '/logo/shopify.svg' },
        { name: 'Shopify Functions', icon: '/logo/functions.svg' },
        { name: 'Liquid', icon: '/logo/liquid.svg' },
        { name: 'GraphQL', icon: '/logo/graphql.svg' },
    ],
    languages: [
        { name: 'TypeScript', icon: '/logo/ts.png' },
        { name: 'JavaScript', icon: '/logo/js.png' },
        { name: 'HTML5', icon: '/logo/html.svg' },
        { name: 'CSS3', icon: '/logo/css.svg' },
        { name: 'SQL', icon: '/logo/sql.svg' },
    ],
    frameworks: [
        { name: 'React.js', icon: '/logo/react.png' },
        { name: 'Next.js', icon: '/logo/next.png' },
        { name: 'Tailwind CSS', icon: '/logo/tailwind.png' },
        { name: 'Redux Toolkit', icon: '/logo/redux.png' },
        { name: 'React Query', icon: '/logo/react-query.svg' },
        { name: 'Framer Motion', icon: '/logo/framer-motion.png' },
        { name: 'Axios', icon: '/logo/axios.svg' },
    ],
    backend: [
        { name: 'Node.js', icon: '/logo/node.png' },
        { name: 'PostgreSQL', icon: '/logo/postgreSQL.png' },
        { name: 'Prisma', icon: '/logo/prisma.png' },
        { name: 'Supabase', icon: '/logo/supabase.svg' },
        { name: 'Docker', icon: '/logo/docker.svg' },
        { name: 'n8n', icon: '/logo/n8n.svg' },
    ],
    tools: [
        { name: 'Git', icon: '/logo/git.png' },
        { name: 'GitHub', icon: '/logo/github.png' },
        { name: 'Playwright', icon: '/logo/playwright.svg' },
        { name: 'Vite', icon: '/logo/vite.svg' },
        { name: 'Figma', icon: '/logo/figma.svg' },
        { name: 'ESLint', icon: '/logo/eslint.svg' },
    ],
};

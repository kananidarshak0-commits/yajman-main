import type { Config } from 'tailwindcss';

const config: Config = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                temple: {
                    primary: '#ef235c',
                    'primary-dark': '#d11d4d',
                    secondary: '#8B0000',
                    'secondary-dark': '#6B0000',
                    gold: '#FFD700',
                    'gold-dark': '#DAA520',
                    cream: '#f8fafc',
                    'cream-light': '#ffffff',
                    brown: '#1e293b',
                    'brown-light': '#64748b',
                },
                background: '#f8fafc',
                foreground: '#0f172a',
            },
            fontFamily: {
                heading: ['var(--font-poppins)', 'sans-serif'],
                body: ['var(--font-open-sans)', 'sans-serif'],
                decorative: ['var(--font-cinzel)', 'serif'],
            },
        },
    },
    plugins: [],
};

export default config;

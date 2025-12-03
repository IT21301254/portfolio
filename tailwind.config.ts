import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#6366f1',
                    light: '#818cf8',
                    dark: '#4f46e5',
                },
                accent: {
                    DEFAULT: '#a78bfa',
                    bright: '#c4b5fd',
                },
                'bg-primary': '#0f0b1f',
                'bg-secondary': '#1a1333',
                'bg-tertiary': '#251d42',
                'text-primary': '#f8fafc',
                'text-secondary': '#cbd5e1',
                'text-muted': '#94a3b8',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                heading: ['Space Grotesk', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
};

export default config;

import containerQueries from '@tailwindcss/container-queries';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#5048e5",
                "primary-hover": "#4338ca",
                "background-light": "#f6f6f8",
                "background-dark": "#121212", 
                "card-light": "#ffffff",
                "card-dark": "#1e1e1e",
                "text-main": "#111827",
                "text-main-dark": "#f9fafb",
                "text-secondary": "#6b7280",
                "text-secondary-dark": "#9ca3af",
            },
            fontFamily: {
                "display": ["Inter", "sans-serif"]
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
        },
    },
    plugins: [
        containerQueries,
    ],
}

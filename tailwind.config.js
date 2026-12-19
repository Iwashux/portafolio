/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./*.html", "./js/**/*.js"],
    theme: {
        extend: {
            fontFamily: { sans: ["Montserrat", "sans-serif"] },
            colors: {
                brand: {
                    light: "#d8b4fe",
                    DEFAULT: "#a855f7",
                    dark: "#7e22ce",
                    bg: "#0f172a",
                    card: "#1e293b",
                },
            },
        },
    },
    plugins: [],
};

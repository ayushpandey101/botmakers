export default {
    content: [
        "./index.html",
        "./src/**/*.{ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#F55D57",
                secondary: "#F2C94C",
                dark: "#080808",
                card: "#141414",
            },
            fontFamily: {
                orbitron: ["Quantico", "sans-serif"],
                sans: ["Urbanist", "sans-serif"],
                serif: ["'Bodoni Moda'", "serif"],
            },
            backgroundImage: {
                heroGradient:
                    "linear-gradient(90deg,#000 15%,rgba(0,0,0,.4) 60%,transparent)",
            },
        },
    },
};
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          25: "#fbfcff",
          50: "#eef4ff",
          100: "#dce8ff",
          300: "#7da6ed",
          500: "#002469",
          700: "#001943",
          900: "#000000"
        }
      },
      boxShadow: {
        soft: "0 24px 70px rgba(0, 36, 105, .14)",
        dark: "0 30px 90px rgba(0,0,0,.28)"
      },
      backgroundImage: {
        "navy-radial": "radial-gradient(circle at top left, rgba(125,166,237,.28), transparent 30%), linear-gradient(135deg, #000000 0%, #001943 48%, #002469 100%)"
      }
    }
  },
  plugins: []
};

export default config;

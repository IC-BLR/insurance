import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
 // optional: remove if you don't use Tailwind

export default defineConfig({
  plugins: [
    react(),
    // tailwindcss(), // uncomment if using Tailwind and installed
  ],

  // Allow Vite dev server to serve files that are outside the project root
  server: {
    fs: {
      allow: [
        // repo root (optional) - adjust if your repo layout differs
        path.resolve(__dirname, ".."),

        // idp frontend source so imports like "@idp-src/..." work
        path.resolve(__dirname, "..", "external", "idp", "frontend", "src"),

        // idp public assets (images/static)
        path.resolve(__dirname, "..", "external", "idp", "frontend", "public"),
      ],
    },
  },

  resolve: {
    alias: {
      // Make imports from idp convenient. E.g. import { Button } from "@idp-components/Button";
      "@idp-pages": path.resolve(__dirname, "..", "external", "idp", "frontend", "src", "pages"),
      "@idp-src": path.resolve(__dirname, "..", "external", "idp", "frontend", "src"),
      "@idp-components": path.resolve(__dirname, "..", "external", "idp", "frontend", "src", "components"),
      "@idp-assets": path.resolve(__dirname, "..", "external", "idp", "frontend", "src", "assets"),
      "@idp-utils": path.resolve(__dirname, "..", "external", "idp", "frontend", "src", "utils"),
      "@idp-public": path.resolve(__dirname, "..", "external", "idp", "frontend", "public"),

      // Force using the app's react to avoid duplicate React instances
      react: path.resolve(__dirname, "node_modules", "react"),
      "react-dom": path.resolve(__dirname, "node_modules", "react-dom"),
    },
  },

  // define global constants (safe empty process.env for libs relying on it)
  define: {
    "process.env": {},
  },

  // speed up dependency pre-bundling and set esbuild options
  optimizeDeps: {
    include: ["lucide-react"], // add any idp libs that need pre-bundling
    esbuildOptions: {
      loader: {
        ".js": "jsx", // treat .js as jsx for imported component files if needed
      },
    },
  },
});

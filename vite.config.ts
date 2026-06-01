import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from "path";
import svgr from "vite-plugin-svgr";

// list your services here
const microservicePrefixes = [
  'portal-base',
  'b2b-user',
  'portal-user',
  'third-party',
  'b2b-product'
  // add more if needed
];

export default defineConfig({
  plugins: [
    react(),
    svgr({
      include: "**/*.svg?react",
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  server: {
    host: true,
    port: 5173,

    proxy: Object.fromEntries(
      microservicePrefixes.map(prefix => [
        `/${prefix}`,
        {
          target: 'http://10.178.228.141:8761/pi-third',
          changeOrigin: true,
          secure: false,
        }
      ])
    ),
  },
})
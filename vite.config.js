import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

export default defineConfig({
  build: {
    minify: "terser",
    write: true,
    cssCodeSplit: true,
    cssMinify: "lightningcss",
  },
  plugins: [viteSingleFile()],
});

import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// WIP
/** @typedef IBOptions
 * @type {object}
 * @property {string} input
 * @property {string[] | string } include
 * */

/** @type {import('vite').Plugin}*/
// WIP
// TODO: implement binary file injection
// function injectBinaryToHtml() {
//   return {
//     name: "inject-inline-html",
//     transformIndexHtml(html, ctx) {},
//   };
// }

export default defineConfig({
  build: {
    minify: "terser",
    write: true,
    cssCodeSplit: true,
    cssMinify: "lightningcss",
  },
  plugins: [viteSingleFile()],
});

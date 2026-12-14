import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";

// Serve /about-andal from static hosts by emitting a copy of the app shell.
function aboutAndalRoute() {
  let outDir;
  return {
    name: "about-andal-route",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      mkdirSync(resolve(outDir, "about-andal"), { recursive: true });
      copyFileSync(
        resolve(outDir, "index.html"),
        resolve(outDir, "about-andal", "index.html"),
      );
      copyFileSync(resolve(outDir, "index.html"), resolve(outDir, "404.html"));
    },
  };
}

export default defineConfig({
  plugins: [aboutAndalRoute()],
});

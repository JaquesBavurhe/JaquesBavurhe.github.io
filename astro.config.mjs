// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

import react from "@astrojs/react";

const [githubOwner, githubRepository] = (process.env.GITHUB_REPOSITORY ?? "").split("/");
const isGitHubProjectPage = Boolean(githubOwner && githubRepository && !githubRepository.endsWith(".github.io"));

// https://astro.build/config
export default defineConfig({
  ...(githubOwner ? { site: `https://${githubOwner}.github.io` } : {}),
  base: isGitHubProjectPage ? `/${githubRepository}` : "/",
  integrations: [tailwind(), react()],
  vite: {
    resolve: {
      alias: {
        "@": "/src",
        "@components": "/src/components",
      },
    },
  },
  output: "static",
  build: {
    inlineStylesheets: "auto",
  },
  server: {
    host: true,
    port: 4321,
  },
});

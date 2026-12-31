import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { rehypeBaseUrl } from "./src/lib/rehype-base-url.mjs";
import { rehypeLazyImages } from "./src/lib/rehype-lazy-images.mjs";

const isPreviewBuild = process.env.PREVIEW_BUILD === 'true';

const basePath = isPreviewBuild ? '/personal-site/preview/' : '/';

export default defineConfig({
  site: 'https://harrisonkaminsky.com',
  base: basePath,
  // Keep the spaces between inline elements, such as "work / projects"
  compressHTML: true,
  markdown: {
    // The default processor doesn't support rehype plugins
    processor: unified({
      rehypePlugins: [rehypeLazyImages, [rehypeBaseUrl, { base: basePath }]],
    }),
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/projects/'),
    }),
  ],
  vite: {
    build: {
      // Keep the CSS prefixes that older browsers need, such as Safari 17
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    },
  },
});

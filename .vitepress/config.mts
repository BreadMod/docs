import { defineConfig } from 'vitepress'
import { withSidebar } from 'vitepress-sidebar'
import browserslistToEsbuild from 'browserslist-to-esbuild';
import { scratchblocksPlugin } from './plugins/scratchblocks';

// https://vitepress.dev/reference/site-config
export default withSidebar(defineConfig({
  srcDir: "docs",
  
  title: "BreadMod Documentation",
  description: "The official documentation for BreadMod.",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Examples', link: '/markdown-examples' }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/BreadMod' },
      { icon: 'lucide:globe', link: 'https://breadmod.devstuf.dev' }
    ]
  },

  vite: {
    build: {
      target: browserslistToEsbuild()
    }
  },
  lastUpdated: true,
  
  sitemap: {
    hostname: 'https://docs.breadmod.devstuf.dev'
  },

  markdown: {
    config: (md) => {
      md.use(scratchblocksPlugin, { scale: 0.75 })
    },
  },

  ignoreDeadLinks: true,
  cleanUrls: true,
}), {
  documentRootPath: 'docs',
  useTitleFromFileHeading: true,
  hyphenToSpace: true,
  underscoreToSpace: true,
  includeFolderIndexFile: true,
  capitalizeEachWords: true,
});

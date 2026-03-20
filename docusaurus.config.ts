import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'RunLLM Documentation',
  tagline: 'The AI SRE that plays offense',
  favicon: 'img/runllm.png',

  // Set the production url of your site here
  url: 'https://docs.runllm.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'runllm', // Usually your GitHub org/user name.
  projectName: 'docs', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  trailingSlash: true,

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      disableSwitch: true,
    },
    navbar: {
      title: 'RunLLM',
      logo: {
        alt: 'RunLLM Logo',
        src: 'img/runllm-blue.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {
          href: 'https://runllm.com',
          label: 'Home',
          position: 'right',
        },
        {
          href: "https://app.runllm.com",
          label: "Sign Up",
          position: 'right',
        },
        {
          href: "https://app.runllm.com",
          label: "Log In",
          position: 'right',
          className: 'button button--secondary'
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Social Media',
          items: [
            {
              label: 'X (Twitter)',
              href: 'https://x.com/runllm',
            },
            {
              label: 'LinkedIn',
              href: 'https://www.linkedin.com/company/runllm',
            },
            {
              label: 'YouTube',
              href: "https://www.youtube.com/@RunLLM"
            }
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'Home',
              to: 'https://runllm.com',
            },
            {
              label: "Case Studies (coming soon!)",
              to: "#"
            },
            {
              label: 'Blog',
              to: 'https://runllm.com/blog',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Aqueduct, Inc (d/b/a RunLLM).`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
  clientModules: [
    require.resolve('./src/clientModules/scrollSpy.js'),
  ],

  scripts: [
    {
      id: "runllm-widget-script",
      type: "module",
      src: "https://widget.runllm.com",
      "runllm-name": "RunLLM",
      "runllm-assistant-id": "364",
      "runllm-position": "BOTTOM_RIGHT",
      "runllm-keyboard-shortcut": "Mod+j",
      "runllm-preset": "docusaurus",
      async: true,
    },
  ],


};

export default config;

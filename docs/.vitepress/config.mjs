import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Grimoire',
  description: 'Self-hosted tabletop library manager for role-playing games and wargames - documentation',
  ignoreDeadLinks: [/^http:\/\/localhost/],

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
  ],

  themeConfig: {
    logo: '/logo.png',
    siteTitle: 'Grimoire',

    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Configuration', link: '/configuration/env-vars' },
      { text: 'Deployment', link: '/deployment/docker-compose' },
      { text: 'Compose Generator', link: '/compose-generator' },
      { text: 'API', link: '/api' },
      { text: 'FAQ', link: '/faq' },
      { text: 'GitHub', link: 'https://github.com/hunter-read/grimoire' },
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Introduction', link: '/guide/introduction' },
            { text: 'Quick Start', link: '/guide/getting-started' },
            { text: 'Docker Install Guide', link: '/guide/docker-install' },
            { text: 'Finding Your Way Around Settings', link: '/guide/settings' },
            { text: 'Library Structure', link: '/guide/library-structure' },
            { text: 'Tags', link: '/guide/tags' },
            { text: 'OPF Metadata', link: '/guide/opf-metadata' },
            { text: 'Filename Rules', link: '/guide/filename-rules' },
          ],
        },
        {
          text: 'Features',
          items: [
            { text: 'Reader', link: '/guide/reader' },
            { text: 'Search', link: '/guide/search' },
            { text: 'Browsing Large Libraries', link: '/guide/browsing' },
            { text: 'Versions', link: '/guide/versions' },
            { text: 'OCR (Scanned Books)', link: '/guide/ocr' },
            { text: 'Audio Library', link: '/guide/audio' },
            { text: '3D Models', link: '/guide/models' },
            { text: 'Token Editor', link: '/guide/token-editor' },
            { text: 'VTT Editor', link: '/guide/vtt-editor' },
            { text: 'Share Links', link: '/guide/sharing' },
            { text: 'OTFBM & Avrae', link: '/guide/otfbm' },
            { text: 'Campaigns', link: '/guide/campaigns' },
            { text: 'GM Screen', link: '/guide/gm-screen' },
            { text: 'Characters', link: '/guide/characters' },
            { text: 'Compendium', link: '/guide/compendium' },
            { text: 'Armies & Leagues', link: '/guide/armies' },
            { text: 'Grimoire Codex DB', link: '/guide/codex' },
            { text: 'Community Add-ons', link: '/guide/addons' },
            { text: 'Community Projects', link: '/guide/community-projects' },
            { text: 'OPDS', link: '/guide/opds' },
            { text: 'MCP (AI Assistants)', link: '/guide/mcp' },
            { text: 'Homepage Widget', link: '/guide/homepage' },
            { text: 'User Roles', link: '/guide/user-roles' },
          ],
        },
        {
          text: 'Authentication',
          items: [
            { text: 'OpenID Connect', link: '/guide/oidc' },
            { text: 'Authentik Setup', link: '/guide/oidc-authentik' },
            { text: 'Pocket ID Setup', link: '/guide/oidc-pocketid' },
            { text: 'Guest Access', link: '/guide/guest-access' },
          ],
        },
      ],
      '/configuration/': [
        {
          text: 'Configuration',
          items: [
            { text: 'Environment Variables', link: '/configuration/env-vars' },
            { text: 'Volumes', link: '/configuration/volumes' },
            { text: 'Pre-seeding Users', link: '/configuration/users' },
            { text: 'Backups', link: '/configuration/backups' },
            { text: 'PostgreSQL', link: '/configuration/postgresql' },
            { text: 'Performance', link: '/configuration/performance' },
            { text: 'Security', link: '/configuration/security' },
          ],
        },
      ],
      '/deployment/': [
        {
          text: 'Deployment',
          items: [
            { text: 'Docker Compose', link: '/deployment/docker-compose' },
            { text: 'File Management', link: '/deployment/file-management' },
            { text: 'Reverse Proxy', link: '/deployment/reverse-proxy' },
            { text: 'Updating', link: '/deployment/updating' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/hunter-read/grimoire' },
      { icon: 'docker', link: 'https://hub.docker.com/r/hunterreadca/grimoire' },
    ],

    search: {
      provider: 'local',
    },

    footer: {
      message: 'Released under the GNU GPL v3.0 License.',
      copyright: 'Grimoire - Self-Hosted Tabletop Library Manager',
    },

    editLink: {
      pattern: 'https://github.com/hunter-read/grimoire/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },
  },
})

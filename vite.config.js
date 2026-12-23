import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { profile, social, seo, education } from './src/data/portfolioData.js'

/** Writes the page title and SEO metadata into index.html from portfolioData.js. */
function seoTags() {
  const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' })
  const absolute = (path) => (seo.siteUrl ? new URL(path, seo.siteUrl).href : '')
  return {
    name: 'portfolio-seo',
    transformIndexHtml() {
      const person = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: profile.name,
        jobTitle: profile.title,
        email: `mailto:${profile.email}`,
        alumniOf: education[0]?.institution,
        sameAs: [social.github, social.linkedin].filter(Boolean),
      }
      return [
        { tag: 'title', children: seo.title, injectTo: 'head' },
        meta({ name: 'description', content: seo.description }),
        meta({ name: 'author', content: profile.name }),
        meta({ property: 'og:type', content: 'website' }),
        meta({ property: 'og:title', content: seo.title }),
        meta({ property: 'og:description', content: seo.description }),
        meta({ name: 'twitter:card', content: 'summary' }),
        ...(seo.siteUrl
          ? [
              meta({ property: 'og:url', content: seo.siteUrl }),
              meta({ property: 'og:image', content: absolute(profile.photo) }),
              { tag: 'link', attrs: { rel: 'canonical', href: seo.siteUrl }, injectTo: 'head' },
            ]
          : []),
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(person).replace(/</g, '\\u003c'),
          injectTo: 'head',
        },
      ]
    },
  }
}

export default defineConfig({
  plugins: [react(), seoTags()],
  // MUI and React make a single ~530 kB bundle (about 170 kB gzipped), which is fine here.
  build: { chunkSizeWarningLimit: 650 },
})

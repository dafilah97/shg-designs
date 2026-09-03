import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/sesigo-seo/dashboard/', '/sesigo-seo/login', '/sesigo-seo/signup', '/api/'],
    },
    sitemap: 'https://sesigohivegroup.co.bw/sitemap.xml',
  }
}

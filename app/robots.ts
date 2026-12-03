import type { MetadataRoute } from 'next';

// AI-crawlers staan expliciet toegelaten (besluit Samuel 2026-12-03): wie ons wil citeren, mag ons lezen.
const AI_CRAWLERS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Claude-SearchBot', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: '/' })),
      { userAgent: '*', allow: '/' },
    ],
    sitemap: 'https://groeimaten.com/sitemap.xml',
  };
}

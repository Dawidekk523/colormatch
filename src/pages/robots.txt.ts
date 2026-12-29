import type { APIRoute } from 'astro';

/**
 * Everyone may crawl everything. The AI crawlers are also named one by one:
 * some of them only act on a group that names them, and answer engines are
 * where people increasingly ask which color-analysis tool to use.
 */
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Perplexity-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'Google-Extended',
  'Applebot-Extended',
];

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL('sitemap.xml', site).href;
  const groups = ['*', ...AI_CRAWLERS].map((agent) => `User-agent: ${agent}\nAllow: /\n`).join('\n');
  const llms = new URL('llms.txt', site).href;
  return new Response(`# AI/LLM documentation: ${llms}\n\n${groups}\nSitemap: ${sitemap}\n`, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
};

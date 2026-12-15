/**
 * /llms.txt — a plain-text guide to the site for AI assistants
 * (https://llmstxt.org). Generated from the same data as the pages.
 */
import type { APIRoute } from 'astro';
import { SITE, PERSON, SOCIAL } from '../config';
import { EXPERIENCE } from '../data/experience';
import { getPosts, postPath } from '../lib/posts';

const u = (path: string) => `${SITE.url}${path}`;

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const roles = EXPERIENCE.filter((r) => !r.title.startsWith('['));
  const lines = [
    `# ${PERSON.name}`,
    '',
    `> ${PERSON.jobTitle} at ${PERSON.employer.name}. Works across AWS, Microsoft 365 / Azure, and VMware;`,
    '> writes about homelab and self-hosting.',
    '',
    `- Résumé: ${PERSON.resume}`,
    ...SOCIAL.filter((s) => s.icon !== 'rss').map((s) => `- ${s.label}: ${s.href}`),
    '',
    '## Pages',
    '',
    `- [About](${u('/about')}): background, current role, and what he cares about in infrastructure work.`,
    `- [Experience](${u('/experience')}): work history.`,
    `- [Projects](${u('/projects')}): homelab and this site.`,
    `- [Blog](${u('/posts')}): posts ([RSS](${u('/index.xml')})).`,
    '',
    '## Posts',
    '',
    ...posts.map((p) => `- [${p.data.title}](${u(postPath(p))})${p.data.description ? `: ${p.data.description}` : ''}`),
    '',
    '## Experience',
    '',
    ...roles.map((r) => `- ${r.title}, ${r.company} (${r.dates})`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

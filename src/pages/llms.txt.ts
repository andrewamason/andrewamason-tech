/**
 * /llms.txt — a plain-text guide to the site for AI assistants
 * (https://llmstxt.org). Generated from the same data as the pages.
 */
import type { APIRoute } from 'astro';
import { SITE, PERSON, SOCIAL } from '../config';
import { getPosts, postPath } from '../lib/posts';
import { EXPERIENCE, EDUCATION } from '../data/resume';

const u = (path: string) => `${SITE.url}${path}`;

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const lines = [
    `# ${PERSON.name}`,
    '',
    `> ${PERSON.jobTitle} at ${PERSON.employer.name}. More than a decade building, running, and improving enterprise`,
    '> server environments; writes about infrastructure and homelab / self-hosting.',
    '',
    `- Résumé: ${u(PERSON.resume)}`,
    ...SOCIAL.filter((s) => s.icon !== 'rss').map((s) => `- ${s.label}: ${s.href}`),
    '',
    '## Pages',
    '',
    `- [About](${u('/about')}): background and areas of focus.`,
    `- [Résumé](${u('/resume')}): experience, projects, skills, recognition, education.`,
    `- [Blog](${u('/posts')}): posts ([RSS](${u('/index.xml')})).`,
    '',
    '## Posts',
    '',
    ...posts.map((p) => `- [${p.data.title}](${u(postPath(p))})${p.data.description ? `: ${p.data.description}` : ''}`),
    '',
    '## Areas of focus',
    '',
    ...PERSON.knowsAbout.map((a) => `- ${a}`),
    '',
    '## Experience',
    '',
    ...EXPERIENCE.map((j) => `- ${j.position}, ${j.company} (${j.dates})`),
    '',
    '## Education',
    '',
    ...EDUCATION.map((e) => `- ${e.degree}, ${e.school} (${e.dates})`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

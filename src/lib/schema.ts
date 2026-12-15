/**
 * JSON-LD builders. Base.astro emits Person + WebSite on every page; post
 * pages add a BlogPosting.
 */
import { SITE, PERSON, SOCIAL } from '../config';
import { EDUCATION } from '../data/resume';

const PERSON_ID = `${SITE.url}/#person`;

export function personSchema() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: PERSON.name,
    url: SITE.url,
    image: `${SITE.url}${SITE.avatar}`,
    jobTitle: PERSON.jobTitle,
    worksFor: { '@type': 'Organization', name: PERSON.employer.name, url: PERSON.employer.url },
    alumniOf: [...new Set(EDUCATION.map((e) => e.school))].map((name) => ({ '@type': 'CollegeOrUniversity', name })),
    knowsAbout: PERSON.knowsAbout,
    sameAs: SOCIAL.filter((s) => s.icon !== 'rss').map((s) => s.href),
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    author: { '@id': PERSON_ID },
    inLanguage: 'en-US',
  };
}

export function blogPostingSchema(post: {
  title: string;
  description?: string;
  date: Date;
  updated?: Date;
  path: string;
  tags: string[];
}) {
  return {
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date.toISOString(),
    dateModified: (post.updated ?? post.date).toISOString(),
    url: `${SITE.url}${post.path}`,
    mainEntityOfPage: `${SITE.url}${post.path}`,
    keywords: post.tags.join(', '),
    author: { '@id': PERSON_ID },
  };
}

export function graph(...nodes: (unknown | null | undefined)[]) {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) });
}

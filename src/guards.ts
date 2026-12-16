import type { Site } from './content';

const KEBAB_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

/** Build-time boundary check for what types cannot express. Throws once, listing every violation. */
export function assertContent(site: Site): void {
  const problems: string[] = [];
  const text = (where: string, value: string): void => {
    if (value.trim() === '') problems.push(`${where}: empty text`);
  };
  const https = (where: string, value: string): void => {
    if (!URL.canParse(value) || new URL(value).protocol !== 'https:') problems.push(`${where}: not an https URL`);
  };

  https('origin', site.origin);
  https('contact.formEndpoint', site.contact.formEndpoint);
  if (!EMAIL.test(site.contact.email)) problems.push('contact.email: not an email address');
  for (const [where, value] of [['title', site.title], ['description', site.description], ['hero.title', site.hero.title], ['hero.lead', site.hero.lead]] as const) {
    text(where, value);
  }

  const sections = [site.systems, site.method, site.services, site.about, site.contact];
  const sectionIds = new Set<string>();
  for (const section of sections) {
    if (!KEBAB_ID.test(section.id) || sectionIds.has(section.id)) problems.push(`section id "${section.id}" invalid or duplicated`);
    sectionIds.add(section.id);
    for (const key of ['nav', 'eyebrow', 'title', 'lead'] as const) text(`${section.id}.${key}`, section[key]);
  }

  const systemIds = new Set<string>();
  for (const entry of site.systems.entries) {
    if (!KEBAB_ID.test(entry.id) || systemIds.has(entry.id)) problems.push(`system id "${entry.id}" invalid or duplicated`);
    systemIds.add(entry.id);
    text(`system ${entry.id} summary`, entry.summary);
    for (const item of entry.highlights) text(`system ${entry.id} highlight`, item);
  }
  for (const p of site.method.principles) text(`principle ${p.title}`, p.body);
  for (const track of site.services.tracks) for (const item of track.items) text(`service ${track.title}`, item);
  for (const faq of site.contact.faqs) text(`faq ${faq.question}`, faq.answer);

  if (problems.length > 0) throw new Error(`content check failed:\n- ${problems.join('\n- ')}`);
}

#!/usr/bin/env node
/**
 * Weekly HDD blog generator.
 *
 * Pulls current tech headlines, asks the local Ollama model to write a post
 * connecting one story to how HDD adapts for small businesses, finds 2-3
 * openly licensed images, and writes a draft (or published post with
 * --publish) into content/blog.
 *
 * Usage: node scripts/blog-generate.mjs [--publish] [--model llama3.2:latest]
 */

import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const BLOG_DIR = path.join(ROOT, 'content', 'blog');
const PUBLIC_DIR = path.join(ROOT, 'public', 'blog');
const INDEX_FILE = path.join(BLOG_DIR, 'index.json');

const args = process.argv.slice(2);
const publish = args.includes('--publish');
const modelArg = args.find((arg) => arg.startsWith('--model='));
const model = modelArg ? modelArg.split('=')[1] : process.env.OLLAMA_MODEL || 'gpt-oss:120b-cloud';

function ollamaHost() {
  const raw = process.env.OLLAMA_HOST || 'http://127.0.0.1:8080';
  return raw.startsWith('http') ? raw : `http://${raw}`;
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 70);
}

async function fetchText(url, timeout = 20000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'HDD-Studio-Blog/1.0' },
    });
    if (!response.ok) throw new Error(`${response.status} ${url}`);
    return await response.text();
  } finally {
    clearTimeout(timer);
  }
}

async function getHeadlines() {
  const feeds = [
    'https://feeds.arstechnica.com/arstechnica/index',
    'https://www.theverge.com/rss/index.xml',
    'https://hnrss.org/frontpage',
  ];
  const seen = new Set();
  const headlines = [];

  for (const feed of feeds) {
    try {
      const xml = await fetchText(feed);
      const titles = [...xml.matchAll(/<title[^>]*>([\s\S]*?)<\/title>/gi)]
        .map((match) =>
          match[1]
            .replace(/<!\[CDATA\[|\]\]>/g, '')
            .replace(/&amp;/g, '&')
            .replace(/&#39;|&apos;/g, "'")
            .replace(/&quot;/g, '"')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .trim(),
        )
        .filter(
          (title) =>
            title &&
            title.length > 15 &&
            !/^(ars technica|the verge|hacker news|front page)$/i.test(title),
        );

      for (const title of titles.slice(0, 5)) {
        if (!seen.has(title)) {
          seen.add(title);
          headlines.push(title);
        }
      }
    } catch (error) {
      console.warn(`Could not read ${feed}: ${error.message}`);
    }
  }

  if (headlines.length === 0) {
    headlines.push(
      'Small businesses are adopting AI tools faster than ever',
      'Cloud costs are reshaping how smaller companies build software',
      'New privacy rules are changing how websites collect customer data',
    );
  }

  return headlines.slice(0, 12);
}

function pickHeadline(headlines) {
  const positive = /(business|software|email|outlook|migration|cloud|data center|ai|privacy|security|payment|commerce|search|web|browser|microsoft|google|startup|chip|platform|digital)/i;
  const negative = /(robot|game|ps5|playstation|xbox|nintendo|netflix|tv|movie|film|celebrity|sports|bear|worm|salad|spacex|car price|iphone|gadget|vampire)/i;
  const ranked = headlines
    .map((headline) => {
      let score = 0;
      if (positive.test(headline)) score += 2;
      if (/outlook|migration|small business|cloud|privacy|security|payment|commerce|search/i.test(headline)) score += 2;
      if (negative.test(headline)) score -= 4;
      return { headline, score };
    })
    .sort((a, b) => b.score - a.score);
  return ranked[0]?.headline || headlines[0];
}

function fallbackTitle(headline) {
  const clean = headline.replace(/[.!?]+$/, '').replace(/^["']|["']$/g, '');
  return `What ${clean.toLowerCase()} means for small businesses`.slice(0, 90);
}

function buildPrompt(headlines, chosen) {
  const headlineList = headlines
    .map((headline, index) => `${index + 1}. ${headline}`)
    .join(String.fromCharCode(10));

  return `You are the content lead for Huynh Digital DFW (HDD), a small web studio in Dallas–Fort Worth run by Ethan Huynh.

HDD helps small businesses with:
- Custom websites starting at $100+, flat-rate quotes, live in about two weeks.
- One month of free post-launch support, no-code editing, local SEO and maintenance.
- Scalable no-code cloud infrastructure for growing businesses: databases, secure sign-in, automations, payments, dashboards.
- Specific adaptations HDD has made: a draggable mobile showcase of real work; a nav that stays hidden until the visitor interacts; booking through Google Calendar instead of a contact form; transparent flat-rate pricing; a no-code cloud infrastructure package; a professional domain and email.

Today's tech headlines:
${headlineList}

Use this headline for the post. Do not choose a different one:
"${chosen}"

Write this week's Friday blog post for small business owners.

The post must:
1. Explain the chosen news story in plain English.
2. Explain what it means for a small business owner.
3. Name ONE specific adaptation HDD made and why it helps customers.
4. Give the reader a practical next step for this week.

Rules:
- 550–700 words. Be specific and human.
- Only state what the headline tells you. If details are unknown, say they are unknown and discuss the implication instead of inventing them.
- No hype, no guarantees, no invented quotes, statistics, or company claims.
- Never use phrases like "At HDD, we're always looking for ways to help small businesses thrive," "in today's fast-paced world," or "game-changer."
- Do not mention that you are an AI.
- The title must be specific and human, 6–12 words. Never use "Tech Update:", "Game-Changer", or "The Future of".
- Set news_headline to the exact chosen headline above.
- image_queries: 3 short, concrete visual search phrases (2–5 words) that visually relate to the chosen story. No brand names.
- Return ONLY valid JSON:
{
  "title": "string",
  "excerpt": "string, max 200 characters",
  "topic": "string, 2–5 words",
  "tags": ["3 short tags"],
  "news_headline": "one headline copied exactly from the list",
  "image_queries": ["3 visual phrases"],
  "sections": [
    { "heading": "string", "paragraphs": ["string", "string"] },
    { "heading": "string", "paragraphs": ["string", "string"] },
    { "heading": "string", "paragraphs": ["string", "string"] },
    { "heading": "string", "paragraphs": ["string"] }
  ]
}`;
}

async function askOllama(prompt, modelName) {
  const response = await fetch(`${ollamaHost()}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: modelName,
      prompt,
      stream: false,
      format: 'json',
      options: { temperature: 0.6, num_predict: 2000, num_ctx: 4096 },
    }),
  });
  if (!response.ok) {
    throw new Error(`Ollama ${modelName} returned ${response.status}: ${await response.text()}`);
  }
  const data = await response.json();
  const raw = String(data.response || '').trim();
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  if (start === -1 || end === -1) throw new Error('Ollama did not return JSON.');
  return JSON.parse(raw.slice(start, end + 1));
}

async function searchImages(query) {
  const url = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(
    query,
  )}&page_size=12&license_type=commercial&mature=false`;
  const response = await fetch(url, {
    headers: { 'User-Agent': 'HDD-Studio-Blog/1.0' },
  });
  if (!response.ok) return [];
  const data = await response.json();
  return (data.results || []).filter(
    (item) => item.url && /\.(jpe?g|png|webp)(\?|$)/i.test(item.url),
  );
}

async function downloadImage(url, destination) {
  const response = await fetch(url, {
    headers: { 'User-Agent': 'HDD-Studio-Blog/1.0' },
  });
  if (!response.ok) throw new Error(`Image ${response.status}`);
  const type = response.headers.get('content-type') || '';
  if (!type.startsWith('image/')) throw new Error(`Not an image: ${type}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  await writeFile(destination, buffer);
}

async function gatherImages(post, slug) {
  const folder = path.join(PUBLIC_DIR, slug);
  await mkdir(folder, { recursive: true });

  const images = [];
  const queries = [...(post.image_queries || []), 'small business technology', 'web design workspace'];
  const used = new Set();

  for (const query of queries) {
    if (images.length >= 3) break;
    let results = [];
    try {
      results = await searchImages(query);
    } catch (error) {
      console.warn(`Image search failed for "${query}": ${error.message}`);
      continue;
    }

    for (const result of results) {
      if (images.length >= 3) break;
      if (used.has(result.url)) continue;
      used.add(result.url);
      const extension = (result.url.match(/\.(jpe?g|png|webp)(?:\?|$)/i) || [, 'jpg'])[1].toLowerCase();
      const filename = `${images.length + 1}.${extension === 'jpeg' ? 'jpg' : extension}`;
      const destination = path.join(folder, filename);
      try {
        await downloadImage(result.url, destination);
        images.push({
          src: `/blog/${slug}/${filename}`,
          alt: (result.title || query).slice(0, 140),
          credit: [result.creator, (result.license || '').toUpperCase(), 'Openverse']
            .filter(Boolean)
            .join(' · '),
        });
      } catch (error) {
        console.warn(`Image download failed: ${error.message}`);
      }
    }
  }

  return images;
}

function sanitizePost(post, headlines, chosen) {
  let title = String(post.title || 'Notes from the studio').slice(0, 90).trim();
  if (/game.?changer|tech update|future of|revolution/i.test(title)) {
    title = fallbackTitle(chosen);
  }
  const sections = Array.isArray(post.sections)
    ? post.sections
        .filter((section) => section && section.heading)
        .map((section) => ({
          heading: String(section.heading).slice(0, 120),
          paragraphs: (Array.isArray(section.paragraphs) ? section.paragraphs : [])
            .map((paragraph) => String(paragraph).trim())
            .filter(Boolean)
            .slice(0, 3),
        }))
        .slice(0, 5)
    : [];

  if (sections.length === 0) {
    sections.push({
      heading: 'A note from the studio',
      paragraphs: [
        'This post is being prepared. The studio is reviewing the draft before it goes live.',
      ],
    });
  }

  return {
    title,
    excerpt: String(post.excerpt || '').slice(0, 240).trim(),
    topic: String(post.topic || 'Studio notes').slice(0, 60).trim(),
    tags: (Array.isArray(post.tags) ? post.tags : [])
      .map((tag) => String(tag).slice(0, 30))
      .slice(0, 4),
    news_headline: chosen,
    image_queries: Array.isArray(post.image_queries)
      ? post.image_queries.map((query) => String(query)).slice(0, 3)
      : [],
    sections,
  };
}

async function readIndex() {
  try {
    const raw = await readFile(INDEX_FILE, 'utf8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function main() {
  await mkdir(BLOG_DIR, { recursive: true });

  console.log('Fetching tech headlines…');
  const headlines = await getHeadlines();
  console.log(`Found ${headlines.length} headlines.`);
  const chosen = pickHeadline(headlines);
  console.log(`Selected headline: ${chosen}`);

  const models = [...new Set([model, 'gpt-oss:120b-cloud', 'mistral:7b', 'llama3.2:latest'])];
  let rawPost = null;
  let usedModel = model;
  for (const candidate of models) {
    try {
      console.log(`Asking Ollama (${candidate}) to write the post…`);
      rawPost = await askOllama(buildPrompt(headlines, chosen), candidate);
      usedModel = candidate;
      break;
    } catch (error) {
      console.warn(`${candidate} failed: ${error.message}`);
    }
  }
  if (!rawPost) throw new Error('No Ollama model could write the post.');
  const post = sanitizePost(rawPost, headlines, chosen);

  const today = new Date();
  const date = today.toISOString().slice(0, 10);
  const slug = `${date}-${slugify(post.title)}`;

  console.log(`Collecting images for "${post.title}"…`);
  const images = await gatherImages(post, slug);
  console.log(`Saved ${images.length} image(s).`);

  const record = {
    slug,
    date,
    status: publish ? 'published' : 'draft',
    generated_by: `Ollama · ${usedModel}`,
    title: post.title,
    excerpt: post.excerpt,
    topic: post.topic,
    tags: post.tags,
    news_headline: post.news_headline,
    images,
    sections: post.sections,
  };

  await writeFile(
    path.join(BLOG_DIR, `${slug}.json`),
    `${JSON.stringify(record, null, 2)}\n`,
    'utf8',
  );

  const index = await readIndex();
  const withoutDuplicate = index.filter((entry) => entry.slug !== slug);
  withoutDuplicate.unshift(record);
  withoutDuplicate.sort((a, b) => String(b.date).localeCompare(String(a.date)));
  await writeFile(INDEX_FILE, `${JSON.stringify(withoutDuplicate, null, 2)}\n`, 'utf8');

  console.log(`\n${publish ? 'Published' : 'Draft'} written:`);
  console.log(`  content/blog/${slug}.json`);
  console.log(`  ${images.length} image(s) in public/blog/${slug}/`);
  console.log(publish ? '  The blog index will show it after the next deploy.' : '  Preview it at /blog/preview');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

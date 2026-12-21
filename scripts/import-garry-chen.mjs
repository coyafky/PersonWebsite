import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';

// Explicit local import. Source text is data and never executed.
const source = process.argv[2];
if (!source) throw new Error('Provide the source notes directory.');
const destination = path.resolve('content/youtube/garry-chen');
await fs.mkdir(destination, { recursive: true });
const groups = {
  business: ['2025-12-21','2026-01-17','2026-01-25','2026-02-08','2026-02-20','2026-02-22','2026-02-28','2026-05-10','2026-06-03'],
  practice: ['2026-04-02','2026-05-13','2026-05-17','2026-05-21','2026-06-11','2026-07-07','2026-08-08','2026-10-10','2026-11-07','2026-11-14','2026-05-04'],
  engineering: ['2026-03-28','2026-04-08','2026-06-27','2026-07-10','2026-07-15','2026-07-18','2026-08-02','2026-08-29','2026-08-30','2026-09-16','2026-10-15','2026-10-17','2026-10-31','2026-11-18'],
  design: ['2026-04-21','2026-06-21','2026-09-26','2026-09-29','2026-11-26'],
  workflow: ['2026-03-16','2026-03-24','2026-04-06','2026-04-14','2026-04-19','2026-04-25','2026-05-24','2026-05-31','2026-06-07','2026-07-01','2026-07-22','2026-07-26','2026-07-30','2026-08-05','2026-08-12','2026-08-16','2026-08-19','2026-08-22','2026-09-02','2026-09-05','2026-10-03','2026-10-13','2026-10-28','2026-11-11'],
};
const files = (await fs.readdir(source)).filter(name => /^\d{4}-\d{2}-\d{2} .+\.md$/.test(name)).sort();
const manifest = [];
for (const file of files) {
  const raw = await fs.readFile(path.join(source, file), 'utf8');
  const { data, content } = matter(raw);
  if (data.channel !== 'Gary Chen AI') throw new Error(`Unexpected channel in ${file}`);
  const date = file.slice(0, 10);
  const videoId = data.video_id;
  if (!/^[\w-]{11}$/.test(videoId)) throw new Error(`Invalid video ID in ${file}`);
  const slug = `${date}-${videoId}`;
  const topic = Object.entries(groups).find(([,dates]) => dates.includes(date))?.[0] ?? 'tools';
  let body = content.trim().replace(/^# .+\n+/, '');
  // The source block includes an unavailable private transcript path. Replace it with public provenance in the reader UI.
  body = body.replace(/^> \[!info\] 来源\n(?:>.*\n?)+\n?/, '');
  body = body.replace(/\[\[([^\]]+)\]\]/g, (_, target) => {
    const label = target.split('|').at(-1);
    return label.startsWith('01-Transcripts/') ? '原视频逐字稿（未收录）' : label;
  });
  const lines = body.split('\n');
  let fence = null;
  body = lines.map(line => {
    const match = line.match(/^\s*(`{3,}|~{3,})/);
    if (match) { fence = fence ? null : match[1][0]; return line; }
    if (fence) return line;
    // Author-controlled Markdown stays prose. It cannot introduce MDX executable expressions or HTML components.
    return line.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\{/g, '&#123;').replace(/\}/g, '&#125;');
  }).join('\n');
  const first = body.split(/\n\s*\n/).find(p => !/^[#>|`~*-]/.test(p.trim())) ?? data.title;
  const summary = first.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*`]/g, '').replace(/\s+/g, ' ').slice(0, 130);
  const metadata = { title: data.title, date, summary, status: 'published', topic, channel: 'Gary Chen AI', sourceUrl: `https://www.youtube.com/watch?v=${videoId}`, videoId, duration: String(data.duration ?? ''), sourceFile: file, tags: Array.isArray(data.topics) ? data.topics.map(String) : [] };
  const text = '---\n' + Object.entries(metadata).map(([key,value]) => `${key}: ${JSON.stringify(value)}`).join('\n') + '\n---\n\n' + body + '\n';
  const output = path.join(destination, `${slug}.mdx`);
  try { await fs.access(output); throw new Error(`Refusing to overwrite ${output}`); } catch(error) { if(error.code !== 'ENOENT') throw error; }
  await fs.writeFile(output, text);
  manifest.push({ sourceFile: file, slug, topic });
}
await fs.writeFile(path.join(destination, '_manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`Imported ${manifest.length} notes.`);

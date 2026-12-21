import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { loadEnv } from 'vite'

const env = loadEnv('production', process.cwd(), 'VITE_')
const origin = env.VITE_SITE_URL ? new URL(env.VITE_SITE_URL).origin : ''
if (env.VITE_SITE_URL && !/^https?:\/\//.test(origin)) throw new Error('VITE_SITE_URL must be an HTTP(S) URL.')

const template = await readFile('dist/index.html', 'utf8')
const projects = JSON.parse(await readFile('src/data/projects.json', 'utf8'))
const name = 'Kairav G.M.'
const headline = 'EVERYTHING STARTS WITH WHY.'
const github = 'https://github.com/kairavmurugesh'
const linkedin = 'https://www.linkedin.com/in/kairav-murugesh-017403366/'
const projectPath = project => '/projects/' + project.slug + '/'
const urls = ['/', '/projects/', ...projects.map(projectPath)]
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const jsonLd = payload => '<script type="application/ld+json">' + JSON.stringify(payload).replaceAll('<', '\\u003c') + '</script>'
const projectLinks = items => '<ul>' + items.map(item => '<li><a href="' + escape(projectPath(item)) + '">' + escape(item.name) + '</a></li>').join('') + '</ul>'

function page({ title, description, path, content, schema, missing = false }) {
  const metadata = [
    origin && !missing ? '<link rel="canonical" href="' + escape(origin + path) + '" />' : '',
    origin && !missing ? '<meta property="og:url" content="' + escape(origin + path) + '" />' : '',
    missing ? '<meta name="robots" content="noindex,follow" />' : '',
    schema ? jsonLd(schema) : '',
  ].filter(Boolean).join('\n    ')

  return template
    .replace(/<title>.*?<\/title>/, () => '<title>' + escape(title) + '</title>')
    .replace(/(property="og:title" content=")[^"]*/, (_, prefix) => prefix + escape(title))
    .replace(/((?:property="og:description"|name="description") content=")[^"]*/g, (_, prefix) => prefix + escape(description))
    .replace('content="/social-preview.jpg"', () => 'content="' + escape(origin + '/social-preview.jpg') + '"')
    .replace('</head>', () => metadata + '\n  </head>')
    .replace('<div id="root"></div>', () => '<div id="root">' + content + '</div>')
}

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name,
  jobTitle: 'Computer Science & Engineering Undergraduate',
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Woxsen University' },
  sameAs: [github, linkedin],
  ...(origin ? { url: origin + '/' } : {}),
}

await writeFile('dist/index.html', page({
  path: '/',
  title: name + ' — Engineering Portfolio',
  description: 'Kairav G.M., a Computer Science & Engineering undergraduate at Woxsen University, explores software, computer vision, and natural interaction.',
  schema: person,
  content: '<main class="shell detail-page"><p>' + name + '</p><h1>' + headline + '</h1><p>An engineer driven by curiosity and creation. Computer Science &amp; Engineering Undergraduate at Woxsen University.</p><section><h2>Things I’ve Built.</h2>' + projectLinks(projects) + '</section></main>',
}))

await mkdir('dist/projects', { recursive: true })
await writeFile('dist/projects/index.html', page({
  path: '/projects/',
  title: 'The Work — ' + name,
  description: 'A closer look at what Kairav G.M. has been building, from computer vision and gesture-controlled games to iOS.',
  content: '<main class="shell detail-page"><h1>The Work.</h1><p>A closer look at what I’ve been building.</p>' + projectLinks(projects) + '</main>',
}))

for (const project of projects) {
  const path = projectPath(project)
  const schema = origin ? {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/' },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: origin + '/projects/' },
      { '@type': 'ListItem', position: 3, name: project.name, item: origin + path },
    ],
  } : undefined
  const content = '<main class="shell detail-page"><a href="/projects/">Back to All Projects</a><p>' + escape(project.name) + '</p><h1>' + escape(project.headline) + '</h1><p>' + escape(project.description) + '</p><section><h2>Implementation</h2><p>' + escape(project.implementation) + '</p></section><section><h2>Related projects</h2>' + projectLinks(projects.filter(item => item !== project)) + '</section></main>'
  await mkdir('dist' + path, { recursive: true })
  await writeFile('dist' + path + 'index.html', page({ title: project.name + ' — ' + name, description: project.description, path, schema, content }))
}

await writeFile('dist/404.html', page({
  title: 'Page unavailable — ' + name,
  description: 'This page may have moved. Browse the current projects in the portfolio.',
  content: '<main class="shell detail-page missing"><h1>Page unavailable.</h1><a href="/#work">Explore the projects</a></main>',
  missing: true,
}))
if (origin) {
  const sitemap = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.map(url => '<url><loc>' + escape(origin + url) + '</loc></url>').join('') + '</urlset>'
  await writeFile('dist/sitemap.xml', sitemap)
}
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\n' + (origin ? 'Sitemap: ' + origin + '/sitemap.xml\n' : ''))

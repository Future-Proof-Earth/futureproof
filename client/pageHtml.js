import { NOT_FOUND_TITLE, PAGES, SHARE_IMAGE, SITE } from './src/pages.js'

const headFor = ({ path, title, description }) => [
  { tag: 'meta', attrs: { name: 'description', content: description } },
  { tag: 'link', attrs: { rel: 'canonical', href: SITE + path } },
  { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
  { tag: 'meta', attrs: { property: 'og:site_name', content: 'Futureproof' } },
  { tag: 'meta', attrs: { property: 'og:title', content: title } },
  { tag: 'meta', attrs: { property: 'og:description', content: description } },
  { tag: 'meta', attrs: { property: 'og:url', content: SITE + path } },
  { tag: 'meta', attrs: { property: 'og:image', content: SITE + SHARE_IMAGE.path } },
  { tag: 'meta', attrs: { property: 'og:image:width', content: `${SHARE_IMAGE.width}` } },
  { tag: 'meta', attrs: { property: 'og:image:height', content: `${SHARE_IMAGE.height}` } },
  { tag: 'meta', attrs: { property: 'og:image:alt', content: SHARE_IMAGE.alt } },
  { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
]

const escape = text => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const render = (html, title, head = []) => {
  const tags = head.map(({ tag, attrs }) =>
    `    <${tag} ${Object.entries(attrs).map(([key, value]) => `${key}="${escape(value)}"`).join(' ')} />`)
  return html.replace(/<title>.*?<\/title>/, () => [`<title>${escape(title)}</title>`, ...tags].join('\n'))
}

// GitHub Pages serves /vision from vision.html, without a redirect.
const fileFor = path => (path === '/' ? 'index.html' : `${path.slice(1)}.html`)

export default function pageHtml() {
  return {
    name: 'page-html',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const built = bundle['index.html'].source
      for (const page of PAGES) {
        const fileName = fileFor(page.path)
        const source = render(built, page.title, headFor(page))
        if (bundle[fileName]) bundle[fileName].source = source
        else this.emitFile({ type: 'asset', fileName, source })
      }
      // GitHub Pages serves this for any address without a file, and keeps the 404 status.
      this.emitFile({ type: 'asset', fileName: '404.html', source: render(built, NOT_FOUND_TITLE) })
    },
  }
}

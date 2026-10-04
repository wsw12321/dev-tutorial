import GithubSlugger from 'github-slugger'
import { toString } from 'mdast-util-to-string'
import type { Nodes, Root } from 'mdast'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import { unified } from 'unified'

export interface LessonHeading {
  id: string
  title: string
  level: number
}

export interface LessonMetadata {
  series: string
  title: string
  subtitle: string
  author: string
}

export interface PreparedLesson {
  body: string
  metadata: LessonMetadata
  headings: LessonHeading[]
}

const parser = unified().use(remarkParse).use(remarkGfm)

function plainText(html: string): string {
  return html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()
}

function headerField(header: string, className: string): string {
  const expression = new RegExp(`<p\\b[^>]*class=["'][^"']*\\b${className}\\b[^"']*["'][^>]*>([\\s\\S]*?)<\\/p>`, 'i')
  return plainText(header.match(expression)?.[1] ?? '')
}

/** Remove the source document's print-only wrapper without rewriting its lesson. */
export function prepareLesson(raw: string): PreparedLesson {
  const headerExpression = /<div\b[^>]*class=["'][^"']*\blesson-header\b[^"']*["'][^>]*>[\s\S]*?<\/div>/i
  const content = raw.replace(/^\uFEFF?---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, '')
  const document = parser.parse(content) as Root
  const headerNode = document.children.find((node) => node.type === 'html' && headerExpression.test(node.value))
  const header = headerNode?.type === 'html' ? headerNode.value : ''
  const metadata: LessonMetadata = {
    series: headerField(header, 'lesson-series'),
    title: plainText(header.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? ''),
    subtitle: headerField(header, 'lesson-subtitle'),
    author: headerField(header, 'lesson-author').replace(/^作者\s*[:：]\s*/, ''),
  }

  // Use source positions so examples inside code fences stay untouched.
  const wrappers = document.children.filter((node) => {
    if (node === headerNode) return true
    if (node.type === 'html' && /^<!--\s*@import\b[\s\S]*?-->$/.test(node.value.trim())) return true
    return node.type === 'paragraph' && content.slice(node.position?.start.offset, node.position?.end.offset).trim() === '[TOC]'
  })
  let body = content
  for (const node of wrappers.reverse()) {
    const start = node.position?.start.offset
    const end = node.position?.end.offset
    if (start !== undefined && end !== undefined) body = body.slice(0, start) + body.slice(end)
  }
  body = body.trim()

  const tree = parser.parse(body) as Root
  const slugger = new GithubSlugger()
  const headings: LessonHeading[] = []

  function collect(node: Nodes) {
    if (node.type === 'heading') {
      const title = toString(node)
      headings.push({ id: slugger.slug(title), title, level: node.depth })
    }
    if ('children' in node) node.children.forEach(collect)
  }

  collect(tree)
  return { body, metadata, headings }
}

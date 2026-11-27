import { memo, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Children, isValidElement } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'
import { ArrowLeft, ArrowRight, ArrowUp, BookOpen, Check, ChevronDown, ChevronRight, Copy, FileText, Info, List, Maximize2, Monitor, X } from 'lucide-react'
import { getLesson, lessons, resolveLessonImage } from '../content/lessons'
import type { Lesson, LessonImage } from '../content/lessons'

function childrenText(children: ReactNode): string {
  return Children.toArray(children).map(child => {
    if (typeof child === 'string' || typeof child === 'number') return String(child)
    return isValidElement<{ children?: ReactNode }>(child) ? childrenText(child.props.children) : ''
  }).join('')
}

function CopyButton({ value, label = '复制' }: { value: string; label?: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setStatus('copied')
    } catch { setStatus('failed') }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus('idle'), 2500)
  }
  return <button type="button" className="copy-button" onClick={copy} aria-label={`${label} ${value}`}><span aria-hidden="true">{status === 'copied' ? <Check size={13} /> : <Copy size={13} />}</span><span aria-live="polite">{status === 'copied' ? '已复制' : status === 'failed' ? '请手动复制' : label}</span></button>
}

function ImageLightbox({ image, onClose }: { image: LessonImage; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current!
    const previousOverflow = document.body.style.overflow
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    element.showModal()
    document.body.style.overflow = 'hidden'
    return () => { element.close(); document.body.style.overflow = previousOverflow; if (opener?.isConnected) opener.focus({ preventScroll: true }) }
  }, [])
  return <dialog ref={dialog} className="image-lightbox" aria-label={image.alt} onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose() }}>
    <div className="lightbox-toolbar"><span>{image.alt}</span><button type="button" className="icon-button" aria-label="关闭大图" onClick={onClose} autoFocus><X size={22} /></button></div>
    <div className="lightbox-image"><img src={image.src} alt={image.alt} /></div><p className="lightbox-hint">点击空白处或按 Esc 关闭</p>
  </dialog>
}

const LessonContent = memo(function LessonContent({ body, onImageOpen }: { body: string; onImageOpen: (image: LessonImage) => void }) {
  return <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]} components={{
            a: ({ href, children }) => <a href={href} target={href?.startsWith('http') ? '_blank' : undefined} rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}>{children}</a>,
            img: ({ src, alt }) => {
              const resolved = resolveLessonImage(typeof src === 'string' ? src : '')
              const current: LessonImage = resolved ?? { src: typeof src === 'string' ? src : '', alt: alt || '教学截图' }
              return <span className="lesson-image"><button type="button" aria-label={`放大图片：${current.alt}`} onClick={() => onImageOpen(current)}><img src={current.src} alt={current.alt} width={current.width} height={current.height} loading="lazy" onLoad={() => window.dispatchEvent(new Event('resize'))} /><span className="image-zoom"><Maximize2 size={15} />点击放大</span></button><span className="image-caption">{current.alt}</span></span>
            },
            pre: ({ children }) => <div className="code-block"><div className="code-toolbar"><span>CODE</span><CopyButton value={childrenText(children).replace(/\n$/, '')} /></div><pre>{children}</pre></div>,
            p: ({ children }) => {
              const text = childrenText(children)
              if (text.trim() === 'https://gw-2.smjc2.com/#/register?code=agJybyxp') return <p className="copy-domain"><span>{children}</span><CopyButton value="https://gw-2.smjc2.com/#/register?code=agJybyxp" label="复制网址" /></p>
              if (text.includes('详见第 5 节')) return <div className="pending-reference"><p>{children}</p><span><Info size={14} />原文提到的「AI 与 Agent」详细章节尚未更新。</span></div>
              return <p>{children}</p>
            },
            table: ({ children }) => <div className="table-scroll"><table>{children}</table></div>,
          }}>{body}</Markdown>
})

function LessonReader({ lesson }: { lesson: Lesson }) {
  const [activeHeading, setActiveHeading] = useState(lesson.headings[0]?.id ?? '')
  const [progress, setProgress] = useState(0)
  const [tocOpen, setTocOpen] = useState(false)
  const [image, setImage] = useState<LessonImage | null>(null)
  const body = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = `第 ${lesson.number} 课：${lesson.title} · RoboWalker Academy`
    let frame = 0
    const update = () => {
      const article = body.current
      if (!article) return
      const rect = article.getBoundingClientRect()
      const distance = Math.max(1, rect.height - window.innerHeight + 150)
      setProgress(Math.round(Math.min(100, Math.max(0, (150 - rect.top) / distance * 100))))
      let current = lesson.headings[0]?.id ?? ''
      for (const heading of lesson.headings) {
        const element = document.getElementById(heading.id)
        if (element && element.getBoundingClientRect().top <= 180) current = heading.id
      }
      setActiveHeading(current)
    }
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    const observer = new ResizeObserver(onScroll)
    if (body.current) observer.observe(body.current)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame); observer.disconnect() }
  }, [lesson])

  const toc = <nav aria-label="本课目录"><ol className="toc-list">{lesson.headings.map(heading => <li key={heading.id} className={heading.level > 2 ? 'toc-child' : ''}><Link to={`${pathname}#${heading.id}`} aria-current={activeHeading === heading.id ? 'location' : undefined} onClick={() => setTocOpen(false)}>{heading.title}</Link></li>)}</ol></nav>

  return <main id="main-content" className="reader-page">
    <div className="container reader-breadcrumb"><div className="breadcrumb"><Link to="/">首页</Link><ChevronRight size={13} /><Link to="/chapters">课程目录</Link><ChevronRight size={13} /><span>{lesson.title}</span></div><span className="reader-series">FOUNDATION / LESSON {String(lesson.number).padStart(3, '0')}</span></div>
    <div className="container reader-layout">
      <aside className="course-sidebar"><Link to="/chapters" className="back-link"><ArrowLeft size={15} />全部课程</Link><div className="sidebar-caption">基础入门 <span>FOUNDATION</span></div><p className="course-sidebar-title">算法开发<br />0 基础入门课</p><nav aria-label="课程章节">{lessons.map(item => <Link key={item.id} to={`/lessons/${item.id}`} className={`course-nav-item ${item.id === lesson.id ? 'active' : ''}`} aria-current={item.id === lesson.id ? 'page' : undefined}><span>{String(item.number).padStart(2, '0')}</span><span>{item.title}</span><ChevronRight size={14} /></Link>)}</nav><p className="sidebar-coming"><span />更多课程，持续更新中</p><div className="sidebar-note"><BookOpen size={19} /><p>边读边做，<br />让知识真正成为你的。</p></div></aside>
      <article className="lesson-article">
        <header className="lesson-heading"><span className="eyebrow"><span className="status-dot" />LESSON {String(lesson.number).padStart(3, '0')}</span><h1>{lesson.title}<span>从这里启程。</span></h1><p>{lesson.description}</p><div className="lesson-meta"><span className="author"><span className="avatar">{lesson.author.slice(0, 1)}</span>{lesson.author}</span><span className="meta-divider" /><span><Monitor size={14} />零基础友好</span><span className="meta-divider" /><span className="update-badge">持续更新</span></div></header>
        {lesson.id === 'lesson-001' && <div className="lesson-update"><Info size={18} /><p>本课目前已更新<strong>环境概览</strong>与<strong>科学上网</strong>。VS Code、Git、Linux、AI 与 Agent 的详细教程将陆续补充。</p></div>}
        <div className="mobile-toc"><button type="button" aria-expanded={tocOpen} aria-controls="mobile-toc-content" onClick={() => setTocOpen(!tocOpen)}><List size={17} /><span>本课目录</span><ChevronDown size={16} className={tocOpen ? 'rotate' : ''} /></button>{tocOpen && <div id="mobile-toc-content">{toc}</div>}</div>
        <div ref={body} className="lesson-prose">
          <LessonContent body={lesson.body} onImageOpen={setImage} />
        </div>
        <div className="lesson-end"><span className="end-mark"><Check size={20} /></span><span className="eyebrow">ONE STEP FORWARD</span><h2>第一步，已经迈出。</h2><p>按教程亲手完成配置，让你的开发环境准备就绪。</p><Link to="/chapters" className="button button-secondary">返回课程目录<ArrowRight size={16} /></Link></div>
        <div className="article-source"><FileText size={15} /><span>内容来源：{lesson.series} · 作者 {lesson.author}</span></div>
      </article>
      <aside className="toc-sidebar"><div className="toc-title"><List size={15} /><span>本课目录</span></div>{toc}<div className="reading-progress"><div><span>阅读进度</span><strong>{progress}%</strong></div><div className="progress-track" role="progressbar" aria-label="阅读进度" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${progress}%` }} /></div></div><button type="button" className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}><ArrowUp size={14} />回到顶部</button></aside>
    </div>
    {image && <ImageLightbox image={image} onClose={() => setImage(null)} />}
  </main>
}

export default function LessonPage() {
  const { lessonId = '' } = useParams()
  const lesson = getLesson(lessonId)
  useEffect(() => { if (!lesson) document.title = '课程未找到 · RoboWalker Academy' }, [lesson])
  if (!lesson) return <main id="main-content" className="container not-found"><span className="eyebrow">LESSON NOT FOUND</span><h1>这节课还没有上线</h1><p>你可以先阅读已发布的课程。</p><Link to="/chapters" className="button button-primary">返回课程目录<ArrowRight size={17} /></Link></main>
  return <LessonReader key={lesson.id} lesson={lesson} />
}

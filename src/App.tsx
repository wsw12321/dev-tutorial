import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowRight, Check, ChevronDown, Code2, Menu, Monitor, Moon, Sun, X } from 'lucide-react'
import HomePage from './pages/HomePage'
import ChaptersPage from './pages/ChaptersPage'
import LessonPage from './pages/LessonPage'
import { useTheme } from './components/ThemeProvider'
import type { Theme } from './components/ThemeProvider'

const themes = [
  { value: 'light' as Theme, label: '浅色模式', Icon: Sun },
  { value: 'dark' as Theme, label: '深色模式', Icon: Moon },
  { value: 'system' as Theme, label: '跟随系统', Icon: Monitor },
]

function ThemeSwitch() {
  const { theme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const CurrentIcon = themes.find(item => item.value === theme)!.Icon

  useEffect(() => {
    if (!open) return
    const close = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); trigger.current?.focus() }
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return <div className="theme-switch" ref={ref}>
    <button ref={trigger} type="button" className="theme-trigger" aria-label="切换主题" aria-expanded={open} aria-controls="theme-options" onClick={() => setOpen(!open)}>
      <CurrentIcon size={18} /><ChevronDown size={12} />
    </button>
    {open && <div id="theme-options" className="theme-popover" role="group" aria-label="主题模式">
      {themes.map(({ value, label, Icon }) => <button key={value} type="button" aria-pressed={theme === value} onClick={() => { setTheme(value); setOpen(false); trigger.current?.focus() }}>
        <Icon size={16} /><span>{label}</span>{theme === value && <Check size={15} />}
      </button>)}
    </div>}
  </div>
}

function Brand() {
  return <Link to="/" className="brand" aria-label="RoboWalker Academy 首页">
    <span className="brand-symbol" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none"><path d="M8 9h16a8 8 0 0 1 0 16h-2l-6-7h8a2 2 0 0 0 0-4H13v18H8V9Z" fill="currentColor" /><path d="m23 25 6 7h7l-6-7h-7Z" fill="currentColor" /></svg></span>
    <span className="brand-name">RoboWalker<span className="brand-subtitle">ACADEMY</span></span>
  </Link>
}

function Header() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => { setMenuOpen(false) }, [pathname])
  return <header className={`site-header ${pathname === '/' ? 'header-home' : ''}`}>
    <div className="container header-inner">
      <Brand />
      <nav className={`header-nav ${menuOpen ? 'is-open' : ''}`} aria-label="主导航">
        <NavLink to="/" end>首页</NavLink>
        <NavLink to="/chapters" className={({ isActive }) => isActive || pathname.startsWith('/lessons/') ? 'active' : ''}>课程目录</NavLink>
        <span className="nav-note"><span />2027 算法组培训</span>
      </nav>
      <div className="header-actions">
        <ThemeSwitch />
        <Link to="/chapters" className="header-cta">开始学习<ArrowRight size={15} /></Link>
        <button type="button" className="icon-button mobile-menu-trigger" aria-label={menuOpen ? '关闭导航' : '打开导航'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
    </div>
  </header>
}

function Footer() {
  return <footer className="site-footer">
    <div className="container footer-inner">
      <div className="footer-brand"><Code2 size={20} /><span>RoboWalker <strong>Academy</strong></span><span className="footer-divider" /><span className="footer-tagline">让每一份好奇，都有一个起点。</span></div>
      <p>2027 算法组培训<span>·</span>内容作者：五水</p>
    </div>
  </footer>
}

function NavigationEffects() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) { window.scrollTo({ top: 0, behavior: 'instant' }); return }
    const frame = window.requestAnimationFrame(() => {
      try { document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'instant' }) } catch { /* Invalid URL fragment. */ }
    })
    return () => window.cancelAnimationFrame(frame)
  }, [pathname, hash])
  return null
}

function NotFound() {
  useEffect(() => { document.title = '页面未找到 · RoboWalker Academy' }, [])
  return <main id="main-content" className="container not-found"><span className="eyebrow">404 / LOST IN SPACE</span><h1>这条探索路线还不存在</h1><p>返回课程目录，找到你的下一步。</p><Link to="/chapters" className="button button-primary">查看课程<ArrowRight size={17} /></Link></main>
}

export default function App() {
  return <><a className="skip-link" href="#main-content">跳转到主要内容</a><NavigationEffects /><Header /><Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/chapters" element={<ChaptersPage />} />
    <Route path="/lessons/:lessonId" element={<LessonPage />} />
    <Route path="*" element={<NotFound />} />
  </Routes><Footer /></>
}

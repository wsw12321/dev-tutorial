import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDownRight, ArrowRight, ArrowUpRight, BookOpen, Check, ChevronRight, Code2, Layers3, Monitor, Sparkles, Terminal } from 'lucide-react'
import { lessons } from '../content/lessons'

export default function ChaptersPage() {
  useEffect(() => { document.title = '课程目录 · RoboWalker Academy' }, [])
  return <main id="main-content" className="chapters-page">
    <section className="catalog-heading">
      <div className="container">
        <div className="breadcrumb"><Link to="/">首页</Link><ChevronRight size={14} /><span>课程目录</span></div>
        <div className="catalog-title-row"><div><span className="eyebrow"><span className="status-dot" />YOUR LEARNING JOURNEY</span><h1>每一步，都是新的开始<span>。</span></h1><p>从搭建开发环境出发，把好奇心变成解决问题的能力。</p></div><div className="catalog-decor" aria-hidden="true"><Layers3 size={66} strokeWidth={1} /><span>LEARN. BUILD. EXPLORE.</span></div></div>
        <div className="catalog-metrics"><span><BookOpen size={16} /><strong>{lessons.length.toString().padStart(2, '0')}</strong> 节已上线课程</span><span><Terminal size={16} />零基础入门</span><span><span className="status-dot" />持续更新中</span></div>
      </div>
    </section>
    <section className="container catalog-content" aria-label="课程列表">
      <aside className="catalog-sidebar"><div className="sidebar-caption">学习路线 <span>LEARNING PATH</span></div><a className="catalog-group active" href="#foundation"><span className="group-icon"><Code2 size={19} /></span><span>基础入门<small>从 0 开始，打好基础</small></span><span className="group-count">01</span></a><div className="learning-tip"><Sparkles size={22} /><h3>不着急，一步一步来。</h3><p>学习没有捷径，但每一个亲手完成的步骤，都会让你走得更远。</p><span>STAY CURIOUS <ArrowDownRight size={16} /></span></div></aside>
      <div className="catalog-list" id="foundation"><div className="catalog-section-heading"><div><span className="eyebrow">01 / FOUNDATION</span><h2>算法开发 0 基础入门课</h2><p>先准备好工具，再开启你的算法之旅。</p></div><span className="small-tag">入门系列</span></div>
        {lessons.map(lesson => <article className="lesson-card" key={lesson.id}>
          <Link to={`/lessons/${lesson.id}`} className="lesson-card-art" aria-label={`阅读第 ${lesson.number} 课：${lesson.title}`}>
            <div className="art-grid" /><div className="lesson-art-top"><span>LESSON {String(lesson.number).padStart(3, '0')}</span><ArrowUpRight size={18} /></div>
            <div className="terminal-illustration" aria-hidden="true"><div className="terminal-title"><i /><i /><i /><span>get_started.sh</span></div><div className="terminal-lines"><p><span>~</span> hello, robowalker_</p><p><span>❯</span> initialize environment</p><p className="terminal-success"><Check size={13} /> ready to build<span className="terminal-cursor" /></p></div></div>
            <div className="lesson-art-bottom"><Monitor size={14} /><span>SET UP YOUR WORKSPACE</span></div>
          </Link>
          <div className="lesson-card-body"><div className="card-status"><span className="status-dot" />可阅读<span className="card-status-divider">/</span>持续更新</div><span className="lesson-card-number">第 {lesson.number} 课</span><h3><Link to={`/lessons/${lesson.id}`}>{lesson.title}</Link></h3><p>{lesson.description}</p><div className="tag-list"><span>基础入门</span><span>图文教程</span></div><div className="lesson-card-footer"><span className="author"><span className="avatar">{lesson.author.slice(0, 1)}</span>{lesson.author}</span><Link to={`/lessons/${lesson.id}`} className="text-link">开始学习<ArrowRight size={17} /></Link></div></div>
        </article>)}
        <div className="coming-soon"><span className="coming-icon"><BookOpen size={23} /></span><div><h3>下一段探索，正在准备中</h3><p>更多课程将陆续上线，先把第一步走扎实。</p></div><span className="small-tag">敬请期待</span></div>
        <p className="catalog-footnote"><span className="status-dot" />第一课目前包含环境概览与科学上网详细教程，其他主题将逐步补充。</p>
      </div>
    </section>
  </main>
}

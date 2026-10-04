import { useEffect } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Check, Code2, Cpu, GitBranch, Globe, Layers, Monitor, Sparkles, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/home.css';
import { lessons } from '../content/lessons';

const topics = [
  { number: '01', title: '科学上网', english: 'CONNECT TO THE WORLD', description: '准备网络工具，让优质开发资源触手可及。', icon: Globe, available: true },
  { number: '02', title: 'VS Code', english: 'YOUR FIRST WORKSPACE', description: '认识代码编辑器，打造顺手的开发工作台。', icon: Code2, available: false },
  { number: '03', title: 'Git 与 GitHub', english: 'BUILD TOGETHER', description: '从版本管理出发，迈出团队协作的第一步。', icon: GitBranch, available: false },
  { number: '04', title: 'Linux 环境', english: 'MEET YOUR SYSTEM', description: '了解双系统与 WSL，走进 Linux 开发环境。', icon: Terminal, available: false },
  { number: '05', title: 'AI 与 Agent', english: 'THINK BEYOND CODE', description: '认识 AI 开发伙伴，探索更高效的学习方式。', icon: Sparkles, available: false },
];

function AlgorithmWorkbench() {
  return (
    <div className="algorithm-workbench" aria-hidden="true">
      <div className="workbench-halo" />
      <div className="workbench-topline"><span>ROBOWALKER / DEV LAB</span><span>027</span></div>
      <svg className="workbench-svg" viewBox="0 0 600 510" fill="none">
        <defs>
          <linearGradient id="rw-cube-top" x1="173" y1="123" x2="390" y2="268" gradientUnits="userSpaceOnUse"><stop stopColor="#8DF4D6" stopOpacity=".23" /><stop offset="1" stopColor="#51CFCA" stopOpacity=".03" /></linearGradient>
          <linearGradient id="rw-cube-left" x1="165" y1="204" x2="304" y2="374" gradientUnits="userSpaceOnUse"><stop stopColor="#3FC6B1" stopOpacity=".16" /><stop offset="1" stopColor="#142D36" stopOpacity=".7" /></linearGradient>
          <linearGradient id="rw-cube-right" x1="411" y1="199" x2="277" y2="390" gradientUnits="userSpaceOnUse"><stop stopColor="#5FEBBD" stopOpacity=".13" /><stop offset="1" stopColor="#11232D" stopOpacity=".5" /></linearGradient>
          <linearGradient id="rw-core" x1="252" y1="171" x2="324" y2="301" gradientUnits="userSpaceOnUse"><stop stopColor="#CBFFE8" /><stop offset="1" stopColor="#44BBAB" /></linearGradient>
          <linearGradient id="rw-floor" x1="297" y1="248" x2="303" y2="482" gradientUnits="userSpaceOnUse"><stop stopColor="#55E6BE" stopOpacity=".16" /><stop offset="1" stopColor="#55E6BE" stopOpacity="0" /></linearGradient>
          <radialGradient id="rw-core-halo"><stop stopColor="#69EAC4" stopOpacity=".22" /><stop offset="1" stopColor="#69EAC4" stopOpacity="0" /></radialGradient>
          <filter id="rw-glow"><feGaussianBlur stdDeviation="3" /></filter>
        </defs>

        {/* An isometric coordinate plane links the three development modules. */}
        <path d="M300 241 575 397 300 551 25 397Z" fill="url(#rw-floor)" />
        <g stroke="#83C9C2" strokeOpacity=".1" strokeWidth=".8">
          {Array.from({ length: 11 }, (_, i) => <path key={`x-${i}`} d={`M${25 + i * 27.5} ${397 - i * 15.6}L${300 + i * 27.5} ${553 - i * 15.6}`} />)}
          {Array.from({ length: 11 }, (_, i) => <path key={`y-${i}`} d={`M${25 + i * 27.5} ${397 + i * 15.6}L${300 + i * 27.5} ${241 + i * 15.6}`} />)}
        </g>
        <path d="M71 354 286 476 536 334M119 409 335 286 493 375" stroke="#76DEBF" strokeOpacity=".28" strokeDasharray="3 6" />
        <ellipse cx="293" cy="367" rx="125" ry="70" stroke="#70E5BF" strokeOpacity=".15" />
        <ellipse cx="293" cy="367" rx="153" ry="86" stroke="#70E5BF" strokeOpacity=".08" strokeDasharray="3 6" />
        <path d="M288 71V139M288 398V450M90 315 177 266M410 278 487 322" stroke="#94D3CA" strokeOpacity=".3" strokeDasharray="4 5" />
        <path d="M282 77 288 71 294 77M482 315 487 322 479 322" stroke="#94D3CA" strokeOpacity=".5" />
        <text x="299" y="86" fill="#759F9D" fontSize="11" fontFamily="monospace">z</text>
        <text x="495" y="330" fill="#759F9D" fontSize="11" fontFamily="monospace">x</text>
        <text x="77" y="316" fill="#759F9D" fontSize="11" fontFamily="monospace">y</text>

        <g className="workbench-cube">
          <path d="M167 330 290 260 413 330 290 401Z" fill="#0B2328" stroke="#5DD3B1" strokeOpacity=".35" />
          <path d="M167 330V342L290 413 413 342V330L290 401Z" fill="#0C2229" stroke="#5DD3B1" strokeOpacity=".25" />
          <path d="M290 413V401" stroke="#5DD3B1" strokeOpacity=".45" />
          <path d="M176 343 214 365M220 369 241 381" stroke="#8DF4D6" strokeWidth="2" />
          <path d="M368 366 395 350" stroke="#8DF4D6" strokeWidth="2" />

          <ellipse cx="290" cy="264" rx="121" ry="132" fill="url(#rw-core-halo)" />
          <path d="M290 129 413 199 290 270 167 199Z" fill="url(#rw-cube-top)" stroke="#8DF4D6" strokeOpacity=".65" />
          <path d="M167 199 290 270V390L167 320Z" fill="url(#rw-cube-left)" stroke="#8DF4D6" strokeOpacity=".4" />
          <path d="M290 270 413 199V320L290 390Z" fill="url(#rw-cube-right)" stroke="#8DF4D6" strokeOpacity=".5" />
          <path d="M290 129V249M167 320 290 249 413 320" stroke="#8DF4D6" strokeOpacity=".2" strokeDasharray="4 5" />
          <path d="M189 199 290 141 391 199 290 257Z" stroke="#8DF4D6" strokeOpacity=".14" />
          <path d="M208 199 290 152 371 199 290 246Z" stroke="#8DF4D6" strokeOpacity=".1" />

          <g className="workbench-core">
            <path d="M290 186 338 240 290 313 242 240Z" fill="#73EBC3" fillOpacity=".13" filter="url(#rw-glow)" />
            <path d="M290 179 336 233 290 259 244 233Z" fill="url(#rw-core)" fillOpacity=".85" stroke="#CBFFEA" strokeOpacity=".85" />
            <path d="M244 233 290 259V314Z" fill="#77DDC1" fillOpacity=".38" stroke="#9DFAD9" strokeOpacity=".6" />
            <path d="M336 233 290 259V314Z" fill="#A3F7D5" fillOpacity=".6" stroke="#9DFAD9" strokeOpacity=".7" />
            <path d="M290 179V259" stroke="#E4FFF3" strokeOpacity=".45" />
            <ellipse cx="290" cy="247" rx="79" ry="44" stroke="#B6FFE1" strokeOpacity=".5" transform="rotate(-22 290 247)" />
            <circle cx="357" cy="210" r="3" fill="#C2FFE5" />
          </g>
          <path d="M167 218V199L184 189M397 189 413 199V218M167 302V320L184 330M397 330 413 320V302" stroke="#BEFFE6" strokeWidth="2" />
          <path d="M290 286V270L306 261M274 261 290 270" stroke="#BEFFE6" strokeWidth="2" />
          <g stroke="#8EF1CF" strokeOpacity=".5">
            <path d="M186 251 203 261M186 260 221 280M186 269 211 283M186 278 231 304" />
            <path d="M352 296 393 273M352 304 383 286M352 312 371 301" />
          </g>
          <circle cx="391" cy="245" r="2.5" fill="#9EF6D0" />
          <circle cx="381" cy="251" r="2.5" fill="#9EF6D0" fillOpacity=".5" />
          <circle cx="371" cy="257" r="2.5" fill="#9EF6D0" fillOpacity=".2" />
        </g>

        <g className="workbench-satellite">
          <path d="M107 283 138 301 107 319 76 301Z" fill="#183941" stroke="#64979E" />
          <path d="M76 301V336L107 354V319Z" fill="#102830" stroke="#507B83" />
          <path d="M138 301V336L107 354V319Z" fill="#16343A" stroke="#64979E" />
          <path d="m94 301 13-8 13 8-13 8Z" stroke="#A8D9D4" />
          <path d="M88 324 99 330" stroke="#8AEAC9" strokeWidth="2" />
          <path d="M479 292 506 308 479 324 452 308Z" fill="#183A37" stroke="#6BBB9D" />
          <path d="M452 308V338L479 354V324Z" fill="#12332F" stroke="#509981" />
          <path d="M506 308V338L479 354V324Z" fill="#153A31" stroke="#6BBB9D" />
          <circle cx="479" cy="308" r="5" stroke="#B7F9D1" />
          <path d="M488 336 498 330" stroke="#A5E6BB" strokeWidth="2" />
        </g>
        <g fill="#8FE5C5">
          <circle cx="284" cy="475" r="3" /><circle cx="536" cy="334" r="3" /><circle cx="120" cy="409" r="2" />
        </g>
        <g stroke="#88B9B8" strokeOpacity=".35"><path d="M69 165H81M75 159V171M473 195H485M479 189V201M411 440H423M417 434V446" /></g>
        <text x="393" y="408" fill="#628F8B" fontSize="9" fontFamily="monospace" letterSpacing="1">INTELLIGENCE IN MOTION</text>
      </svg>
      <div className="workbench-status"><span className="status-dot" />SYSTEM READY<span className="workbench-status-bars"><i /><i /><i /><i /></span></div>
      <div className="workbench-terminal">
        <div className="terminal-header"><span><i /><i /><i /></span><span>hello_world.py</span></div>
        <div className="terminal-code"><span className="code-line-number">01</span><span><b>from</b> future <b>import</b> you</span></div>
        <div className="terminal-code"><span className="code-line-number">02</span><span>you.<em>start</em>(<strong>"Hello, world"</strong>)</span></div>
        <div className="terminal-output"><span>›</span> Your journey starts here<span className="terminal-cursor" /></div>
      </div>
      <div className="workbench-coordinate">X 0.82 &nbsp; Y 1.24 &nbsp; Z 0.00 <span>↗</span></div>
    </div>
  );
}

export default function HomePage() {
  useEffect(() => { document.title = 'RoboWalker Academy · 从第一行代码，到无限可能'; }, []);

  return (
    <main id="main-content" className="home-page">
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="home-hero-grid" />
        <div className="home-container hero-content">
          <div className="hero-copy">
            <div className="hero-eyebrow"><span className="status-dot" />ROBOWALKER <span className="eyebrow-divider" /> 2027 算法组培训</div>
            <h1 id="hero-title">从第一行代码，<br />到机器人的<br /><span>无限可能。</span><span className="hero-title-period" aria-hidden="true">_</span></h1>
            <p className="hero-description">每一位算法工程师，都从一次 Hello World 开始。<br className="desktop-break" />从环境搭建到探索智能，让热爱在代码中发生。</p>
            <div className="hero-actions"><Link className="home-primary-button" to="/chapters">查看教程<ArrowUpRight size={18} /></Link><a className="home-secondary-button" href="#learning-path">了解学习路线<ArrowDown size={16} /></a></div>
            <div className="hero-stats"><div><strong>{String(lessons.length).padStart(2, '0')}<span>课</span></strong><p>已上线课程</p></div><div><strong>05<span>项</span></strong><p>环境准备主题</p></div><div><strong>0<span>基础</span></strong><p>也能轻松开始</p></div></div>
          </div>
          <AlgorithmWorkbench />
        </div>
        <div className="hero-bottom-mark home-container"><span>START SMALL. BUILD SOMETHING GREAT.</span><span className="hero-scroll-mark"><span /> SCROLL TO EXPLORE</span></div>
      </section>

      <div className="foundation-strip"><div className="home-container foundation-strip-content"><span className="foundation-caption">BUILD YOUR FOUNDATION<span> / </span></span><div><Terminal size={17} /><span>LINUX</span></div><div><Code2 size={19} /><span>VS CODE</span></div><div><GitBranch size={18} /><span>GIT</span></div><div><Sparkles size={17} /><span>AI & AGENT</span></div></div></div>

      <section className="home-foundation" aria-labelledby="foundation-title">
        <div className="home-container foundation-layout">
          <div className="foundation-intro"><div className="section-eyebrow"><span /> MADE FOR YOUR FIRST STEP</div><h2 id="foundation-title">把热爱，<br />写进第一行代码。</h2><p>不需要提前成为高手。<br />带上好奇心，和 RoboWalker 一起，<br />把机器人世界的第一块拼图拼好。</p><div className="foundation-signature"><span className="signature-icon"><Cpu size={19} /></span><span>FROM ZERO TO ROBOWALKER</span></div></div>
          <div className="foundation-features">
            <div className="foundation-feature"><div className="feature-icon"><Layers size={21} /></div><div><span className="feature-index">01 / START FROM SCRATCH</span><h3>从零开始，循序渐进</h3><p>从开发环境的第一步讲起，把陌生的工具拆解成可以跟着完成的小步骤。</p></div></div>
            <div className="foundation-feature"><div className="feature-icon"><Monitor size={21} /></div><div><span className="feature-index">02 / LEARN BY DOING</span><h3>图文相伴，动手实践</h3><p>真实界面截图配合操作说明，在自己的电脑上完成配置，让知识真正落地。</p></div></div>
            <div className="foundation-feature"><div className="feature-icon"><BookOpen size={21} /></div><div><span className="feature-index">03 / GROW AT YOUR PACE</span><h3>按自己的节奏，持续进步</h3><p>随时查阅教程，在课内目录中快速定位。准备好了，就迈出你的下一步。</p></div></div>
          </div>
        </div>
      </section>

      <section className="home-learning-path" id="learning-path" aria-labelledby="learning-path-title">
        <div className="home-container">
          <div className="learning-path-heading"><div><div className="section-eyebrow"><span /> THE LEARNING PATH</div><h2 id="learning-path-title">从这里，<br className="mobile-break" />构建你的开发世界。</h2><p>第一课的五个环境准备主题，带你认识算法开发的基础工具。</p></div><Link className="home-text-link" to="/chapters">浏览教程<ArrowUpRight size={17} /></Link></div>
          <div className="learning-topics">
            {topics.map(({ number, title, english, description, icon: Icon, available }) => (
              <article className={`learning-topic${available ? ' learning-topic-available' : ''}`} key={number}>
                <div className="topic-topline"><span className="topic-number">{number}</span><Icon size={23} strokeWidth={1.5} /></div>
                <span className="topic-english">{english}</span><h3>{title}</h3><p>{description}</p>
                {available ? <Link to="/lessons/lesson-001" className="topic-action"><span><span className="status-dot" />开始阅读</span><ArrowUpRight size={17} /></Link> : <div className="topic-pending"><span />详细内容待补充</div>}
              </article>
            ))}
          </div>
          <div className="learning-path-note"><span className="note-dot" /><span>课程持续生长中。当前已上线第一课，更多内容正在路上。</span></div>
        </div>
      </section>

      <section className="home-start-section" aria-labelledby="start-title"><div className="home-container"><div className="home-start-card"><div className="start-card-decoration" aria-hidden="true"><span /><span /><span /><Code2 size={48} strokeWidth={1} /></div><div className="start-card-copy"><span className="start-card-label"><span>LESSON 001</span><span><Check size={13} />已上线</span></span><h2 id="start-title">好的开始，<br className="mobile-break" />从搭建环境开始。</h2><p>准备好你的工具箱，开启算法开发的第一课。</p></div><Link className="home-start-button" to="/lessons/lesson-001">开始第一课<ArrowRight size={18} /></Link></div></div></section>
    </main>
  );
}

import { useEffect, useState } from 'react'
import './App.css'
import { capabilities, education, internships, profile } from './data/content'

const navItems = [
  ['首页', 'home'], ['能力介绍', 'capabilities'], ['实习目录', 'internship-index'],
  ['实习经历', 'internship-detail'], ['教育经历', 'education'], ['联系我', 'contact'],
]

function Drawer({ open, onClose }) {
  return <>
    <button className="menu-button" onClick={() => open ? onClose() : null} aria-label="打开目录">
      <span /><span />
    </button>
    <div className={`drawer-mask ${open ? 'open' : ''}`} onClick={onClose} />
    <aside className={`drawer ${open ? 'open' : ''}`}>
      <div className="drawer-head"><small>PORTFOLIO / 2026</small><strong>{profile.name}</strong></div>
      <nav>{navItems.map(([label, id], i) => <a key={id} href={`#${id}`} onClick={onClose}><em>0{i + 1}</em>{label}</a>)}</nav>
      <div className="drawer-contact"><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={`tel:${profile.phone}`}>{profile.phone}</a></div>
    </aside>
  </>
}

function SectionHead({ page, eyebrow, title }) {
  return <header className="section-head"><span>{page}</span><div><small>{eyebrow}</small><h2>{title}</h2></div></header>
}

function PortfolioRail({ internship }) {
  const items = internship.portfolio || []
  const [active, setActive] = useState(0)

  useEffect(() => setActive(0), [internship.id])

  if (!items.length) return null
  const current = items[active]

  return <aside className="portfolio-rail">
    <div className="rail-label">作品集 / {items.length} 项</div>
    <div className="media-list">{items.map((item, index) => <button
      className={`media-slot ${active === index ? 'active' : ''}`}
      key={item.src}
      onMouseEnter={() => setActive(index)}
      onFocus={() => setActive(index)}
      onClick={() => setActive(index)}
      aria-label={`预览 ${item.title}`}
    >
      {item.type === 'video' ? <video src={item.src} muted preload="metadata" /> : <img src={item.src} alt="" />}
      <span>{String(index + 1).padStart(2, '0')}</span>
      <strong>{item.title}</strong>
    </button>)}</div>
    <figure className="portfolio-preview">
      <div className="preview-media">{current.type === 'video'
        ? <video key={current.src} src={current.src} controls playsInline preload="metadata" />
        : <img src={current.src} alt={current.title} />}
      </div>
      <figcaption><small>{internship.project}</small><strong>{current.title}</strong>{current.description && <p>{current.description}</p>}</figcaption>
    </figure>
  </aside>
}

function App() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [selected, setSelected] = useState(0)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setDrawerOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return <main>
    <button className="menu-trigger" onClick={() => setDrawerOpen(true)}><span /><span /><b>目录</b></button>
    <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

    <section id="home" className="page hero">
      <div className="star-flow flow-one" /><div className="star-flow flow-two" />
      <div className="hero-shade" />
      <div className="hero-top"><span>01 / 06</span><span>AI PORTFOLIO</span></div>
      <div className="hero-copy">
        <p className="kicker">个人主页 · PORTFOLIO</p>
        <h1>{profile.name}</h1>
        <h2>{profile.subtitle}</h2>
        <p className="summary">{profile.summary}</p>
        <div className="hero-contact"><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={`tel:${profile.phone}`}>{profile.phone}</a></div>
      </div>
      <a href="#capabilities" className="scroll-cue">向下浏览 <i /></a>
    </section>

    <section id="capabilities" className="page capability-page light-page">
      <SectionHead page="02 / 06" eyebrow="CAPABILITIES" title="能力介绍" />
      <p className="flowing-intro">{profile.summary}</p>
      <div className="capability-grid">{capabilities.map((cap, i) => <article key={cap.title}>
        <div className="card-num">0{i + 1}</div><h3>{cap.title}</h3>
        {cap.tags ? <div className="tag-list">{cap.tags.map(tag => <span key={tag}>{tag}</span>)}</div> : <p>{cap.text}</p>}
      </article>)}</div>
    </section>

    <section id="internship-index" className="page index-page dark-page">
      <SectionHead page="03 / 06" eyebrow="EXPERIENCE INDEX" title="实习经历" />
      <div className="index-list">{internships.map((item, i) => <a href="#internship-detail" key={item.id} onClick={() => setSelected(i)}>
        <span>0{i + 1}</span><div><small>{item.company} ｜ {item.period}</small><h3>{item.role}</h3><p>{item.responsibility}</p>{item.project && <strong>{item.project}</strong>}</div><i>↗</i>
      </a>)}</div>
    </section>

    <section id="internship-detail" className="page detail-page">
      <SectionHead page="04 / 06" eyebrow="SELECTED EXPERIENCE" title="实习经历" />
      <div className="experience-tabs">{internships.map((item, i) => <button className={selected === i ? 'active' : ''} onClick={() => setSelected(i)} key={item.id}>0{i + 1} {item.project ? item.project.replace(/^项目[一二]：/, '') : item.role}</button>)}</div>
      <div className={`experience-layout ${internships[selected].portfolio?.length ? '' : 'no-portfolio'}`}>
        <div className="stack-wrap">
          {internships.map((item, i) => <article className={`experience-card card-${i} ${selected === i ? 'active' : ''}`} key={item.id} onClick={() => setSelected(i)}>
            <div className="experience-title"><small>{item.company} ｜ {item.period}</small><h3>{item.role}</h3>{item.project && <h4>{item.project}</h4>}</div>
            <div className="responsibility"><b>核心职责</b><p>{item.responsibility}</p></div>
            {item.sections.map(section => <div className="content-row" key={section.label}><b>{section.label}</b><p>{section.text}</p></div>)}
          </article>)}
        </div>
        <PortfolioRail internship={internships[selected]} />
      </div>
    </section>

    <section id="education" className="page education-page light-page">
      <SectionHead page="05 / 06" eyebrow="EDUCATION" title="教育经历" />
      <div className="education-list">{education.map((item, i) => <article key={item.school}><span>0{i + 1}</span><h3>{item.school}</h3><p>{item.degree}</p><time>{item.period}</time></article>)}</div>
    </section>

    <section id="contact" className="page contact-page dark-page">
      <SectionHead page="06 / 06" eyebrow="CONTACT" title="联系我" />
      <div className="contact-core"><p>一起把想法变成可验证的产品。</p><a href={`mailto:${profile.email}`}>{profile.email}<span>↗</span></a><a href={`tel:${profile.phone}`}>{profile.phone}<span>↗</span></a><button disabled>PDF 简历 · 待补充</button></div>
      <footer><span>{profile.name} © 2026</span><span>AI 产品 · 内容生态 · 商业化</span></footer>
    </section>
  </main>
}

export default App

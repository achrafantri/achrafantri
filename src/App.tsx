import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowDown, ArrowUpRight, Check, Copy, ExternalLink, Github, Linkedin, Mail, MapPin, Menu, X } from 'lucide-react'
import { content, type Lang } from './content'
import HeroScene from './HeroScene'
import SkillSphere, { GROUP_COLORS } from './SkillSphere'
import ResearchStack from './ResearchStack'
import TiltCard from './TiltCard'
import ContactForm from './ContactForm'
import ProjectDetail from './ProjectDetail'
import { getProjectDetail } from './projectDetails'

const EMAIL = 'achraf.antri@ensi-uma.tn'
const EMAIL_2 = 'achraf.antri@fsegn.ucar.tn'
const SECTION_IDS = ['about', 'research', 'projects', 'skills', 'journey', 'publications', 'contact']
const readProjectRoute = () => window.location.hash.startsWith('#project/') ? window.location.hash.slice('#project/'.length) : null

export default function App() {
  const [lang, setLang] = useState<Lang>('fr')
  const [menu, setMenu] = useState(false)
  const [current, setCurrent] = useState('')
  const [skill, setSkill] = useState(-1)
  const [copied, setCopied] = useState(false)
  const [projectSlug, setProjectSlug] = useState<string | null>(() => readProjectRoute())
  const t = content[lang]

  useEffect(() => {
    const syncRoute = () => setProjectSlug(readProjectRoute())
    window.addEventListener('popstate', syncRoute)
    window.addEventListener('hashchange', syncRoute)
    return () => { window.removeEventListener('popstate', syncRoute); window.removeEventListener('hashchange', syncRoute) }
  }, [])

  useEffect(() => {
    if (projectSlug) window.scrollTo({ top: 0, behavior: 'auto' })
  }, [projectSlug])

  const openProject = (slug: string) => {
    window.history.pushState({ project: slug }, '', `#project/${slug}`)
    setProjectSlug(slug)
  }

  const backToProjects = () => {
    window.history.pushState({}, '', window.location.pathname + window.location.search + '#projects')
    setProjectSlug(null)
    window.setTimeout(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }), 80)
  }

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    SECTION_IDS.forEach((id) => {
      const n = document.getElementById(id)
      if (n) io.observe(n)
    })
    return () => io.disconnect()
  }, [])

  const go = (id: string) => {
    setMenu(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }

  const detail = projectSlug ? getProjectDetail(projectSlug, lang) : undefined
  if (detail) return <ProjectDetail project={detail} lang={lang} onBack={backToProjects} onLanguage={() => setLang(lang === 'fr' ? 'en' : 'fr')} />

  return (
    <>
      <a className="skip" href="#main">{lang === 'fr' ? 'Aller au contenu' : 'Skip to content'}</a>

      <header className="topbar">
        <div className="topbar-in">
          <a className="wordmark" href="#top" onClick={(e) => { e.preventDefault(); go('top') }}>
            <img src={`${import.meta.env.BASE_URL}images/achraf-antri-mark.png`} alt="" width="42" height="42" />
            <span>Achraf Antri</span>
          </a>

          <nav className={menu ? 'nav open' : 'nav'} aria-label="Navigation">
            {t.nav.map((n) => (
              <button key={n.id} className={current === n.id ? 'active' : ''} onClick={() => go(n.id)}>
                {n.label}
              </button>
            ))}
            <button className="nav-cta" onClick={() => go('contact')}>
              {t.contactCta}
              <ArrowUpRight size={15} />
            </button>
          </nav>

          <div className="topbar-actions">
            <button className="lang" onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')} aria-label={lang === 'fr' ? 'Switch to English' : 'Passer en français'}>
              <b className={lang === 'fr' ? 'on' : ''}>FR</b>
              <b className={lang === 'en' ? 'on' : ''}>EN</b>
            </button>
            <button className="burger" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu">
              {menu ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        {/* ---------- Hero ---------- */}
        <section className="hero" id="top">
          <HeroScene key={lang} labels={t.hero.labels} />
          <div className="hero-shade" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="status"><i aria-hidden="true" />{t.status}</p>
              <h1>{t.hero.title}</h1>
              <p className="hero-role">{t.hero.role}</p>
              <p className="hero-intro">{t.hero.intro}</p>
              <div className="hero-cta">
                <button className="btn primary" onClick={() => go('projects')}>
                  {t.hero.primary}
                  <ArrowDown size={16} />
                </button>
                <button className="btn ghost" onClick={() => go('contact')}>{t.hero.secondary}</button>
              </div>
            </div>
          </div>
          <div className="wrap hero-foot">
            <p className="scene-caption">{t.hero.caption}</p>
            <ul className="hero-facts">
              {t.hero.facts.map((f) => (
                <li key={f.k}>
                  <button onClick={() => go(f.to)}>
                    <span>{f.k}</span>
                    {f.v}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- About ---------- */}
        <section className="section" id="about">
          <div className="wrap about">
            <TiltCard className="portrait" max={5}>
              <img src={`${import.meta.env.BASE_URL}images/achraf-studio.webp`} alt={t.about.photoAlt} width={1672} height={941} />
              <span className="tilt-glare" aria-hidden="true" />
            </TiltCard>
            <div className="about-copy">
              <h2>{t.about.title}</h2>
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <dl className="domains">
                {t.about.domains.map((d) => (
                  <div key={d.k}>
                    <dt>{d.k}</dt>
                    <dd>{d.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ---------- Research ---------- */}
        <section className="section raised" id="research">
          <div className="wrap">
            <div className="sec-head">
              <h2>{t.research.title}</h2>
              <p className="lead">{t.research.intro}</p>
            </div>

            <div className="thesis">
              <div className="thesis-text">
                <p className="tag">{t.research.thesisLabel}</p>
                <h3>{t.research.thesisTitle}</h3>
                <p className="muted">{t.research.thesisMeta}</p>
              </div>
              <img src={`${import.meta.env.BASE_URL}images/satellite-3d.webp`} alt="" loading="lazy" width={551} height={464} />
            </div>

            <h3 className="sub">{t.research.stackTitle}</h3>
            <ResearchStack layers={t.research.layers} hint={t.research.stackHint} />

            <div className="tools">
              <span className="tag">{t.research.toolsLabel}</span>
              <ul>
                {t.research.tools.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- Projects ---------- */}
        <section className="section" id="projects">
          <div className="wrap">
            <div className="sec-head">
              <h2>{t.projects.title}</h2>
              <p className="lead">{t.projects.intro}</p>
            </div>
            <div className="projects">
              {t.projects.items.map((p, i) => (
                <TiltCard key={p.slug} className={`project p${i + 1}`}>
                  <button className="project-card-open" onClick={() => openProject(p.slug)} aria-label={`${t.projects.open}: ${p.title}`}>
                    <div className="project-img">
                      <img src={`${import.meta.env.BASE_URL}images/${p.image}.webp`} alt="" loading="lazy" width={553} height={466} />
                    </div>
                    <div className="project-body">
                      <p className="tag">{p.category}</p>
                      <h3>{p.title}</h3>
                      <p>{p.text}</p>
                      <ul className="chips">
                        {p.tags.map((x) => <li key={x}>{x}</li>)}
                      </ul>
                      <span className="project-link">{lang === 'fr' ? 'Voir l’étude de cas' : 'Explore case study'} <ArrowUpRight size={16} /></span>
                    </div>
                  </button>
                  {p.href && <a className="project-external" href={p.href} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
                    {lang === 'fr' ? 'Lien externe' : 'External link'} <ExternalLink size={13}/>
                  </a>}
                  <span className="tilt-glare" aria-hidden="true" />
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Skills ---------- */}
        <section className="section raised" id="skills">
          <div className="wrap">
            <div className="sec-head">
              <h2>{t.skills.title}</h2>
              <p className="lead">{t.skills.intro}</p>
            </div>
            <div className="skills">
              <div className="sphere-wrap">
                <SkillSphere key={lang} groups={t.skills.groups} active={skill} />
                <p className="stack-hint">{t.skills.hint}</p>
              </div>
              <div className="skill-groups">
                <button className={`skill-all${skill === -1 ? ' on' : ''}`} aria-pressed={skill === -1} onClick={() => setSkill(-1)}>
                  {t.skills.all}
                </button>
                {t.skills.groups.map((g, i) => (
                  <div key={g.name} className={`skill-group${skill === i ? ' on' : ''}`} style={{ '--c': GROUP_COLORS[i % GROUP_COLORS.length] } as CSSProperties}>
                    <button aria-pressed={skill === i} onClick={() => setSkill(skill === i ? -1 : i)}>
                      <i aria-hidden="true" />
                      {g.name}
                      <span>{g.items.length}</span>
                    </button>
                    <ul>
                      {g.items.map((x) => <li key={x}>{x}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Journey ---------- */}
        <section className="section" id="journey">
          <div className="wrap">
            <div className="sec-head">
              <h2>{t.journey.title}</h2>
              <p className="lead">{t.journey.intro}</p>
            </div>
            <ol className="timeline">
              {t.journey.experiences.map((e) => (
                <li key={e.role + e.date}>
                  <time>{e.date}</time>
                  <div>
                    <h3>{e.role}</h3>
                    <p className="org">{e.org}</p>
                    <p>{e.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h3 className="sub edu-title">{t.journey.eduTitle}</h3>
            <ul className="degrees">
              {t.journey.degrees.map((d) => (
                <li key={d.title}>
                  <time>{d.date}</time>
                  <div>
                    <h4>{d.title}</h4>
                    <p className="muted">{d.org}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Publications ---------- */}
        <section className="section raised" id="publications">
          <div className="wrap">
            <div className="sec-head">
              <h2>{t.pubs.title}</h2>
              <p className="lead">{t.pubs.intro}</p>
            </div>
            <ul className="pubs">
              {t.pubs.items.map((p) => (
                <li key={p.title}>
                  <div>
                    <p className="tag">{p.venue}</p>
                    <h3>{p.title}</h3>
                    <p className="muted">{p.text}</p>
                  </div>
                  {p.href && (
                    <a className="btn ghost small" href={p.href} target="_blank" rel="noreferrer" aria-label={`${t.pubs.read}: ${p.title}`}>
                      {t.pubs.read}
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Teaching ---------- */}
        <section className="section teaching">
          <div className="wrap">
            <h2>{t.teaching.title}</h2>
            <p className="lead">{t.teaching.intro}</p>
            <ul className="chips big">
              {t.teaching.topics.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section className="section raised" id="contact">
          <div className="wrap contact">
            <div className="contact-info">
              <h2>{t.contact.title}</h2>
              <p className="lead">{t.contact.intro}</p>

              <p className="tag">{t.contact.direct}</p>
              <ul className="contact-list">
                <li>
                  <Mail size={18} />
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  <button className="copy" onClick={copy} aria-label={t.contact.form.copy}>
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    <span role="status">{copied ? t.contact.form.copied : t.contact.form.copy}</span>
                  </button>
                </li>
                <li>
                  <Mail size={18} />
                  <a href={`mailto:${EMAIL_2}`}>{EMAIL_2}</a>
                </li>
                <li>
                  <Linkedin size={18} />
                  <a href="https://linkedin.com/in/achraf-antri" target="_blank" rel="noreferrer">
                    LinkedIn <ExternalLink size={13} />
                  </a>
                </li>
                <li>
                  <Github size={18} />
                  <a href="https://github.com/achrafantri" target="_blank" rel="noreferrer">
                    GitHub <ExternalLink size={13} />
                  </a>
                </li>
                <li>
                  <MapPin size={18} />
                  <span>{t.contact.location}</span>
                </li>
              </ul>
            </div>

            <div className="contact-card">
              <ContactForm t={t.contact.form} />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-in">
          <a className="wordmark" href="#top" onClick={(e) => { e.preventDefault(); go('top') }}>
            <img src={`${import.meta.env.BASE_URL}images/achraf-antri-mark.png`} alt="" width="42" height="42" />
            <span>Achraf Antri</span>
          </a>
          <p>{t.footer.tagline}</p>
          <button onClick={() => go('top')}>
            {t.footer.top}
            <ArrowUpRight size={14} />
          </button>
          <small>© {new Date().getFullYear()} Achraf Antri</small>
        </div>
      </footer>
    </>
  )
}

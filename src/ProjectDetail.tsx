import { useEffect } from 'react'
import { ArrowLeft, ArrowUpRight, CheckCircle2, ChevronRight, FlaskConical, Target } from 'lucide-react'
import type { ProjectDetailData, DetailLang } from './projectDetails'

type Props = { project: ProjectDetailData; lang: DetailLang; onBack: () => void; onLanguage: () => void }

export default function ProjectDetail({ project: p, lang, onBack, onLanguage }: Props) {
  useEffect(() => {
    const description = document.querySelector('meta[name="description"]')
    const ogTitle = document.querySelector('meta[property="og:title"]')
    const ogDescription = document.querySelector('meta[property="og:description"]')
    const previousDescription = description?.getAttribute('content')
    const previousOgTitle = ogTitle?.getAttribute('content')
    const previousOgDescription = ogDescription?.getAttribute('content')
    document.title = `${p.title} | Achraf Antri`
    description?.setAttribute('content', p.subtitle)
    ogTitle?.setAttribute('content', `${p.title} | Achraf Antri`)
    ogDescription?.setAttribute('content', p.subtitle)
    return () => {
      document.title = 'Achraf Antri | Data, IA et recherche'
      if (previousDescription) description?.setAttribute('content', previousDescription)
      if (previousOgTitle) ogTitle?.setAttribute('content', previousOgTitle)
      if (previousOgDescription) ogDescription?.setAttribute('content', previousOgDescription)
    }
  }, [p.title, p.subtitle])
  const fr = lang === 'fr'
  const labels = fr ? {
    back:'Retour aux projets', overview:'Vue d’ensemble', challenge:'Problématique', objectives:'Objectifs du projet',
    process:'Méthodologie & workflow', details:'Détails de réalisation', stack:'Environnement technique',
    outcomes:'Repères documentés', next:'Pistes d’évolution', role:'Rôle & périmètre', period:'Période', scope:'Domaine',
    disclaimer:'Note de périmètre', explore:'Explorer les projets', top:'Projet détaillé',
  } : {
    back:'Back to projects', overview:'Overview', challenge:'The challenge', objectives:'Project objectives',
    process:'Methodology & workflow', details:'Implementation details', stack:'Technology stack',
    outcomes:'Documented highlights', next:'Future directions', role:'Role & scope', period:'Period', scope:'Domain',
    disclaimer:'Scope note', explore:'Explore projects', top:'Detailed case study',
  }
  return <main className={`detail-page${p.slug === 'club-africain' ? ' club-detail' : ''}`}>
    <header className="detail-nav">
      <button className="detail-back" onClick={onBack}><ArrowLeft size={17}/>{labels.back}</button>
      <a className="detail-brand" href="#top" onClick={(e)=>{e.preventDefault(); onBack()}}><img src={`${import.meta.env.BASE_URL}images/achraf-antri-mark.png`} alt="" width="38" height="38"/><span>ACHRAF ANTRI</span></a>
      <button className="detail-lang" onClick={onLanguage}>{fr ? 'EN' : 'FR'} <span>↗</span></button>
    </header>
    <section className="detail-hero">
      <img className="detail-hero-img" src={`${import.meta.env.BASE_URL}images/${p.image}.webp`} alt="" />
      <div className="detail-hero-overlay" />
      <div className="detail-hero-content">
        <p className="detail-eyebrow">{p.eyebrow}</p>
        <p className="detail-kicker">{labels.top} / {p.status}</p>
        <h1>{p.title}</h1>
        <p className="detail-subtitle">{p.subtitle}</p>
        <div className="detail-tags">{p.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
      </div>
      <div className="detail-hero-index"><span>CASE STUDY</span><b>{p.slug === 'club-africain' ? 'CA / 01' : p.slug.toUpperCase().slice(0,2) + ' / 01'}</b></div>
    </section>
    <div className="detail-wrap">
      <section className="detail-meta-grid">
        <div><span>{labels.role}</span><p>{p.role}</p></div>
        <div><span>{labels.period}</span><p>{p.period}</p></div>
        <div><span>{labels.scope}</span><p>{p.scope}</p></div>
      </section>
      <section className="detail-intro-grid">
        <div><p className="detail-section-index">01 / {labels.overview}</p><h2>{labels.overview}</h2></div>
        <div className="detail-copy"><p className="detail-lead">{p.overview}</p><h3>{labels.challenge}</h3><p>{p.challenge}</p></div>
      </section>
      {p.slug === 'club-africain' && p.gallery && <section className="club-gallery">
        <figure><img src={`/images/${p.gallery[0]}.webp`} alt={fr ? 'Textures rouge et blanc, ambiance supporters — visuel généré' : 'Red and white supporter textures — generated visual'}/><figcaption>{fr ? 'Identité visuelle · visuel généré' : 'Visual identity · generated visual'}</figcaption></figure>
        <figure><img src={`/images/${p.gallery[1]}.webp`} alt={fr ? 'Concept de tableau de bord tactique — visuel généré' : 'Tactical dashboard concept — generated visual'}/><figcaption>{fr ? 'Performance Lab · interface conceptuelle générée' : 'Performance Lab · generated interface concept'}</figcaption></figure>
      </section>}
      <section className="detail-objectives">
        <div><p className="detail-section-index">02 / {labels.objectives}</p><h2>{labels.objectives}</h2></div>
        <div className="detail-objective-list">{p.objectives.map((item,i)=><div key={item}><span>{String(i+1).padStart(2,'0')}</span><p>{item}</p><CheckCircle2 size={17}/></div>)}</div>
      </section>
      <section className="detail-workflow">
        <div className="detail-section-heading"><p className="detail-section-index">03 / {labels.process}</p><h2>{labels.process}</h2></div>
        <div className="workflow-track">{p.workflow.map((step,i)=><div className="workflow-step" key={step}><span>{String(i+1).padStart(2,'0')}</span><p>{step}</p>{i < p.workflow.length-1 && <ChevronRight className="workflow-arrow" size={17}/>}</div>)}</div>
      </section>
      <section className="detail-sections">
        <div className="detail-section-heading"><p className="detail-section-index">04 / {labels.details}</p><h2>{labels.details}</h2></div>
        <div className="detail-section-list">{p.sections.map((section,i)=><article className="detail-section-card" key={section.title}>
          <div className="detail-section-card-head"><span>{String(i+1).padStart(2,'0')}</span><h3>{section.title}</h3></div>
          <div className="detail-copy"><p>{section.body}</p>{section.bullets && <ul>{section.bullets.map(b=><li key={b}>{b}</li>)}</ul>}</div>
        </article>)}</div>
      </section>
      {p.slug === 'club-africain' && <section className="club-concept-banner"><div><p className="detail-section-index">DESIGN STUDY / NOT OFFICIAL</p><h2>{fr ? 'Une vision produit, pas une réalisation revendiquée.' : 'A product vision, not a claimed deployment.'}</h2><p>{fr ? 'Les écrans, statistiques et parcours présentés sont des propositions de conception. Les images sont générées ; les données de match devront provenir de sources autorisées et vérifiables.' : 'The screens, statistics and journeys shown are design proposals. Images are generated; match data must come from authorised and verifiable sources.'}</p></div><div className="club-mark">CA<span>ROUGE<br/>ET BLANC</span></div></section>}
      <section className="detail-stack-grid">
        <div><p className="detail-section-index">05 / {labels.stack}</p><h2>{labels.stack}</h2></div>
        <div className="detail-stack">{p.stack.map(item=><span key={item}>{item}</span>)}</div>
      </section>
      <section className="detail-outcomes">
        <div className="detail-section-heading"><p className="detail-section-index">06 / {labels.outcomes}</p><h2>{labels.outcomes}</h2></div>
        <div className="outcome-grid">{p.outcomes.map(item=><div key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div>
      </section>
      {p.note && <aside className="detail-note"><div><FlaskConical size={19}/><strong>{labels.disclaimer}</strong></div><p>{p.note}</p></aside>}
      <section className="detail-next">
        <div><p className="detail-section-index">07 / {labels.next}</p><h2>{labels.next}</h2></div>
        <ul>{p.next.map(item=><li key={item}><Target size={16}/>{item}</li>)}</ul>
      </section>
      <footer className="detail-footer"><span>ACHRAF ANTRI · {p.title}</span><button onClick={onBack}><ArrowLeft size={16}/>{labels.explore}</button><a href="#top" onClick={(e)=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})}}>↑</a></footer>
    </div>
  </main>
}

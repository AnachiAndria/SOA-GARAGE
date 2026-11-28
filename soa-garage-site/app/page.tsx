'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowDown, ArrowUpRight, ExternalLink, Mail, Phone } from 'lucide-react';

const chapters = [
  { no: '01', title: 'Maintenance', eyebrow: 'Prévenir', text: 'Les bons gestes au bon moment pour garder votre véhicule fiable, jour après jour.', color: 'red' },
  { no: '02', title: 'Réparation', eyebrow: 'Comprendre', text: 'Un diagnostic clair et une intervention précise, sans jargon inutile.', color: 'blue' },
  { no: '03', title: 'Vulcanisation', eyebrow: 'Adhérer', text: 'Pneus, crevaisons et contrôle : la sécurité commence par le contact avec la route.', color: 'red' },
  { no: '04', title: 'Lavage', eyebrow: 'Révéler', text: 'La finition qui redonne à votre voiture le plaisir de sortir.', color: 'blue' },
];

function ScrollChapters() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.chapter));
    }), { rootMargin: '-42% 0px -42% 0px' });
    document.querySelectorAll('[data-chapter]').forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  const chapter = chapters[active];
  return <section className="chapter-track">
    <div className="chapter-sticky">
      <div className={`chapter-visual ${chapter.color}`}><img src="/garage.jpg" alt="Soa Garage" /><div className="chapter-overlay" /><div className="chapter-big-no">{chapter.no}</div><div className="chapter-copy"><span>Soa Garage · Antsirabe</span><strong>{chapter.eyebrow}<br /><i>{chapter.title}</i></strong></div></div>
      <div className="chapter-progress">{chapters.map((item, index) => <span key={item.no} className={index === active ? 'active' : ''} />)}</div>
    </div>
    <div className="chapter-list">{chapters.map((item, index) => <article key={item.no} data-chapter={index} className={`chapter-item ${index === active ? 'active' : ''}`}><span className={`chapter-no ${item.color}`}>{item.no}</span><div><p>{item.eyebrow}</p><h3>{item.title}</h3><div className="chapter-line" /><span>{item.text}</span><a href="#contact">En savoir plus <ArrowUpRight size={15} /></a></div></article>)}</div>
  </section>;
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setLoading(false), reducedMotion ? 250 : 4500);
    return () => window.clearTimeout(timer);
  }, []);

  return <>
    {loading && <div className="site-loader" role="status" aria-label="Chargement de Soa Garage"><img src="/soa-garage-hero.png" alt="" className="loader-background" /><div className="loader-shade" /><div className="loader-brand"><span>{Array.from('SOA').map((letter, index) => <i key={`soa-${index}`} style={{ '--loader-delay': `${350 + index * 120}ms` } as CSSProperties}>{letter}</i>)}</span><span>{Array.from('GARAGE').map((letter, index) => <i key={`garage-${index}`} style={{ '--loader-delay': `${720 + index * 120}ms` } as CSSProperties}>{letter}</i>)}</span></div><p>Soa Garage · Antsirabe</p></div>}
  <main className={`reference-site ${loading ? 'is-loading' : 'is-ready'}`}>
    <section id="home" className="landing-hero">
      <img src="/soa-garage-hero.png" alt="Voiture dans un atelier automobile moderne" className="landing-background" />
      <div className="landing-shade" />
      <a href="#contact" className="landing-order">Rendez-vous</a>
      <h1><span>SOA</span><span>GARAGE</span></h1>
      <div className="landing-notes"><p>Un nouveau standard<br />pour l’entretien automobile</p><p>Précision, confiance et soin<br />pour chaque intervention</p></div>
      <p className="landing-copy"><span className="landing-copy-line"><span>Un garage nouvelle génération</span></span><span className="landing-copy-line"><span>pour ceux qui veulent une voiture</span></span><span className="landing-copy-line"><span>mieux entretenue, mieux comprise</span></span><span className="landing-copy-line"><span>et prête pour chaque route.</span></span></p>
      <a className="landing-scroll" href="#second-page"><span>Découvrir</span><ArrowDown size={16} /></a>
    </section>

    <section id="second-page" className="reference-hero"><div className="hero-kicker"><span /> Garage automobile · Antsirabe</div><h1>Une nouvelle<br /><em>façon</em> de prendre<br /><b>la route.</b></h1><p>Soa Garage accompagne votre voiture avec une attention précise, du premier diagnostic jusqu’au dernier détail.</p><a className="scroll-cue" href="#chapters"><span>Découvrir</span><ArrowDown size={16} /></a><div className="hero-art"><div className="hero-red" /><div className="hero-blue" /><div className="hero-image"><img src="/garage-opening.jpg" alt="Atelier automobile Soa Garage" /></div></div></section>

    <section id="chapters" className="intro-band"><span>Le garage, autrement</span><h2>Chaque intervention<br />a son <i>moment.</i></h2><p>Une expérience pensée comme un parcours : on observe, on explique, on agit.</p></section>
    <ScrollChapters />

    <section id="promise" className="promise"><div className="promise-index">Soa<br />Garage</div><div><span>Notre approche</span><h2>La confiance se<br /><i>construit</i> sous le capot.</h2></div><p>Votre véhicule mérite mieux qu’une intervention rapide et impersonnelle. Nous prenons le temps de faire les choses correctement, avec des explications simples et un résultat qui se ressent sur la route.</p></section>

    <section id="contact" className="contact-scene"><div className="contact-top"><span>Prendre contact</span><p>Un besoin, une question ou une révision à prévoir ?</p></div><h2>Rendez-vous<br /><i>sur la route.</i></h2><div className="contact-actions"><a href="tel:+261343058072"><Phone size={16} />034 30 580 72</a><a href="tel:+261340872261"><Phone size={16} />034 08 722 61</a><a href="mailto:contact.soa.garage@gmail.com"><Mail size={16} />contact.soa.garage@gmail.com</a><a href="https://www.facebook.com/p/Soa-garage-100064834398054/?locale=fr_FR" target="_blank" rel="noreferrer"><ExternalLink size={16} />Facebook</a></div></section>
    <footer><span>© 2026 Soa Garage</span><span>Maintenance · Réparation · Vulcanisation · Lavage</span></footer>
  </main>
  </>;
}

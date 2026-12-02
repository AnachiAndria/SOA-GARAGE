"use client";

import { useEffect, useState, type CSSProperties } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ExternalLink,
  Mail,
  Phone,
} from "lucide-react";

const chapters = [
  {
    no: "01",
    title: "Maintenance",
    eyebrow: "Prévenir",
    text: "Les bons gestes au bon moment pour garder votre véhicule fiable, jour après jour.",
    color: "red",
  },
  {
    no: "02",
    title: "Réparation",
    eyebrow: "Comprendre",
    text: "Un diagnostic clair et une intervention précise, sans jargon inutile.",
    color: "blue",
  },
  {
    no: "03",
    title: "Vulcanisation",
    eyebrow: "Adhérer",
    text: "Pneus, crevaisons et contrôle : la sécurité commence par le contact avec la route.",
    color: "red",
  },
  {
    no: "04",
    title: "Lavage",
    eyebrow: "Révéler",
    text: "La finition qui redonne à votre voiture le plaisir de sortir.",
    color: "blue",
  },
];

function ScrollChapters() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            setActive(Number((entry.target as HTMLElement).dataset.chapter));
        }),
      { rootMargin: "-42% 0px -42% 0px" },
    );
    document
      .querySelectorAll("[data-chapter]")
      .forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  const chapter = chapters[active];
  return (
    <section className="chapter-track">
      <div className="chapter-sticky">
        <div className={`chapter-visual ${chapter.color}`}>
          <img src="/garage.jpg" alt="Soa Garage" />
          <div className="chapter-overlay" />
          <div className="chapter-big-no">{chapter.no}</div>
          <div className="chapter-copy">
            <span>Soa Garage · Antsirabe</span>
            <strong>
              {chapter.eyebrow}
              <br />
              <i>{chapter.title}</i>
            </strong>
          </div>
        </div>
        <div className="chapter-progress">
          {chapters.map((item, index) => (
            <span key={item.no} className={index === active ? "active" : ""} />
          ))}
        </div>
      </div>
      <div className="chapter-list">
        {chapters.map((item, index) => (
          <article
            key={item.no}
            data-chapter={index}
            className={`chapter-item ${index === active ? "active" : ""}`}
          >
            <span className={`chapter-no ${item.color}`}>{item.no}</span>
            <div>
              <p>{item.eyebrow}</p>
              <h3>{item.title}</h3>
              <div className="chapter-line" />
              <span>{item.text}</span>
              <a href="#contact">
                En savoir plus <ArrowUpRight size={15} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ScrollRim() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollableHeight = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      setProgress(Math.min(1, Math.max(0, window.scrollY / scrollableHeight)));
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div className="scroll-rim" aria-hidden="true">
      <div
        className="scroll-rim-wheel"
        style={{ "--scroll-progress": progress } as CSSProperties}
      >
        <span className="scroll-rim-spoke scroll-rim-spoke-one" />
        <span className="scroll-rim-spoke scroll-rim-spoke-two" />
        <span className="scroll-rim-hub" />
        <span className="scroll-rim-marker-track">
          <span className="scroll-rim-marker" />
        </span>
      </div>
      <span className="scroll-rim-value">{Math.round(progress * 100)}%</span>
    </div>
  );
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [showLoader, setShowLoader] = useState(true);
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const previousScrollRestoration = window.history.scrollRestoration;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.history.scrollRestoration = "manual";
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    const blockScroll = (event: Event) => event.preventDefault();
    const blockKeyboardScroll = (event: KeyboardEvent) => {
      if (
        [
          " ",
          "ArrowDown",
          "ArrowUp",
          "PageDown",
          "PageUp",
          "Home",
          "End",
        ].includes(event.key)
      )
        event.preventDefault();
    };
    window.addEventListener("wheel", blockScroll, { passive: false });
    window.addEventListener("touchmove", blockScroll, { passive: false });
    window.addEventListener("keydown", blockKeyboardScroll);
    let removeLoaderTimer: number | undefined;
    const timer = window.setTimeout(
      () => {
        root.style.overflow = previousRootOverflow;
        body.style.overflow = previousBodyOverflow;
        window.removeEventListener("wheel", blockScroll);
        window.removeEventListener("touchmove", blockScroll);
        window.removeEventListener("keydown", blockKeyboardScroll);
        setLoading(false);
        removeLoaderTimer = window.setTimeout(
          () => setShowLoader(false),
          reducedMotion ? 200 : 900,
        );
      },
      reducedMotion ? 250 : 4500,
    );
    return () => {
      window.clearTimeout(timer);
      if (removeLoaderTimer) window.clearTimeout(removeLoaderTimer);
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
      window.history.scrollRestoration = previousScrollRestoration;
      window.removeEventListener("wheel", blockScroll);
      window.removeEventListener("touchmove", blockScroll);
      window.removeEventListener("keydown", blockKeyboardScroll);
    };
  }, []);

  useEffect(() => {
    const returnToStart = () =>
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") returnToStart();
    };
    window.addEventListener("pageshow", returnToStart);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.removeEventListener("pageshow", returnToStart);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    const secondPage = document.getElementById("second-page");
    const nextPage = document.getElementById("chapters");
    if (!secondPage || !nextPage) return;

    const updateSecondPage = () => {
      const position = secondPage.getBoundingClientRect();
      if (position.top <= window.innerHeight * 0.04) {
        secondPage.classList.add("second-page-ready");
      }
      const nextPageCoverage = Math.min(
        1,
        Math.max(
          0,
          (window.innerHeight - nextPage.getBoundingClientRect().top) /
            window.innerHeight,
        ),
      );
      const downwardExitProgress = Math.min(
        1,
        Math.max(0, (nextPageCoverage - 0.2) / 0.8),
      );
      const firstPageCoverage = Math.min(
        1,
        Math.max(0, position.top / window.innerHeight),
      );
      const upwardExitProgress = Math.min(1, firstPageCoverage / 0.95);
      secondPage.style.setProperty(
        "--second-exit",
        Math.max(downwardExitProgress, upwardExitProgress).toString(),
      );
    };

    window.addEventListener("scroll", updateSecondPage, { passive: true });
    window.addEventListener("resize", updateSecondPage);
    updateSecondPage();
    return () => {
      window.removeEventListener("scroll", updateSecondPage);
      window.removeEventListener("resize", updateSecondPage);
    };
  }, []);

  useEffect(() => {
    const stage = document.getElementById("contact-stage");
    const panel = document.getElementById("contact");
    if (!stage || !panel) return;

    const updateDoors = () => {
      const rect = stage.getBoundingClientRect();
      const total = Math.max(1, stage.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, (-rect.top / total) * 1.5));
      panel.style.setProperty("--door", progress.toString());
    };

    window.addEventListener("scroll", updateDoors, { passive: true });
    window.addEventListener("resize", updateDoors);
    updateDoors();
    return () => {
      window.removeEventListener("scroll", updateDoors);
      window.removeEventListener("resize", updateDoors);
    };
  }, []);

  const contactFace = (
    <div className="door-content">
      <div className="contact-top">
        <span>Prendre contact</span>
        <p>Un besoin, une question ou une révision à prévoir ?</p>
      </div>
      <h2>
        Rendez-vous
        <br />
        <i>sur la route.</i>
      </h2>
      <div className="contact-actions">
        <a href="tel:+261343058072">
          <Phone size={16} />
          034 30 580 72
        </a>
        <a href="tel:+261340872261">
          <Phone size={16} />
          034 08 722 61
        </a>
        <a href="mailto:contact.soa.garage@gmail.com">
          <Mail size={16} />
          contact.soa.garage@gmail.com
        </a>
        <a
          href="https://www.facebook.com/p/Soa-garage-100064834398054/?locale=fr_FR"
          target="_blank"
          rel="noreferrer"
        >
          <ExternalLink size={16} />
          Facebook
        </a>
      </div>
    </div>
  );

  return (
    <>
      {showLoader && (
        <div
          className="site-loader"
          role="status"
          aria-label="Chargement de Soa Garage"
        >
          <img
            src="/soa-garage-hero.png"
            alt=""
            className="loader-background"
          />
          <div className="loader-shade" />
          <div className="loader-brand">
            <span>
              {Array.from("SOA").map((letter, index) => (
                <i
                  key={`soa-${index}`}
                  style={
                    {
                      "--loader-delay": `${350 + index * 120}ms`,
                    } as CSSProperties
                  }
                >
                  {letter}
                </i>
              ))}
            </span>
            <span>
              {Array.from("GARAGE").map((letter, index) => (
                <i
                  key={`garage-${index}`}
                  style={
                    {
                      "--loader-delay": `${720 + index * 120}ms`,
                    } as CSSProperties
                  }
                >
                  {letter}
                </i>
              ))}
            </span>
          </div>
          <p>Soa Garage · Antsirabe</p>
        </div>
      )}
      <main className={`reference-site ${loading ? "is-loading" : "is-ready"}`}>
        <ScrollRim />
        <section id="home" className="landing-hero">
          <img
            src="/soa-garage-hero.png"
            alt="Voiture dans un atelier automobile moderne"
            className="landing-background"
          />
          <div className="landing-shade" />
          <a href="#contact" className="landing-order">
            Rendez-vous
          </a>
          <h1>
            <span>SOA</span>
            <span>GARAGE</span>
          </h1>
          <div className="landing-notes">
            <p>
              Un nouveau standard
              <br />
              pour l’entretien automobile
            </p>
            <p>
              Précision, confiance et soin
              <br />
              pour chaque intervention
            </p>
          </div>
          <p className="landing-copy">
            <span className="landing-copy-line">
              <span>Un garage nouvelle génération</span>
            </span>
            <span className="landing-copy-line">
              <span>pour ceux qui veulent une voiture</span>
            </span>
            <span className="landing-copy-line">
              <span>mieux entretenue, mieux comprise</span>
            </span>
            <span className="landing-copy-line">
              <span>et prête pour chaque route.</span>
            </span>
          </p>
          <a className="landing-scroll" href="#second-page">
            <span>Découvrir</span>
            <ArrowDown size={16} />
          </a>
        </section>

        <div className="second-page-stage">
          <section id="second-page" className="reference-hero">
            <div className="hero-kicker">
              <span /> Garage automobile · Antsirabe
            </div>
            <h1>
              Une nouvelle
              <br />
              <em>façon</em> de prendre
              <br />
              <b>la route.</b>
            </h1>
            <p>
              Soa Garage accompagne votre voiture avec une attention précise, du
              premier diagnostic jusqu’au dernier détail.
            </p>
            {/* <a className="scroll-cue" href="#chapters">
            <ArrowDown size={16} />
          </a> */}
            <div className="hero-art">
              <div className="hero-red" />
              <div className="hero-blue" />
              <div className="hero-image">
                <img
                  src="/garage-opening.jpg"
                  alt="Atelier automobile Soa Garage"
                />
              </div>
            </div>
          </section>
        </div>

        <section id="chapters" className="intro-band">
          <span>Le garage, autrement</span>
          <h2>
            Chaque intervention
            <br />a son <i>moment.</i>
          </h2>
        </section>
        <ScrollChapters />

        <section id="promise" className="promise">
          <div className="promise-index">
            Soa
            <br />
            Garage
          </div>
          <div>
            <span>Notre approche</span>
            <h2>
              La confiance se
              <br />
              <i>construit</i> sous le capot.
            </h2>
          </div>
        </section>

        <div id="contact-stage" className="contact-stage">
          <section id="contact" className="contact-scene">
            <div className="door door-left">
              <div className="door-face">{contactFace}</div>
            </div>
            <div className="door door-right" aria-hidden="true">
              <div className="door-face">{contactFace}</div>
            </div>
          </section>
        </div>
        <footer>
          <span>© 2026 Soa Garage</span>
          <span>Maintenance · Réparation · Vulcanisation · Lavage</span>
        </footer>
      </main>
    </>
  );
}

import * as React from "react";
import { Link, useParams } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getAdjacentCaseStudies, getCaseStudyBySlug } from "@/data/caseStudies";
import type { CaseStudy, CaseStudyImage } from "@/types/caseStudy";
import { CaseStudySections } from "./CaseStudySections";
import { Marked } from "@/components/PenMarks";
import { ImageLightbox } from "./ImageLightbox";
import { NotFoundSheet } from "./NotFoundSheet";
import "./caseStudy.css";

gsap.registerPlugin(ScrollTrigger);

const FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=DM+Serif+Display:ital@0;1&family=Poppins:wght@300;400;500;600&display=swap";

function buildToc(cs: CaseStudy) {
  const items: { id: string; label: string }[] = [{ id: "overview", label: "TL;DR" }];
  if (cs.problem) items.push({ id: "problem", label: "Problem" });
  if (cs.goals) items.push({ id: "goals", label: "Goals" });
  if (cs.research) items.push({ id: "research", label: "Research" });
  if (cs.personas) items.push({ id: "personas", label: "Personas" });
  if (cs.definition) items.push({ id: "definition", label: "Definition & IA" });
  if (cs.ideation) items.push({ id: "ideation", label: "Ideation" });
  if (cs.designSystem) items.push({ id: "design-system", label: "Design System" });
  if (cs.testing) items.push({ id: "testing", label: "Testing" });
  if (cs.finalSolution) items.push({ id: "solution", label: "Final Solution" });
  if (cs.results) items.push({ id: "results", label: "Results" });
  return items;
}

export default function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const cs = getCaseStudyBySlug(slug);
  const rootRef = React.useRef<HTMLDivElement>(null);

  const [progress, setProgress] = React.useState(0);
  const [activeId, setActiveId] = React.useState("overview");
  const [mobileTocOpen, setMobileTocOpen] = React.useState(false);
  const [zoomImage, setZoomImage] = React.useState<CaseStudyImage | null>(null);

  // Scroll to top on entering /work/:slug & update runtime title/meta fallback
  React.useEffect(() => {
    window.scrollTo(0, 0);
    if (!cs) return;
    const prevTitle = document.title;
    document.title = `${cs.title} · Case Study · Anubhav Raj`;

    if (!document.querySelector('link[href*="DM+Serif+Display"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = FONTS_HREF;
      document.head.appendChild(link);
    }

    return () => {
      document.title = prevTitle;
    };
  }, [cs]);

  // Reading progress + scrollspy
  React.useEffect(() => {
    if (!cs) return;
    const toc = buildToc(cs);

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target.id) setActiveId(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    toc.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [cs]);

  // GSAP subtle scroll-reveal with gsap.context() cleanup & reduced-motion support
  React.useEffect(() => {
    if (!cs || !rootRef.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const heroStrokes = rootRef.current?.querySelectorAll(".cs-hero .mgn-draw");
      if (heroStrokes && heroStrokes.length > 0) {
        gsap.fromTo(
          heroStrokes,
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.75, ease: "power2.inOut", stagger: 0.14, delay: 0.2 }
        );
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((sec) => {
        gsap.fromTo(
          sec,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power2.out",
            scrollTrigger: { trigger: sec, start: "top 86%", once: true },
          }
        );

        const strokes = sec.querySelectorAll(".mgn-draw");
        if (strokes.length > 0) {
          gsap.fromTo(
            strokes,
            { strokeDashoffset: 1 },
            {
              strokeDashoffset: 0,
              duration: 0.75,
              ease: "power2.inOut",
              stagger: 0.12,
              delay: 0.15,
              scrollTrigger: { trigger: sec, start: "top 86%", once: true },
            }
          );
        }
      });
    }, rootRef);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [cs]);

  if (!cs) return <NotFoundSheet />;

  const toc = buildToc(cs);
  const { prev, next } = getAdjacentCaseStudies(cs.slug);
  const backTarget = typeof cs.homeIndex === "number" ? `/#case-${cs.homeIndex}` : "/";

  return (
    <div
      ref={rootRef}
      className="cs-root"
      style={{ "--cs-accent": cs.accent } as React.CSSProperties}
    >
      <div className="cs-grain" aria-hidden="true" />

      {/* Sticky Top Bar + Reading Progress */}
      <header className="cs-topbar">
        <div className="cs-topbar-inner">
          <Link to={backTarget} className="cs-back-link">
            ← back to all work
          </Link>
          <span className="cs-topbar-title cs-hand">{cs.title}</span>
        </div>
        <div
          className="cs-progress"
          role="progressbar"
          aria-label="Reading progress"
          aria-valuenow={Math.round(progress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          style={{ transform: `scaleX(${progress})` }}
        />
      </header>

      {/* Mobile Collapsible TOC */}
      <div className="cs-mobile-toc">
        <button
          type="button"
          className="cs-mobile-toc-btn"
          aria-expanded={mobileTocOpen}
          aria-controls="cs-mobile-toc-list"
          onClick={() => setMobileTocOpen((v) => !v)}
        >
          <span>Contents · {toc.find((t) => t.id === activeId)?.label || "TL;DR"}</span>
          <span>{mobileTocOpen ? "−" : "+"}</span>
        </button>
        {mobileTocOpen && (
          <nav id="cs-mobile-toc-list" aria-label="Case study sections" className="cs-mobile-toc-nav">
            {toc.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeId === item.id ? "is-active" : undefined}
                onClick={() => setMobileTocOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>

      {/* 1. Hero */}
      <section className="cs-hero">
        <div className="cs-hero-grid">
          <div className="cs-hero-copy">
            <span className="cs-hand cs-hero-kicker">
              {cs.industry} · {cs.year}
            </span>
            <h1 className="cs-display cs-hero-title">{cs.title}</h1>
            <p className="cs-hero-tagline">
              <Marked text={cs.tagline} seed={3} />
            </p>

            <dl className="cs-meta-strip">
              <div>
                <dt>Role</dt>
                <dd>{cs.role}</dd>
              </div>
              <div>
                <dt>Timeline</dt>
                <dd>{cs.duration}</dd>
              </div>
              <div>
                <dt>Team</dt>
                <dd>{cs.team}</dd>
              </div>
              <div>
                <dt>Platform</dt>
                <dd>{cs.platform}</dd>
              </div>
              <div>
                <dt>Tools</dt>
                <dd>{cs.tools.join(" · ")}</dd>
              </div>
            </dl>
          </div>

          <div className="cs-hero-media">
            <button
              type="button"
              className={`cs-zoom-btn ${cs.coverImage.phone ? "cs-zoom-btn-phone" : ""}`}
              onClick={() => setZoomImage(cs.coverImage)}
              aria-label={`Zoom cover screen: ${cs.coverImage.alt}`}
            >
              <img
                src={cs.coverImage.src}
                alt={cs.coverImage.alt}
                width={cs.coverImage.width}
                height={cs.coverImage.height}
                loading="eager"
                decoding="async"
                style={
                  cs.coverImage.aspectRatio
                    ? { aspectRatio: cs.coverImage.aspectRatio }
                    : undefined
                }
              />
            </button>
          </div>
        </div>
      </section>

      {/* Main Content + Desktop Sticky Scrollspy TOC */}
      <div className="cs-layout">
        <aside className="cs-toc" aria-label="Table of contents">
          <p className="cs-hand cs-toc-head">in this study</p>
          <nav>
            <ul>
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={activeId === item.id ? "is-active" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <main className="cs-main">
          <CaseStudySections cs={cs} onZoom={setZoomImage} />
        </main>
      </div>

      {/* 13. Next / Previous & CTA Footer */}
      <footer className="cs-footer">
        <div className="cs-col cs-footer-inner">
          {(prev || next) && (
            <nav className="cs-adj-nav" aria-label="Adjacent case studies">
              {prev ? (
                <Link to={`/work/${prev.slug}`} className="cs-adj-link">
                  <span className="cs-hand">← previous</span>
                  <strong className="cs-display">{prev.title}</strong>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link to={`/work/${next.slug}`} className="cs-adj-link cs-adj-next">
                  <span className="cs-hand">next →</span>
                  <strong className="cs-display">{next.title}</strong>
                </Link>
              )}
            </nav>
          )}

          <div className="cs-cta-box">
            <p className="cs-hand cs-cta-kicker">let’s work together</p>
            <h2 className="cs-display cs-cta-title">
              Need a designer who also ships the build?
            </h2>
            <div className="cs-cta-actions">
              <a href="mailto:anubhav0427@gmail.com" className="cs-cta-btn">
                anubhav0427@gmail.com →
              </a>
              <Link to={backTarget} className="cs-back-btn">
                ← back to all work
              </Link>
            </div>
            {(cs.liveUrl || cs.behanceUrl) && (
              <p className="cs-behance-note">
                {cs.liveUrl && (
                  <>
                    <a href={cs.liveUrl} target="_blank" rel="noreferrer">
                      Open Live Prototype ↗
                    </a>
                    {cs.behanceUrl && " · "}
                  </>
                )}
                {cs.behanceUrl && (
                  <a href={cs.behanceUrl} target="_blank" rel="noreferrer">
                    View on Behance ↗
                  </a>
                )}
              </p>
            )}
          </div>
        </div>
      </footer>

      <ImageLightbox image={zoomImage} onClose={() => setZoomImage(null)} />
    </div>
  );
}

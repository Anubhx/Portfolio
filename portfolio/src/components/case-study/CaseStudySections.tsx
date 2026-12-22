import * as React from "react";
import type { CaseStudy, CaseStudyImage } from "@/types/caseStudy";
import { Marked } from "@/components/PenMarks";

type ZoomHandler = (img: CaseStudyImage) => void;

function ZoomableImage({
  image,
  onZoom,
  eager = false,
  className = "",
}: {
  image: CaseStudyImage;
  onZoom: ZoomHandler;
  eager?: boolean;
  className?: string;
}) {
  return (
    <figure className={`cs-figure ${className}`}>
      <button
        type="button"
        className={`cs-zoom-btn ${image.phone ? "cs-zoom-btn-phone" : ""}`}
        onClick={() => onZoom(image)}
        aria-label={`Zoom image: ${image.alt}`}
      >
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          style={image.aspectRatio ? { aspectRatio: image.aspectRatio } : undefined}
        />
        <span className="cs-zoom-hint" aria-hidden="true">
          click to zoom
        </span>
      </button>
      {image.caption && <figcaption className="cs-figcaption">{image.caption}</figcaption>}
    </figure>
  );
}

export function CaseStudySections({
  cs,
  onZoom,
}: {
  cs: CaseStudy;
  onZoom: ZoomHandler;
}) {
  return (
    <div className="cs-sections">
      {/* 2. TL;DR / Overview */}
      <section id="overview" className="cs-sec" data-reveal>
        <div className="cs-col">
          <span className="cs-eyebrow cs-hand">01 · overview</span>
          <h2 className="cs-h2 cs-display">TL;DR</h2>
          <p className="cs-lead">
            <Marked text={cs.tldr} seed={11} />
          </p>
          {cs.metrics.length > 0 && (
            <div className="cs-metrics-grid">
              {cs.metrics.slice(0, 3).map((m, i) => (
                <div className="cs-metric-card" key={i}>
                  <span className="cs-metric-val cs-hand">{m.value}</span>
                  <span className="cs-metric-lbl">{m.label}</span>
                  {m.note && <span className="cs-metric-note">{m.note}</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Problem statement & business context */}
      {cs.problem && (
        <section id="problem" className="cs-sec cs-sec-night" data-reveal>
          <div className="cs-col">
            <span className="cs-eyebrow cs-hand">02 · context</span>
            <h2 className="cs-h2 cs-display">The Problem</h2>
            <p className="cs-body">
              <Marked text={cs.problem.summary} seed={21} />
            </p>
            <p className="cs-body cs-muted">
              <Marked text={cs.problem.businessContext} seed={27} />
            </p>
            {cs.problem.points && cs.problem.points.length > 0 && (
              <ul className="cs-list">
                {cs.problem.points.map((pt, i) => (
                  <li key={i}>
                    <Marked text={pt} seed={31 + i * 3} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {/* 4. Goals & success metrics */}
      {cs.goals && (
        <section id="goals" className="cs-sec" data-reveal>
          <div className="cs-col">
            <span className="cs-eyebrow cs-hand">03 · direction</span>
            <h2 className="cs-h2 cs-display">Goals &amp; Success Metrics</h2>
            {cs.goals.intro && (
              <p className="cs-body">
                <Marked text={cs.goals.intro} seed={41} />
              </p>
            )}
            <div className="cs-two-col">
              <div className="cs-card">
                <h3 className="cs-h3">Objectives</h3>
                <ul className="cs-list">
                  {cs.goals.objectives.map((o, i) => (
                    <li key={i}>
                      <Marked text={o} seed={45 + i * 3} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="cs-card">
                <h3 className="cs-h3">Success Criteria</h3>
                <ul className="cs-list">
                  {cs.goals.successMetrics.map((m, i) => (
                    <li key={i}>
                      <Marked text={m} seed={57 + i * 3} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. Research */}
      {cs.research && (
        <section id="research" className="cs-sec" data-reveal>
          <div className="cs-col">
            <span className="cs-eyebrow cs-hand">04 · discovery</span>
            <h2 className="cs-h2 cs-display">Research &amp; Insights</h2>
            <p className="cs-body">
              <Marked text={cs.research.intro} seed={69} />
            </p>
            {cs.research.methods.length > 0 && (
              <div className="cs-chips" aria-label="Research methods">
                {cs.research.methods.map((m, i) => (
                  <span className="cs-chip" key={i}>
                    {m}
                  </span>
                ))}
              </div>
            )}
            <div className="cs-insights">
              {cs.research.insights.map((ins, i) => (
                <article className="cs-insight" key={i}>
                  <div className="cs-insight-head">
                    <h3 className="cs-h3">{ins.title}</h3>
                    {ins.stat && <span className="cs-hand cs-insight-stat">{ins.stat}</span>}
                  </div>
                  <p className="cs-body">
                    <Marked text={ins.detail} seed={73 + i * 5} />
                  </p>
                  {ins.quote && (
                    <blockquote className="cs-quote">
                      <p>
                        “<Marked text={ins.quote.text} seed={89 + i * 5} />”
                      </p>
                      <cite>- {ins.quote.attribution}</cite>
                    </blockquote>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Personas / User Journey */}
      {cs.personas && (
        <section id="personas" className="cs-sec cs-sec-night" data-reveal>
          <div className="cs-col">
            <span className="cs-eyebrow cs-hand">05 · people</span>
            <h2 className="cs-h2 cs-display">Who We Designed For</h2>
            {cs.personas.intro && (
              <p className="cs-body">
                <Marked text={cs.personas.intro} seed={103} />
              </p>
            )}
            <div className="cs-two-col">
              {cs.personas.items.map((p, i) => (
                <article className="cs-card cs-card-dark" key={i}>
                  <h3 className="cs-h3">{p.name}</h3>
                  <p className="cs-hand cs-persona-role">{p.role}</p>
                  <p className="cs-body cs-small">
                    <Marked text={p.context} seed={107 + i * 7} />
                  </p>
                  <h4 className="cs-h4">Pain points</h4>
                  <ul className="cs-list cs-small">
                    {p.painPoints.map((pt, j) => (
                      <li key={j}>
                        <Marked text={pt} seed={115 + i * 7 + j} />
                      </li>
                    ))}
                  </ul>
                  <h4 className="cs-h4">Needs</h4>
                  <ul className="cs-list cs-small">
                    {p.needs.map((n, j) => (
                      <li key={j}>
                        <Marked text={n} seed={127 + i * 7 + j} />
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
          {cs.personas.diagram && (
            <div className="cs-breakout">
              <ZoomableImage image={cs.personas.diagram} onZoom={onZoom} />
            </div>
          )}
        </section>
      )}

      {/* 7. Problem Definition: HMW & IA */}
      {cs.definition && (
        <section id="definition" className="cs-sec" data-reveal>
          <div className="cs-col">
            <span className="cs-eyebrow cs-hand">06 · framing</span>
            <h2 className="cs-h2 cs-display">Problem Definition &amp; IA</h2>
            <div className="cs-hmw-list">
              {cs.definition.hmw.map((q, i) => (
                <div className="cs-hmw" key={i}>
                  <span className="cs-hand cs-hmw-tag">HMW</span>
                  <p className="cs-body">
                    <Marked text={q} seed={141 + i * 3} />
                  </p>
                </div>
              ))}
            </div>
            {cs.definition.iaNotes.length > 0 && (
              <ul className="cs-list">
                {cs.definition.iaNotes.map((n, i) => (
                  <li key={i}>
                    <Marked text={n} seed={153 + i * 3} />
                  </li>
                ))}
              </ul>
            )}
          </div>
          {cs.definition.userFlowImage && (
            <div className="cs-breakout">
              <ZoomableImage image={cs.definition.userFlowImage} onZoom={onZoom} />
            </div>
          )}
        </section>
      )}

      {/* 8. Ideation */}
      {cs.ideation && (
        <section id="ideation" className="cs-sec" data-reveal>
          <div className="cs-col">
            <span className="cs-eyebrow cs-hand">07 · exploration</span>
            <h2 className="cs-h2 cs-display">Ideation &amp; Progression</h2>
            <p className="cs-body">
              <Marked text={cs.ideation.summary} seed={167} />
            </p>
            {cs.ideation.notes && cs.ideation.notes.length > 0 && (
              <ul className="cs-list cs-muted">
                {cs.ideation.notes.map((n, i) => (
                  <li key={i}>
                    <Marked text={n} seed={173 + i * 3} />
                  </li>
                ))}
              </ul>
            )}
          </div>
          {cs.ideation.beforeAfter && (
            <div className="cs-breakout">
              <p className="cs-hand cs-compare-label">{cs.ideation.beforeAfter.label}</p>
              <div className="cs-compare-grid">
                <ZoomableImage image={cs.ideation.beforeAfter.before} onZoom={onZoom} />
                <ZoomableImage image={cs.ideation.beforeAfter.after} onZoom={onZoom} />
              </div>
            </div>
          )}
          {cs.ideation.gallery && cs.ideation.gallery.length > 0 && (
            <div className="cs-breakout cs-gallery">
              {cs.ideation.gallery.map((img, i) => (
                <ZoomableImage key={i} image={img} onZoom={onZoom} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* 9. Design System & UI */}
      {cs.designSystem && (
        <section id="design-system" className="cs-sec cs-sec-night" data-reveal>
          <div className="cs-col">
            <span className="cs-eyebrow cs-hand">08 · craft</span>
            <h2 className="cs-h2 cs-display">Design System &amp; UI</h2>
            <p className="cs-body">
              <Marked text={cs.designSystem.summary} seed={181} />
            </p>
            <div className="cs-two-col">
              <div className="cs-card cs-card-dark">
                <h3 className="cs-h3">Typography</h3>
                <div className="cs-token-list">
                  {cs.designSystem.typography.map((t, i) => (
                    <div key={i} className="cs-token-row">
                      <strong>{t.role}</strong>
                      <span>{t.specimen}</span>
                      <small>{t.note}</small>
                    </div>
                  ))}
                </div>
              </div>
              <div className="cs-card cs-card-dark">
                <h3 className="cs-h3">Color Tokens</h3>
                <div className="cs-swatch-list">
                  {cs.designSystem.colors.map((c, i) => (
                    <div key={i} className="cs-swatch-row">
                      <span
                        className="cs-swatch-dot"
                        style={{ backgroundColor: c.value }}
                        aria-hidden="true"
                      />
                      <div>
                        <strong>{c.name}</strong> <code>{c.value}</code>
                        <p>{c.usage}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {cs.designSystem.annotatedScreens && cs.designSystem.annotatedScreens.length > 0 && (
            <div
              className={`cs-breakout cs-gallery ${
                cs.designSystem.annotatedScreens.length === 1 ? "cs-gallery-single" : ""
              }`}
            >
              {cs.designSystem.annotatedScreens.map((img, i) => (
                <ZoomableImage key={i} image={img} onZoom={onZoom} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* 10. Prototype & Usability Testing */}
      {cs.testing && (
        <section id="testing" className="cs-sec" data-reveal>
          <div className="cs-col">
            <span className="cs-eyebrow cs-hand">09 · validation</span>
            <h2 className="cs-h2 cs-display">Testing &amp; Iterations</h2>
            <p className="cs-body">
              <Marked text={cs.testing.summary} seed={191} />
            </p>
            <div className="cs-iterations">
              {cs.testing.iterations.map((it, i) => (
                <article className="cs-card" key={i}>
                  <h3 className="cs-h3">{it.title}</h3>
                  <dl className="cs-dl">
                    <dt>Finding</dt>
                    <dd>
                      <Marked text={it.finding} seed={197 + i * 7} />
                    </dd>
                    <dt>What changed</dt>
                    <dd>
                      <Marked text={it.change} seed={199 + i * 7} />
                    </dd>
                    <dt>Why</dt>
                    <dd>
                      <Marked text={it.why} seed={201 + i * 7} />
                    </dd>
                  </dl>
                  {(it.before || it.after) && (
                    <div className="cs-iter-compare">
                      {it.before && (
                        <div className="cs-iter-col">
                          <span className="cs-hand cs-iter-badge">{it.compareLabels?.[0] ?? "Before testing"}</span>
                          <ZoomableImage image={it.before} onZoom={onZoom} />
                        </div>
                      )}
                      {it.after && (
                        <div className="cs-iter-col">
                          <span className="cs-hand cs-iter-badge cs-iter-after">{it.compareLabels?.[1] ?? "After iteration"}</span>
                          <ZoomableImage image={it.after} onZoom={onZoom} />
                        </div>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 11. Final Solution */}
      {cs.finalSolution && (
        <section id="solution" className="cs-sec" data-reveal>
          <div className="cs-col">
            <span className="cs-eyebrow cs-hand">10 · shipped</span>
            <h2 className="cs-h2 cs-display">Final Solution</h2>
            <p className="cs-body">
              <Marked text={cs.finalSolution.summary} seed={211} />
            </p>
          </div>
          {cs.finalSolution.screens.length > 0 && (
            <div className="cs-breakout cs-screens-grid">
              {cs.finalSolution.screens.map((img, i) => (
                <ZoomableImage key={i} image={img} onZoom={onZoom} />
              ))}
            </div>
          )}
          {cs.finalSolution.figmaEmbedUrl && (
            <div className="cs-breakout">
              <div className="cs-embed-wrap">
                <iframe
                  title={`${cs.title} interactive prototype`}
                  src={cs.finalSolution.figmaEmbedUrl}
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </div>
          )}
        </section>
      )}

      {/* 12. Results & Impact */}
      {cs.results && (
        <section id="results" className="cs-sec cs-sec-night" data-reveal>
          <div className="cs-col">
            <span className="cs-eyebrow cs-hand">11 · impact</span>
            <h2 className="cs-h2 cs-display">Results &amp; Learnings</h2>
            <p className="cs-body">
              <Marked text={cs.results.summary} seed={223} />
            </p>
            {cs.results.outcomes.length > 0 && (
              <div className="cs-metrics-grid">
                {cs.results.outcomes.map((o, i) => (
                  <div className="cs-metric-card cs-metric-dark" key={i}>
                    <span className="cs-metric-val cs-hand">{o.value}</span>
                    <span className="cs-metric-lbl">{o.label}</span>
                  </div>
                ))}
              </div>
            )}
            <div className="cs-two-col">
              <div className="cs-card cs-card-dark">
                <h3 className="cs-h3">Key Learnings</h3>
                <ul className="cs-list cs-small">
                  {cs.results.learnings.map((l, i) => (
                    <li key={i}>
                      <Marked text={l} seed={229 + i * 3} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="cs-card cs-card-dark">
                <h3 className="cs-h3">What I’d Do Differently &amp; Next</h3>
                <ul className="cs-list cs-small">
                  {[...cs.results.differently, ...cs.results.nextSteps].map((n, i) => (
                    <li key={i}>
                      <Marked text={n} seed={241 + i * 3} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

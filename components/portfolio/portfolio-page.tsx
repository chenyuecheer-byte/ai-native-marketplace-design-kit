import Image from "next/image";
import Link from "next/link";
import {
  Accessibility,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Camera,
  Check,
  CircleDot,
  FileText,
  GitBranch,
  Github,
  Layers3,
  LayoutGrid,
  MessageCircle,
  Monitor,
  PackageSearch,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Tablet,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";

const repoUrl = "https://github.com/chenyuecheer-byte/ai-native-marketplace-design-kit";
const evaluationUrl = `${repoUrl}/blob/main/evaluation/reports/phase2-evaluation.md`;
const liveUrl = "https://ai-native-marketplace-design-kit.vercel.app";

const sections = [
  ["opportunity", "Problem"],
  ["role", "Role"],
  ["experience", "Experience"],
  ["system", "System"],
  ["knowledge", "Knowledge"],
  ["ai-workflow", "AI workflow"],
  ["before-after", "Before / after"],
  ["adaptive", "Adaptive"],
  ["evaluation", "Evaluation"],
  ["limits", "Limits"],
];

const decisions = [
  {
    number: "01",
    title: "Three columns at tablet width",
    finding: "At 834px, two product cards grew to about 385px each and pushed ten products into a 6,270px page.",
    decision: "The 821–940px range now uses three columns. Cards stay readable while the browse page drops to 5,336px and users compare four rows instead of five.",
    proof: "Evidence: browser before/after capture + measured page height.",
    tone: "lime",
  },
  {
    number: "02",
    title: "Commercial context in the first viewport",
    finding: "Tablet listing detail stacked a full-width gallery above price, condition, seller and CTA.",
    decision: "At 834px the detail page now uses a 434px gallery plus a 324px commercial sidebar. Page height fell from 4,355px to 3,212px.",
    proof: "Evidence: 834px before/after full-page screenshots.",
    tone: "sky",
  },
  {
    number: "03",
    title: "States that preserve agency",
    finding: "Keyboard focus escaped the chat drawer, while locally published photos disappeared after preview.",
    decision: "Chat now traps/restores focus. Photos are compressed and persisted in browser storage with quota fallback. Both remain explicitly local-only.",
    proof: "Evidence: keyboard trace, storage reload test and automated regressions.",
    tone: "coral",
  },
];

const systemLayers = [
  {
    icon: Layers3,
    label: "Foundations",
    title: "Semantic tokens",
    copy: "Warm paper, ink, lime and state colors; Fraunces display + DM Sans UI; 4px spacing, radius, elevation and motion scales.",
  },
  {
    icon: LayoutGrid,
    label: "Primitives",
    title: "Composable controls",
    copy: "Button, Badge, FormField, Input, StatePanel, Skeleton and dialog patterns share focus, disabled and loading behavior.",
  },
  {
    icon: Store,
    label: "Patterns",
    title: "Marketplace decisions",
    copy: "Condition, price, seller trust, distance, delivery, favorites, chat entry and publishing terms are composed consistently.",
  },
  {
    icon: BookOpen,
    label: "Knowledge",
    title: "Agent-operable rules",
    copy: "Product flows, design patterns, component contracts, audit evidence and skills share one authority map.",
  },
];

const runRows = [
  ["R01", "T01", "Treatment", "100%", "100%", "0", "3/3", "0"],
  ["R02", "T03", "Control", "100%", "80%", "0", "4/4", "1"],
  ["R03", "T03", "Treatment", "100%", "80%", "3", "4/4", "1"],
  ["R04", "T01", "Control", "100%", "100%", "0", "3/3", "0"],
  ["R05", "T01", "Control", "100%", "100%", "0", "3/3", "0"],
  ["R06", "T02", "Treatment", "100%", "100%", "0", "3/3", "0"],
  ["R07", "T02", "Control", "100%", "100%", "0", "3/3", "0"],
  ["R08", "T02", "Control", "100%", "100%", "0", "3/3", "0"],
  ["R09", "T03", "Control", "100%", "75%", "0", "4/4", "0"],
  ["R10", "T03", "Treatment", "100%", "80%", "0", "4/4", "0"],
  ["R11", "T01", "Treatment", "100%", "100%", "0", "3/3", "0"],
  ["R12", "T02", "Treatment", "100%", "100%", "0", "3/3", "0"],
];

function ScreenshotFrame({
  src,
  alt,
  label,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  label: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <figure className={`portfolio-screenshot ${className}`}>
      <div className="portfolio-screenshot__bar">
        <span />
        <span />
        <span />
        <figcaption>{label}</figcaption>
      </div>
      <div className="portfolio-screenshot__canvas">
        <Image src={src} alt={alt} fill sizes="(max-width: 760px) 100vw, 50vw" unoptimized loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />
      </div>
    </figure>
  );
}

export function PortfolioPage() {
  return (
    <div className="portfolio-page">
      <header className="portfolio-hero">
        <div className="container portfolio-hero__grid">
          <div className="portfolio-hero__copy">
            <span className="eyebrow portfolio-eyebrow"><Sparkles size={14} /> Case study · AI-native marketplace · 2026</span>
            <h1>A marketplace system that <em>explains itself.</em></h1>
            <p>
              Sift is an original, runnable second-hand marketplace concept that pairs product craft with reusable design infrastructure, project knowledge and independent AI-agent evaluation.
            </p>
            <div className="portfolio-hero__actions">
              <a href={liveUrl} className={buttonClass({ variant: "accent", size: "lg" })}>Open live demo <ArrowUpRight size={17} /></a>
              <Link href="/design-system" className={buttonClass({ variant: "secondary", size: "lg" })}>View design system</Link>
            </div>
            <div className="portfolio-hero__links">
              <a href={repoUrl} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>
              <a href={evaluationUrl} target="_blank" rel="noreferrer"><FileText size={15} /> Evaluation report</a>
              <Link href="#evaluation"><ArrowRight size={14} /> Skip to results</Link>
            </div>
          </div>
          <div className="portfolio-hero__visual" aria-label="Sift product screenshots">
            <div className="portfolio-hero__orb" aria-hidden="true" />
            <ScreenshotFrame
              src="/portfolio/home-wide.webp"
              alt="Sift marketplace Explore page on desktop"
              label="Explore / desktop"
              className="portfolio-hero__desktop"
              priority
            />
            <div className="portfolio-hero__mobile-wrap">
              <ScreenshotFrame
                src="/portfolio/home-mobile.webp"
                alt="Sift marketplace on a mobile viewport"
                label="Mobile"
                className="portfolio-hero__mobile"
                priority
              />
            </div>
            <div className="portfolio-hero__stamp">
              <span>12</span>
              <p>independent agent runs<br />documented</p>
            </div>
          </div>
        </div>
        <div className="container portfolio-metrics" aria-label="Project summary metrics">
          <div><strong>3</strong><span>Core marketplace flows</span></div>
          <div><strong>12</strong><span>Controlled agent runs</span></div>
          <div><strong>0</strong><span>Axe violations on core product routes</span></div>
          <div><strong>S$</strong><span>Singapore-first pricing</span></div>
          <div><strong>4</strong><span>Target viewport classes</span></div>
        </div>
        <nav className="container portfolio-anchor-nav" aria-label="Case study sections">
          {sections.map(([id, label], index) => (
            <a key={id} href={`#${id}`}><span>{String(index + 1).padStart(2, "0")}</span>{label}</a>
          ))}
        </nav>
      </header>

      <main>
        <section id="opportunity" className="portfolio-section portfolio-section--paper">
          <div className="container portfolio-section__grid">
            <div className="portfolio-section__intro">
              <span className="eyebrow">01 / Problem and design goals</span>
              <h2>Second-hand decisions carry more uncertainty than fashion commerce.</h2>
            </div>
            <div className="portfolio-section__body">
              <p className="portfolio-lede">
                Buyers need to understand condition, trust the seller, compare distance, judge value and agree on handover. Sellers need a low-friction way to produce that information honestly.
              </p>
              <div className="portfolio-goal-grid">
                <article><span>01</span><h3>Make condition legible</h3><p>Treat Like new, Good and Well used as first-class product data, not decorative tags.</p></article>
                <article><span>02</span><h3>Make trust actionable</h3><p>Bring seller history, response context, safety guidance and chat into the same decision path.</p></article>
                <article><span>03</span><h3>Make AI extensions consistent</h3><p>Give coding agents an authority map, reusable primitives and verifiable skill workflows.</p></article>
              </div>
            </div>
          </div>
        </section>

        <section id="role" className="portfolio-section portfolio-section--ink">
          <div className="container">
            <div className="portfolio-section__heading-row">
              <div><span className="eyebrow">02 / My role and AI-assisted development</span><h2>Design judgment stayed human. Execution was accelerated.</h2></div>
              <Badge tone="accent">Independent project</Badge>
            </div>
            <div className="portfolio-role-grid">
              <article className="portfolio-role-card portfolio-role-card--human">
                <span><CircleDot size={18} /> Human design decisions</span>
                <h3>Framing the system</h3>
                <ul>
                  <li>Original brand, visual direction and editorial tone.</li>
                  <li>Marketplace information hierarchy and three core flows.</li>
                  <li>Responsive decisions based on inspected screenshots and measured density.</li>
                  <li>Local-only product boundary and portfolio narrative.</li>
                </ul>
              </article>
              <article className="portfolio-role-card">
                <span><Sparkles size={18} /> AI-assisted implementation</span>
                <h3>Producing and testing the system</h3>
                <ul>
                  <li>React/Next.js composition from explicit product and design contracts.</li>
                  <li>Original SVG product illustrations and CSS token implementation.</li>
                  <li>Documentation drafts and reproducible experiment harness code.</li>
                  <li>Independent agent sessions for controlled skills evaluation.</li>
                </ul>
              </article>
              <article className="portfolio-role-card">
                <span><ShieldCheck size={18} /> Automated verification</span>
                <h3>Challenging the claims</h3>
                <ul>
                  <li>Playwright flows, responsive overflow assertions and keyboard checks.</li>
                  <li>axe WCAG A/AA scans across core routes.</li>
                  <li>Real browser screenshots before/after design changes.</li>
                  <li>Sanitized raw metrics and a condition-blind design review.</li>
                </ul>
              </article>
            </div>
            <p className="portfolio-authorship-note">
              AI was used as an implementation and review assistant. The design direction, scope choices, acceptance criteria and final editorial decisions were explicitly reviewed rather than inferred from model output.
            </p>
          </div>
        </section>

        <section id="experience" className="portfolio-section portfolio-section--surface">
          <div className="container">
            <div className="portfolio-section__heading-row">
              <div><span className="eyebrow">03 / Marketplace experience</span><h2>One visual language across discovery, evaluation and publishing.</h2></div>
              <Link href="/" className="text-link">Explore the product <ArrowRight size={15} /></Link>
            </div>
            <div className="portfolio-experience-grid">
              <ScreenshotFrame
                src="/portfolio/listing-wide.webp"
                alt="Sift listing detail with seller information and action sidebar"
                label="Listing detail / desktop"
                className="portfolio-experience__main"
              />
              <div className="portfolio-flow-stack">
                <Link href="/" className="portfolio-flow-card">
                  <Search size={20} /><span>01</span><h3>Discover</h3><p>Search, category, condition, sort, distance and saved finds.</p><ArrowRight size={16} />
                </Link>
                <Link href="/listing/olympus-mju-ii-film-camera" className="portfolio-flow-card">
                  <MessageCircle size={20} /><span>02</span><h3>Evaluate</h3><p>Gallery, condition scale, seller context, delivery and chat.</p><ArrowRight size={16} />
                </Link>
                <Link href="/sell" className="portfolio-flow-card">
                  <Camera size={20} /><span>03</span><h3>Publish</h3><p>Three-step form, live preview, SGD pricing and local photo persistence.</p><ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <div className="portfolio-decision-grid">
              {decisions.map((decision) => (
                <article key={decision.number} className={`portfolio-decision portfolio-decision--${decision.tone}`}>
                  <span>{decision.number}</span>
                  <h3>{decision.title}</h3>
                  <p>{decision.finding}</p>
                  <strong>{decision.decision}</strong>
                  <small>{decision.proof}</small>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="system" className="portfolio-section portfolio-section--paper">
          <div className="container">
            <div className="portfolio-section__heading-row">
              <div><span className="eyebrow">04 / Design system architecture</span><h2>An interface kit with product judgment built in.</h2></div>
              <Link href="/design-system" className={buttonClass({ variant: "secondary" })}>Open the system <ArrowUpRight size={16} /></Link>
            </div>
            <div className="portfolio-system-layout">
              <div className="portfolio-system-stack">
                {systemLayers.map((layer, index) => {
                  const Icon = layer.icon;
                  return (
                    <article key={layer.label}>
                      <span className="portfolio-system-stack__index">{String(index + 1).padStart(2, "0")}</span>
                      <span className="portfolio-system-stack__icon"><Icon size={20} /></span>
                      <div><small>{layer.label}</small><h3>{layer.title}</h3><p>{layer.copy}</p></div>
                    </article>
                  );
                })}
              </div>
              <ScreenshotFrame
                src="/portfolio/design-system-wide.webp"
                alt="Sift design system page with color tokens, type scale and component examples"
                label="Living design system / desktop"
                className="portfolio-system-shot"
              />
            </div>
            <div className="portfolio-token-strip" aria-label="Core design tokens">
              <span style={{ background: "#F6F2E9" }}><small>paper</small></span>
              <span style={{ background: "#172019" }}><small>ink</small></span>
              <span style={{ background: "#D7FF77" }}><small>lime</small></span>
              <span style={{ background: "#FF8068" }}><small>coral</small></span>
              <span style={{ background: "#B8D9FF" }}><small>sky</small></span>
              <span style={{ background: "#FFE29A" }}><small>butter</small></span>
            </div>
          </div>
        </section>

        <section id="knowledge" className="portfolio-section portfolio-section--ink portfolio-knowledge">
          <div className="container">
            <div className="portfolio-section__heading-row">
              <div><span className="eyebrow">05 / Product knowledge base</span><h2>Rules agents can locate, not context they must guess.</h2></div>
              <span className="portfolio-knowledge__map"><GitBranch size={16} /> knowledge-map.md</span>
            </div>
            <div className="portfolio-knowledge-grid">
              <article><span>A</span><h3>Product flows</h3><p>Actors, entry points, validation, state transitions, edge cases and acceptance criteria.</p></article>
              <article><span>B</span><h3>Design patterns</h3><p>Composition, responsive thresholds, marketplace-specific trust and density decisions.</p></article>
              <article><span>C</span><h3>Component contracts</h3><p>Anatomy, APIs, do/don’t rules, accessible names, states and extension checklists.</p></article>
              <article><span>D</span><h3>Evidence</h3><p>Design audit, automated results, before/after screenshots and unresolved risks.</p></article>
              <article><span>E</span><h3>Agent rules</h3><p>AGENTS.md, CLAUDE.md and a normative precedence order that resolves conflicts.</p></article>
              <article><span>F</span><h3>Skills</h3><p>Operational workflows for prototype generation, design review and handover.</p></article>
            </div>
            <div className="portfolio-example-rule">
              <div><span>Example rule derived from a real failure</span><strong>Visible label = accessible name</strong></div>
              <p>A treatment run produced an `aria-label` that did not contain its visible text. The blind review and axe scan caught it; the rule now lives in the component guide and prototype-generation Skill.</p>
            </div>
          </div>
        </section>

        <section id="ai-workflow" className="portfolio-section portfolio-section--surface">
          <div className="container">
            <div className="portfolio-section__heading-row">
              <div><span className="eyebrow">06 / AI Skills workflow</span><h2>AI-native means testable operating instructions.</h2></div>
              <a href={evaluationUrl} className="text-link" target="_blank" rel="noreferrer">Read the experiment <ArrowUpRight size={15} /></a>
            </div>
            <div className="portfolio-skill-grid">
              <article><span><Sparkles size={20} /></span><small>01 / Build</small><h3>Prototype Generation</h3><p>Classify the request, run a reuse gate, implement states, verify responsiveness and report evidence.</p><code>inputs → reuse gate → implementation → tests</code></article>
              <article><span><Accessibility size={20} /></span><small>02 / Challenge</small><h3>Design Review</h3><p>Use real screenshots, interaction checks and WCAG scans to separate observation from preference.</p><code>screenshots → measurements → findings</code></article>
              <article><span><FileText size={20} /></span><small>03 / Hand over</small><h3>Design Handover</h3><p>Document decisions, contracts, verification, risks and next actions for the next human or agent.</p><code>diff → decisions → evidence → risks</code></article>
            </div>
            <div className="portfolio-evaluation-banner">
              <div>
                <span className="eyebrow"><Sparkles size={14} /> Controlled evaluation</span>
                <h3>12 independent sessions. Two conditions. Three tasks.</h3>
                <p>Control disabled project Skills. Treatment loaded `prototype-generation`. Both used the same base commit, model flag, prompts, tool policy and external test harness.</p>
              </div>
              <div className="portfolio-evaluation-banner__numbers">
                <span><strong>6/6</strong> functional success in each condition</span>
                <span><strong>100%</strong> median reuse and token compliance in both</span>
                <span><strong>1 / 1</strong> blind medium/high finding in each</span>
              </div>
            </div>
          </div>
        </section>

        <section id="before-after" className="portfolio-section portfolio-section--paper">
          <div className="container">
            <div className="portfolio-section__heading-row">
              <div><span className="eyebrow">07 / Before and after</span><h2>Evidence changed the layout, not just the styling.</h2></div>
              <span className="portfolio-small-note">Real browser captures · no mockups</span>
            </div>
            <div className="portfolio-before-after">
              <ScreenshotFrame src="/portfolio/tablet-before-grid.webp" alt="Production Sift tablet browse layout before the craft audit with two large product columns" label="Before / production 834 · two columns" className="portfolio-before-after__shot" />
              <ScreenshotFrame src="/portfolio/tablet-after-grid.webp" alt="Sift tablet browse layout after the craft audit with three product columns" label="After / measured 834 · three columns" className="portfolio-before-after__shot" />
            </div>
            <div className="portfolio-compare-table">
              <div><span>Product model</span><p>3 static cards → 10+ distinct listings with condition, distance, delivery, seller and freshness.</p></div>
              <div><span>Core flows</span><p>Single static page → discover, evaluate, save, chat-demo and three-step local publishing.</p></div>
              <div><span>Responsive density</span><p>834px two-column browse → three columns; page height 6,270px → 5,336px.</p></div>
              <div><span>Verification</span><p>No UI tests → Playwright flows, viewport matrix, axe scans and screenshots.</p></div>
            </div>
          </div>
        </section>

        <section id="adaptive" className="portfolio-section portfolio-section--surface">
          <div className="container">
            <div className="portfolio-section__heading-row">
              <div><span className="eyebrow">08 / Adaptive design</span><h2>Same hierarchy, different composition.</h2></div>
              <p className="portfolio-small-note">Mobile 390 · foldable 717 · tablet 834 · wide 1440</p>
            </div>
            <div className="portfolio-device-grid">
              <article className="portfolio-device portfolio-device--mobile">
                <span><Smartphone size={17} /> Mobile / 390</span>
                <div><Image src="/portfolio/home-mobile.webp" alt="Sift marketplace mobile layout" fill sizes="(max-width: 760px) 100vw, 30vw" unoptimized /></div>
                <p>Two-column marketplace, fixed tab bar, compact metadata and a bottom-sheet chat.</p>
              </article>
              <article className="portfolio-device portfolio-device--tablet">
                <span><Tablet size={17} /> Tablet / 834</span>
                <div><Image src="/portfolio/listing-tablet-after.webp" alt="Sift tablet listing detail with two-column layout" fill sizes="(max-width: 760px) 100vw, 30vw" unoptimized /></div>
                <p>Three-column browse and two-column detail keep marketplace decisions above the fold.</p>
              </article>
              <article className="portfolio-device portfolio-device--wide">
                <span><Monitor size={17} /> Wide / 1440</span>
                <div><Image src="/portfolio/home-wide.webp" alt="Sift marketplace desktop layout" fill sizes="(max-width: 760px) 100vw, 40vw" unoptimized /></div>
                <p>Editorial discovery, four-column density, sticky commercial context and visible seller trust.</p>
              </article>
            </div>
            <div className="portfolio-adaptation-notes">
              <div><strong>Layout</strong><p>2 / 2 / 3 / 4 product columns across mobile, foldable, tablet and wide.</p></div>
              <div><strong>Actions</strong><p>Sticky listing CTA on compact screens; commercial sidebar above 820px.</p></div>
              <div><strong>Accessibility</strong><p>Skip link, focus-visible states, escaped dialogs, semantic controls and reduced motion.</p></div>
            </div>
          </div>
        </section>

        <section id="evaluation" className="portfolio-section portfolio-section--ink">
          <div className="container">
            <div className="portfolio-section__heading-row">
              <div><span className="eyebrow">09 / Evaluation results</span><h2>The experiment was useful because it did not prove the hypothesis.</h2></div>
              <Badge tone="warning">Small-sample evidence</Badge>
            </div>
            <div className="portfolio-result-grid">
              <article><span>Functional acceptance</span><strong>12/12</strong><p>All official runs passed the external black-box checks.</p></article>
              <article><span>Responsive checks</span><strong>40/40</strong><p>Twenty boolean checks per condition, all passing.</p></article>
              <article><span>Axe findings</span><strong>0 / 3</strong><p>Control / Treatment violation nodes. R03 exposed an accessible-name mismatch.</p></article>
              <article><span>Blind review</span><strong>1 / 1</strong><p>One medium/high finding per condition; no quality separation.</p></article>
            </div>
            <div className="portfolio-eval-table-wrap">
              <table className="portfolio-eval-table">
                <caption>Official 12-run results</caption>
                <thead><tr><th>Run</th><th>Task</th><th>Condition</th><th>Functional</th><th>Reuse</th><th>Axe nodes</th><th>Responsive</th><th>Blind M/H</th></tr></thead>
                <tbody>
                  {runRows.map((row) => (
                    <tr key={row[0]}><td>{row[0]}</td><td>{row[1]}</td><td>{row[2]}</td><td>{row[3]}</td><td>{row[4]}</td><td>{row[5]}</td><td>{row[6]}</td><td>{row[7]}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="portfolio-eval-conclusion">
              <AlertTriangle size={21} />
              <div><h3>Neutral result, actionable lesson</h3><p>The custom Skill did not outperform the control in this small sample. Treatment loaded the Skill in 6/6 runs, yet one run still produced an accessible-name failure. The failure became a new testable rule; a separate post-iteration validation then passed functional, responsive and axe checks.</p></div>
              <a href={evaluationUrl} target="_blank" rel="noreferrer">Raw report <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </section>

        <section id="limits" className="portfolio-section portfolio-section--paper">
          <div className="container portfolio-limits-grid">
            <div>
              <span className="eyebrow">10 / Limitations and next steps</span>
              <h2>What this project does not claim.</h2>
              <p className="portfolio-lede">No interviews, production traffic, real transactions or business impact are presented. The prototype is deliberately local-only and the agent experiment is a small, task-specific sample.</p>
              <div className="portfolio-limit-list">
                <p><Check size={16} /> No database, auth, payment, moderation or real message delivery.</p>
                <p><Check size={16} /> Browser storage and compressed photos are demo infrastructure, not production media storage.</p>
                <p><Check size={16} /> Automated axe scans do not replace manual screen-reader testing.</p>
                <p><Check size={16} /> Agent results include provider latency, concurrency and task heterogeneity.</p>
              </div>
            </div>
            <div className="portfolio-next-card">
              <span>Next iteration</span>
              <ol>
                <li><strong>IndexedDB media layer</strong><span>Support multiple local photos without localStorage pressure.</span></li>
                <li><strong>Manual assistive testing</strong><span>Validate VoiceOver/Safari and NVDA/Chrome journeys.</span></li>
                <li><strong>Larger skills study</strong><span>More tasks, evaluator calibration and repeated seeds.</span></li>
                <li><strong>Marketplace states</strong><span>Add reserved/sold lifecycle tests and saved-search persistence.</span></li>
              </ol>
            </div>
          </div>
          <div className="container portfolio-final-cta">
            <div><span className="eyebrow"><PackageSearch size={14} /> Explore the working system</span><h2>Good design should be inspectable.</h2></div>
            <div>
              <a href={liveUrl} className={buttonClass({ variant: "accent", size: "lg" })}>Live marketplace <ArrowUpRight size={17} /></a>
              <Link href="/design-system" className={buttonClass({ variant: "secondary", size: "lg" })}>Design system</Link>
              <a href={repoUrl} target="_blank" rel="noreferrer" className={buttonClass({ variant: "secondary", size: "lg" })}><Github size={17} /> Source</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

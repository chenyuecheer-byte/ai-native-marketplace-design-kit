"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clipboard,
  Copy,
  Heart,
  LoaderCircle,
  PackageOpen,
  SearchX,
  Sparkles,
  Star,
} from "lucide-react";
import { ProductCard } from "@/components/product/product-card";
import { SellerCard } from "@/components/listing/seller-card";
import { useMarketplace } from "@/components/providers/marketplace-provider";
import { Badge, ConditionBadge } from "@/components/ui/badge";
import { Button, buttonClass } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input, Textarea } from "@/components/ui/input";
import { ProductCardSkeleton } from "@/components/ui/skeleton";
import { StatePanel } from "@/components/ui/state-panel";
import { products } from "@/lib/data";
import { cn } from "@/lib/cn";

const colorTokens = [
  { name: "Paper", token: "--color-paper", value: "#F6F2E9", text: "#172019" },
  { name: "Surface", token: "--color-surface", value: "#FFFDF7", text: "#172019" },
  { name: "Ink", token: "--color-ink", value: "#172019", text: "#FFFFFF" },
  { name: "Ink soft", token: "--color-ink-soft", value: "#526057", text: "#FFFFFF" },
  { name: "Lime", token: "--color-lime", value: "#D7FF77", text: "#172019" },
  { name: "Coral", token: "--color-coral", value: "#FF8068", text: "#172019" },
  { name: "Sky", token: "--color-sky", value: "#B8D9FF", text: "#172019" },
  { name: "Mint", token: "--color-mint", value: "#D9E7CB", text: "#172019" },
];

const typeScale = [
  { name: "Display", token: "--text-display", sample: "Good things", className: "type-display" },
  { name: "Heading 1", token: "--text-h1", sample: "Fresh near you", className: "type-h1" },
  { name: "Heading 2", token: "--text-h2", sample: "Small spaces", className: "type-h2" },
  { name: "Body large", token: "--text-body-lg", sample: "Honest details make better matches.", className: "type-body-lg" },
  { name: "Body", token: "--text-body", sample: "A clear default for product interfaces and supporting copy.", className: "type-body" },
  { name: "Caption", token: "--text-caption", sample: "LIKE NEW · TIONG BAHRU", className: "type-caption" },
];

const spacing = [4, 8, 12, 16, 24, 32, 48, 64, 96];

const docs = [
  { title: "Product flows", file: "docs/product-flows.md", description: "Discovery, listing detail, publishing and edge states." },
  { title: "Design patterns", file: "docs/design-patterns.md", description: "Reusable marketplace patterns and composition rules." },
  { title: "Component guidelines", file: "docs/component-guidelines.md", description: "Props, anatomy, behavior and accessibility contracts." },
  { title: "Design audit", file: "docs/design-audit.md", description: "The measured baseline and the decisions made after it." },
  { title: "Evaluation", file: "docs/evaluation.md", description: "Playwright coverage, viewport checks and experiment design." },
  { title: "Handover", file: "docs/handover.md", description: "Architecture, trade-offs, limitations and next steps." },
];

export function DesignSystemPage() {
  const { notify, openChat } = useMarketplace();
  const [buttonVariant, setButtonVariant] = useState<"primary" | "accent" | "secondary">("primary");
  const [buttonDisabled, setButtonDisabled] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [activeSection, setActiveSection] = useState("foundations");

  const copy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      notify(`${label} copied to clipboard.`, "success");
    } catch {
      notify("Clipboard access is unavailable in this browser.");
    }
  };

  return (
    <div className="ds-page">
      <header className="ds-hero">
        <div className="container ds-hero__inner">
          <div className="ds-hero__copy">
            <span className="eyebrow"><Sparkles size={14} aria-hidden="true" /> Sift design infrastructure / v1.0</span>
            <h1>Marketplace<br /><em>design, made legible.</em></h1>
            <p>A living inventory of tokens, components, interaction states and product decisions for an AI-native circular marketplace.</p>
            <div className="ds-hero__actions">
              <a href="#foundations" className={buttonClass({ variant: "accent", size: "lg" })}>Explore foundations <ArrowRight size={17} /></a>
              <Link href="/" className={buttonClass({ variant: "secondary", size: "lg" })}>View marketplace</Link>
            </div>
          </div>
          <div className="ds-hero__system-card" aria-label="Design system summary">
            <div className="ds-hero__system-head"><span>System index</span><span>01—06</span></div>
            <div className="ds-hero__system-stat"><strong>24</strong><span>Color + surface tokens</span></div>
            <div className="ds-hero__system-stat"><strong>12</strong><span>Reusable UI primitives</span></div>
            <div className="ds-hero__system-stat"><strong>3</strong><span>Core marketplace flows</span></div>
            <div className="ds-hero__system-note"><CheckCircle2 size={17} /><span>Built to be reused by humans and coding agents.</span></div>
          </div>
        </div>
      </header>

      <div className="container ds-layout">
        <aside className="ds-sidebar" aria-label="Design system sections">
          <span>On this page</span>
          {[
            ["foundations", "01 / Foundations"],
            ["components", "02 / Components"],
            ["states", "03 / States"],
            ["patterns", "04 / Patterns"],
            ["agents", "05 / Agent infra"],
            ["docs", "06 / Documentation"],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setActiveSection(id)} className={cn(activeSection === id && "is-active")}>{label}</a>
          ))}
          <div className="ds-sidebar__note"><span>Status</span><strong>Portfolio MVP</strong><p>No production auth, payments or API services.</p></div>
        </aside>

        <div className="ds-content">
          <section id="foundations" className="ds-section" aria-labelledby="foundations-title">
            <div className="ds-section__heading">
              <span className="eyebrow">01 / Foundations</span>
              <h2 id="foundations-title">Tokens before one-offs.</h2>
              <p>Warm, tactile surfaces keep second-hand goods feeling human. Sharp ink lines and a single lime signal create hierarchy without turning every object into a card.</p>
            </div>

            <div className="ds-subsection">
              <div className="ds-subsection__heading"><h3>Color</h3><span>Semantic roles, not decoration</span></div>
              <div className="color-token-grid">
                {colorTokens.map((color) => (
                  <button key={color.token} type="button" className="color-token" onClick={() => copy(color.value, color.name)} style={{ background: color.value, color: color.text }}>
                    <span className="color-token__top"><strong>{color.name}</strong><Copy size={14} /></span>
                    <span className="color-token__value">{color.value}</span>
                    <code>{color.token}</code>
                  </button>
                ))}
              </div>
            </div>

            <div className="ds-subsection">
              <div className="ds-subsection__heading"><h3>Typography</h3><span>Fraunces display + DM Sans UI</span></div>
              <div className="type-scale">
                {typeScale.map((type) => (
                  <button key={type.name} type="button" className="type-scale__row" onClick={() => copy(`var(${type.token})`, `${type.name} token`)}>
                    <span className={type.className}>{type.sample}</span>
                    <span><strong>{type.name}</strong><code>{type.token}</code></span>
                  </button>
                ))}
              </div>
            </div>

            <div className="ds-foundation-columns">
              <div className="ds-subsection">
                <div className="ds-subsection__heading"><h3>Spacing</h3><span>4px base unit</span></div>
                <div className="spacing-scale">
                  {spacing.map((value) => (
                    <div key={value}><code>{value}</code><span style={{ width: Math.min(value * 2, 192) }} /><small>{value}px</small></div>
                  ))}
                </div>
              </div>
              <div className="ds-subsection">
                <div className="ds-subsection__heading"><h3>Radius & elevation</h3><span>Soft objects, crisp edges</span></div>
                <div className="shape-samples">
                  <div className="shape-sample shape-sample--sm"><code>8</code><span>Control</span></div>
                  <div className="shape-sample shape-sample--md"><code>16</code><span>Card</span></div>
                  <div className="shape-sample shape-sample--lg"><code>28</code><span>Panel</span></div>
                  <div className="shape-sample shape-sample--shadow"><code>Shadow</code><span>Floating</span></div>
                </div>
              </div>
            </div>
          </section>

          <section id="components" className="ds-section" aria-labelledby="components-title">
            <div className="ds-section__heading">
              <span className="eyebrow">02 / Components</span>
              <h2 id="components-title">A small kit, used consistently.</h2>
              <p>Components are built from semantic tokens and expose predictable variants, sizes, focus states and disabled behavior.</p>
            </div>

            <div className="ds-component-block">
              <div className="ds-component-block__heading"><div><h3>Buttons</h3><p>Actions remain obvious across mouse, touch and keyboard.</p></div><Badge tone="success">Stable</Badge></div>
              <div className="button-playground">
                <div className="button-playground__preview">
                  <Button variant={buttonVariant} size="lg" disabled={buttonDisabled} loading={buttonLoading}>Message seller <ArrowRight size={17} /></Button>
                  <Button variant="secondary" size="icon" aria-label="Save example"><Heart size={18} /></Button>
                </div>
                <div className="button-playground__controls">
                  <div className="segmented" role="group" aria-label="Button variant">
                    {(["primary", "accent", "secondary"] as const).map((variant) => <button key={variant} type="button" onClick={() => setButtonVariant(variant)} className={cn(buttonVariant === variant && "is-active")} aria-pressed={buttonVariant === variant}>{variant}</button>)}
                  </div>
                  <label><input type="checkbox" checked={buttonDisabled} onChange={(event) => setButtonDisabled(event.target.checked)} /> Disabled</label>
                  <label><input type="checkbox" checked={buttonLoading} onChange={(event) => setButtonLoading(event.target.checked)} /> Loading</label>
                </div>
              </div>
              <div className="component-variant-row">
                <Button variant="primary">Primary</Button>
                <Button variant="accent">Accent</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Destructive</Button>
                <Button variant="primary" disabled>Disabled</Button>
                <Button variant="primary" loading>Publishing</Button>
              </div>
            </div>

            <div className="ds-component-block">
              <div className="ds-component-block__heading"><div><h3>Condition & status</h3><p>Condition is a first-class marketplace attribute, not a generic tag.</p></div><Badge tone="success">Stable</Badge></div>
              <div className="component-variant-row">
                <ConditionBadge condition="Like new" />
                <ConditionBadge condition="Good" />
                <ConditionBadge condition="Well used" />
                <Badge tone="accent">Just in</Badge>
                <Badge tone="ink">Negotiable</Badge>
                <Badge tone="danger">Sold</Badge>
                <Badge tone="neutral">Local pickup</Badge>
              </div>
            </div>

            <div className="ds-component-block">
              <div className="ds-component-block__heading"><div><h3>Fields</h3><p>Labels, hints and errors always explain the expected input.</p></div><Badge tone="success">Stable</Badge></div>
              <div className="field-showcase">
                <FormField label="Listing title" htmlFor="demo-title" hint="Include brand, model and a useful descriptor."><Input id="demo-title" placeholder="Olympus Mju II film camera" /></FormField>
                <FormField label="Asking price" htmlFor="demo-price" error="Enter a price above S$0."><Input id="demo-price" placeholder="0" aria-invalid="true" aria-describedby="demo-price-error" /></FormField>
                <FormField label="Meeting notes" htmlFor="demo-notes" optional><Textarea id="demo-notes" rows={3} placeholder="A public place and time…" /></FormField>
                <FormField label="Disabled example" htmlFor="demo-disabled"><Input id="demo-disabled" value="Unavailable until published" disabled readOnly /></FormField>
              </div>
            </div>

            <div className="ds-component-block">
              <div className="ds-component-block__heading"><div><h3>Product card & seller identity</h3><p>Condition, price, seller and distance appear in a predictable order.</p></div><Badge tone="success">Stable</Badge></div>
              <div className="component-product-layout">
                <ProductCard product={products[0]} />
                <div className="seller-demo-wrap"><SellerCard product={products[0]} /></div>
              </div>
            </div>
          </section>

          <section id="states" className="ds-section" aria-labelledby="states-title">
            <div className="ds-section__heading">
              <span className="eyebrow">03 / States</span>
              <h2 id="states-title">Every state has a next step.</h2>
              <p>Loading preserves layout. Empty states offer a way forward. Errors explain what survived. Disabled controls are paired with guidance where possible.</p>
            </div>
            <div className="state-grid">
              <div className="state-demo"><span className="state-demo__label"><LoaderCircle size={15} /> Loading</span><ProductCardSkeleton /></div>
              <div className="state-demo"><span className="state-demo__label"><SearchX size={15} /> Empty</span><StatePanel icon={SearchX} tone="empty" title="No good things here yet" description="Try a broader search or explore all categories." action={<Button variant="secondary" size="sm">Clear filters</Button>} /></div>
              <div className="state-demo"><span className="state-demo__label"><AlertTriangle size={15} /> Error</span><StatePanel icon={AlertTriangle} tone="error" title="Could not load finds" description="Check your connection and try the request again." action={<Button variant="secondary" size="sm">Try again</Button>} /></div>
              <div className="state-demo"><span className="state-demo__label"><PackageOpen size={15} /> No result</span><StatePanel icon={PackageOpen} tone="empty" title="This find has moved on" description="Return to Explore to see what is available nearby." action={<Button variant="secondary" size="sm">Back to Explore</Button>} /></div>
            </div>
          </section>

          <section id="patterns" className="ds-section" aria-labelledby="patterns-title">
            <div className="ds-section__heading">
              <span className="eyebrow">04 / Patterns</span>
              <h2 id="patterns-title">Three flows, one model.</h2>
              <p>Discovery leads to confidence, confidence leads to conversation, and selling makes the next exchange legible.</p>
            </div>
            <div className="ds-flow-grid">
              <Link href="/" className="ds-flow-card">
                <span>01</span><h3>Discover</h3><p>Search, categories, condition and sort all narrow the same product collection.</p><strong>Explore products <ArrowRight size={16} /></strong>
              </Link>
              <Link href={`/listing/${products[0].slug}`} className="ds-flow-card">
                <span>02</span><h3>Evaluate</h3><p>Gallery, honest condition, seller context and a direct question path.</p><strong>View listing <ArrowRight size={16} /></strong>
              </Link>
              <Link href="/sell" className="ds-flow-card ds-flow-card--accent">
                <span>03</span><h3>Publish</h3><p>Progressive disclosure keeps listing creation focused and previewable.</p><strong>Create listing <ArrowRight size={16} /></strong>
              </Link>
            </div>
            <div className="pattern-rules">
              <div><strong>Spacing rhythm</strong><p>Section 96px, group 48px, component 24px, detail 8px. Reduce by one step below 768px.</p></div>
              <div><strong>Responsive rule</strong><p>One column below 620px, two at foldable width, three to four on tablet and desktop.</p></div>
              <div><strong>Interaction rule</strong><p>Every interactive element has hover, focus-visible, active, disabled and loading behavior where relevant.</p></div>
              <div><strong>Content rule</strong><p>Use SGD, general neighbourhoods and specific condition language. Never imply a completed transaction.</p></div>
            </div>
          </section>

          <section id="agents" className="ds-section" aria-labelledby="agents-title">
            <div className="ds-section__heading">
              <span className="eyebrow">05 / Agent infrastructure</span>
              <h2 id="agents-title">AI-native, not AI-adorned.</h2>
              <p>The project teaches coding agents how to extend the product safely: read the system, reuse what exists, measure the result and hand over what changed.</p>
            </div>
            <div className="agent-skill-grid">
              <article><span><Sparkles size={19} /></span><h3>Prototype Generation</h3><p>Maps a requested flow to existing tokens, components and product patterns before writing code.</p><code>.agents/skills/prototype-generation</code></article>
              <article><span><Clipboard size={19} /></span><h3>Design Review</h3><p>Audits visual hierarchy, interaction states, responsive behavior and accessibility with evidence.</p><code>.agents/skills/design-review</code></article>
              <article><span><CheckCircle2 size={19} /></span><h3>Design Handover</h3><p>Produces a concise engineering handover with decisions, measurements, risks and open questions.</p><code>.agents/skills/design-handover</code></article>
            </div>
            <div className="agent-principle">
              <Star size={20} aria-hidden="true" />
              <p><strong>Primary rule:</strong> reuse an existing primitive, token and pattern first. A new component requires a documented gap and an explicit rationale.</p>
            </div>
          </section>

          <section id="docs" className="ds-section" aria-labelledby="docs-title">
            <div className="ds-section__heading">
              <span className="eyebrow">06 / Documentation</span>
              <h2 id="docs-title">The source of truth.</h2>
              <p>Product knowledge, component contracts and measured outcomes live beside the code so humans and agents work from the same context.</p>
            </div>
            <div className="docs-grid">
              {docs.map((doc) => (
                <button key={doc.file} type="button" onClick={() => copy(doc.file, doc.title)}>
                  <span><strong>{doc.title}</strong><code>{doc.file}</code></span>
                  <p>{doc.description}</p>
                  <Copy size={15} />
                </button>
              ))}
            </div>
            <div className="ds-footer-note">
              <span>Independent portfolio project</span>
              <p>Sift is an original concept and is not affiliated with Carousell. Referenced open-source projects informed architecture and process only; no unlicensed code was copied.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

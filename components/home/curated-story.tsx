import Link from "next/link";
import { ArrowRight, Leaf, MessageCircle, ShieldCheck } from "lucide-react";
import { ProductArt } from "@/components/product/product-art";

export function CuratedStory() {
  return (
    <section className="curated-story">
      <div className="container">
        <div className="curated-story__card">
          <div className="curated-story__copy">
            <span className="eyebrow"><Leaf size={14} aria-hidden="true" /> Sift edit no. 04</span>
            <h2>Small spaces,<br /><em>big character.</em></h2>
            <p>
              A considered edit for compact homes: warm textures, useful objects and pieces with a life before yours.
            </p>
            <Link href="/?q=furniture" className="text-link">Explore the home edit <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="curated-story__visual">
            <div className="curated-story__art curated-story__art--lamp">
              <ProductArt kind="lamp" title="Opaline desk lamp" color="#F2E3C5" accent="#B59A65" />
              <span>Warm light<br />S$55</span>
            </div>
            <div className="curated-story__art curated-story__art--vase">
              <ProductArt kind="vase" title="Stoneware vase" color="#E7DFCA" accent="#A79877" />
              <span>Local ceramic<br />S$38</span>
            </div>
            <span className="curated-story__stamp" aria-hidden="true">CURATED<br />WITH CARE</span>
          </div>
        </div>
        <div className="trust-band">
          <div>
            <span><ShieldCheck size={20} aria-hidden="true" /></span>
            <div><h3>Condition, clearly</h3><p>Every listing has an honest wear level.</p></div>
          </div>
          <div>
            <span><MessageCircle size={20} aria-hidden="true" /></span>
            <div><h3>People, not profiles</h3><p>Seller context helps you decide who to meet.</p></div>
          </div>
          <div>
            <span><Leaf size={20} aria-hidden="true" /></span>
            <div><h3>Better by default</h3><p>Keeping things in use is the good outcome.</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

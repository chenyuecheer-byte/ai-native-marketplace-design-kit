import Link from "next/link";
import { ArrowRight, MapPin, Search, Sparkles, Star } from "lucide-react";
import { ProductArt } from "@/components/product/product-art";
import { buttonClass } from "@/components/ui/button";

const trends = ["film cameras", "bouclé chairs", "vinyl", "ceramics"];

export function Hero() {
  return (
    <section className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-mark"><Sparkles size={14} aria-hidden="true" /></span>
            Singapore&apos;s circular marketplace
          </div>
          <h1 className="hero__title">
            Good things deserve<br />
            a <em>second story.</em>
          </h1>
          <p className="hero__lede">
            Thoughtful finds from people nearby. Better prices, less waste, and a little more character in every purchase.
          </p>
          <form action="/" className="hero-search" role="search">
            <Search size={21} aria-hidden="true" />
            <label htmlFor="hero-search" className="sr-only">Search finds</label>
            <input id="hero-search" name="q" type="search" placeholder="What good thing are you looking for?" />
            <button type="submit" className={buttonClass({ variant: "primary", size: "md" })}>
              Search <ArrowRight size={16} aria-hidden="true" />
            </button>
          </form>
          <div className="hero__trends" aria-label="Popular searches">
            <span>Popular now</span>
            {trends.map((trend) => (
              <Link key={trend} href={`/?q=${encodeURIComponent(trend)}`}>{trend}</Link>
            ))}
          </div>
          <div className="hero__trust">
            <div className="hero__avatars" aria-hidden="true">
              <span style={{ background: "#D9E8CD" }}>MT</span>
              <span style={{ background: "#FFD8D0" }}>NL</span>
              <span style={{ background: "#D7E3F6" }}>JO</span>
            </div>
            <div>
              <div className="hero__stars" aria-label="Community rating 4.9 out of 5">
                {[0, 1, 2, 3, 4].map((star) => <Star key={star} size={13} fill="currentColor" aria-hidden="true" />)}
                <strong>4.9</strong>
              </div>
              <span>Built around trust, clarity and fair deals.</span>
            </div>
          </div>
        </div>
        <div className="hero-stage" aria-label="Featured second-hand camera">
          <span className="hero-stage__sun" aria-hidden="true" />
          <span className="hero-stage__scribble" aria-hidden="true">pre-loved<br />&amp; particular</span>
          <div className="hero-stage__card">
            <div className="hero-stage__card-top">
              <span>Editor&apos;s pick</span>
              <span>01 / 04</span>
            </div>
            <ProductArt
              kind="camera"
              title="Olympus Mju II film camera"
              color="#CFE4C0"
              accent="#7F9D68"
              className="hero-stage__art"
              large
            />
            <div className="hero-stage__caption">
              <div>
                <p>Olympus Mju II</p>
                <span>Like new · Tiong Bahru</span>
              </div>
              <strong>S$188</strong>
            </div>
          </div>
          <div className="hero-stage__float hero-stage__float--top">
            <span className="avatar avatar--sm" style={{ background: "#FFD8D0" }}>MT</span>
            <div><strong>Mika&apos;s closet</strong><span>12 good things</span></div>
            <ArrowRight size={16} aria-hidden="true" />
          </div>
          <div className="hero-stage__float hero-stage__float--bottom">
            <span className="float-icon"><MapPin size={16} aria-hidden="true" /></span>
            <div><strong>1.2 km away</strong><span>Meet in Tiong Bahru</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

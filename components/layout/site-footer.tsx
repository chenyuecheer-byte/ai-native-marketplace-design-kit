import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/logo";

const footerLinks = [
  {
    title: "Marketplace",
    links: ["Explore finds", "Selling guide", "Safety centre", "Community rules"],
  },
  {
    title: "For the team",
    links: ["Design system", "Component guidelines", "Product flows", "Design audit"],
  },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Logo />
            <h2>Good things deserve<br />a second story.</h2>
            <p>A Singapore circular marketplace concept, designed as an AI-native product design portfolio piece.</p>
          </div>
          <div className="site-footer__links">
            {footerLinks.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                {group.links.map((link) => (
                  <Link key={link} href={link === "Design system" ? "/design-system" : link === "Explore finds" ? "/" : "/design-system#docs"}>
                    {link}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} Sift concept. Not affiliated with Carousell.</p>
          <div>
            <span>Independent portfolio project</span>
            <Link href="/design-system">Built with intention <ArrowUpRight size={14} /></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

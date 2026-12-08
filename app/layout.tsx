import type { Metadata, Viewport } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/fraunces";
import "./globals.css";
import { MarketplaceProvider } from "@/components/providers/marketplace-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ChatDrawer } from "@/components/chat/chat-drawer";
import { ToastRegion } from "@/components/ui/toast-region";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Sift — Good things, again.",
    template: "%s — Sift",
  },
  description: "A Singapore marketplace design system and prototyping kit for thoughtful second-hand finds.",
  openGraph: {
    title: "Sift — Good things, again.",
    description: "A Singapore marketplace concept for thoughtful second-hand finds.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F6F2E9",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <MarketplaceProvider>
          <a className="skip-link" href="#main-content">Skip to main content</a>
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
          <ChatDrawer />
          <ToastRegion />
        </MarketplaceProvider>
      </body>
    </html>
  );
}

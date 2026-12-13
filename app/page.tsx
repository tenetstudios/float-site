import { PatternDivider } from "@/components/pattern-divider";
import { Footer } from "@/components/site-shell";
import { PortalHero, PortalDownloads, ModeDoors, GameGlimpse, PortalCinematic } from "@/components/home-portal";
import { description, homeTitle, pageMetadata, siteUrl, storeLinks } from "@/lib/site";
import "./portal.css";
export const metadata = pageMetadata(homeTitle, "/");

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": siteUrl + "/#website", url: siteUrl + "/", name: "Float" },
    {
      "@type": ["VideoGame", "MobileApplication"],
      "@id": siteUrl + "/#game",
      name: "Float",
      url: siteUrl + "/",
      description,
      image: siteUrl + "/images/hero/float-key-art.png",
      author: { "@type": "Organization", name: "Tenet Studios" },
      applicationCategory: "GameApplication",
      genre: ["Tower defense", "Strategy"],
      operatingSystem: ["iOS", "Android"],
      gameMode: ["https://schema.org/SinglePlayer", "https://schema.org/MultiPlayer"],
      installUrl: [storeLinks.ios, storeLinks.android],
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
    },
  ],
};
export default function Home() {
  return (
    <div className="float-portal">
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <PortalHero />
        <PortalDownloads />
        <ModeDoors />
        <PatternDivider />
        <GameGlimpse />
        <PatternDivider />
        <PortalCinematic />
      </main>
      <PatternDivider />
      <Footer />
    </div>
  );
}

import { PatternDivider } from "@/components/pattern-divider";
import { Footer } from "@/components/site-shell";
import { PortalHero, PortalDownloads, ModeDoors, GameGlimpse, PortalCinematic } from "@/components/home-portal";
import { pageMetadata } from "@/lib/site";
import "./portal.css";
export const metadata = pageMetadata("Float", "/");
export default function Home() {
  return (
    <div className="float-portal">
      <main id="main">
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

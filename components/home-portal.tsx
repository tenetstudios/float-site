import webHero from "@/public/images/hero/float-web-hero.png";
import Image from "next/image";
import Link from "next/link";
import { ArtworkSlot } from "@/components/artwork-slot";
import { artwork, frogUnits, lionUnits, storeLinks, trailer } from "@/lib/site";

const modes = [
  { slug: "campaign", label: "Solo", title: "Campaign", lines: ["Fight through escalating missions.", "Master both sides.", "Meet the problem at the end."], note: "Situation developing." },
  { slug: "multiplayer", label: "PVP", title: "Multiplayer", lines: ["Build your wall.", "Send your balloons.", "Break theirs first."], note: "Someone will regret this." },
  { slug: "sandbox", label: "Free play", title: "Sandbox", lines: ["Build anything.", "Test everything.", "See what happens."], note: "Supervision not provided." },
];
export function PortalHero() {
  return (
    <header className="sky-hero" aria-labelledby="portal-title">
      <h1 id="portal-title" className="sr-only">Float - Tower Defense for iPhone and Android</h1>
      <Image
        src={webHero}
        alt="Float written in clouds above a helmeted frog peeking over a stone wall, with floating castles and red and gold lion balloons in a bright blue sky"
        width={1912}
        height={823}
        sizes="100vw"
        preload
        className="sky-hero-image"
      />
    </header>
  );
}
export function PortalDownloads() {
  return (
    <section className="portal-stores" aria-label="Download Float">
      <a href={storeLinks.ios}>
        <span className="portal-store-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <rect x="6" y="2" width="12" height="20" rx="2" />
            <path d="M12 18h.01" />
          </svg>
        </span>
        <span className="portal-store-copy"><small>Download on the</small><strong>App Store</strong></span>
        <span className="portal-store-arrow" aria-hidden="true">↗</span>
      </a>
      <a href={storeLinks.android}>
        <span className="portal-store-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
            <path d="M7 4.5v15l13-7.5z" />
          </svg>
        </span>
        <span className="portal-store-copy"><small>Get it on</small><strong>Google Play</strong></span>
        <span className="portal-store-arrow" aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
export function ModeDoors() {
  return <section className="portal-modes" id="modes" aria-label="Game modes"><div className="mode-doors">{modes.map((mode, index) => <Link className={`mode-door mode-${mode.slug}`} href={`/${mode.slug}`} key={mode.slug} aria-labelledby={`${mode.slug}-title`} aria-describedby={`${mode.slug}-copy`}><div className="mode-art"><ArtworkSlot asset={artwork[mode.slug]} contain={mode.slug === "campaign"} position="50% 50%" preload={mode.slug === "campaign"} sizes="(max-width: 700px) 94vw, 32vw" /><span className="mode-number" aria-hidden="true">0{index + 1}</span><span className="mode-label eyebrow">{mode.label}</span></div><div className="mode-copy"><div className="mode-title-row"><h3 id={`${mode.slug}-title`}>{mode.title}</h3><span className="mode-arrow" aria-hidden="true">↗</span></div><p id={`${mode.slug}-copy`}>{mode.lines.map(line => <span key={line}>{line}</span>)}</p><p className="mode-note">{mode.note}</p></div></Link>)}</div></section>;
}
export function GameGlimpse() {
  return <section className="game-glimpse" aria-labelledby="glimpse-title"><div className="glimpse-heading"><h2 id="glimpse-title" className="eyebrow">Known assets</h2><p>Frogs defend. Lions ascend.</p></div><div className="glimpse-sides">{[{ title: "Frogs", asset: artwork.frogsKnownAssets, units: frogUnits, position: "center", role: "Ground crew" }, { title: "Lions", asset: artwork.lionsKnownAssets, units: lionUnits, position: "center", role: "Air traffic" }].map(side => <figure className={`glimpse-side glimpse-${side.title.toLowerCase()}`} key={side.title}><ArtworkSlot asset={side.asset} position={side.position} sizes="(max-width: 700px) 94vw, 45vw" /><figcaption><div><h3>{side.title}</h3><span className="eyebrow">{side.role}</span></div><p>{side.units.map(unit => unit.alt).join(" / ")}</p></figcaption></figure>)}</div></section>;
}
export function PortalCinematic() {
  const { src, embedUrl, poster } = trailer.homepage;

  return (
    <section className="portal-cinematic" aria-labelledby="cinematic-title">
      <div className="portal-section-heading">
        <h2 id="cinematic-title">Float cinematic</h2>
        <span className="eyebrow">{embedUrl || src ? "Now Showing" : "Coming soon"}</span>
      </div>
      <div className="portal-screen">
        {embedUrl ? (
          <iframe src={embedUrl} title="Float cinematic" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen loading="lazy" />
        ) : src ? (
          <video controls playsInline preload="none" poster={poster} aria-labelledby="cinematic-title">
            <source src={src} type="video/mp4" />
            Your browser does not support video playback.
          </video>
        ) : (
          <div className="portal-screen-placeholder">
            <span className="eyebrow">Float / Tenet Studios</span>
            <div><p>FLOAT</p><span className="eyebrow">Cinematic coming soon</span></div>
            <span className="eyebrow">The sky is only the beginning.</span>
          </div>
        )}
      </div>
    </section>
  );
}

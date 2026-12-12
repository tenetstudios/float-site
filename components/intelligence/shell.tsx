import Image from "next/image";
import Link from "next/link";

export function IntelligenceHeader() {
  return (
    <header className="intelligence-header">
      <div className="intelligence-identity">
        <span className="intelligence-insignia" aria-hidden="true">
          <Image src="/images/intelligence/footer-lion-insignia.png" alt="" width={1024} height={1536} sizes="48px" />
        </span>
        <h1>Lion Intelligence Directorate</h1>
      </div>
      <p className="intelligence-clearance">Clearance: Command<span>Archive access // authorized</span></p>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="intelligence-footer">
      <div className="intelligence-downloads">
        <span>Get the game</span>
        <a href="https://apps.apple.com/us/app/float-e4f927/id6822096565"><span>App Store</span><small>Download now</small></a>
        <a href="https://play.google.com/store/apps/details?id=io.floatgame.app"><span>Google Play</span><small>Download now</small></a>
      </div>
      <nav aria-label="Footer navigation">
        <Link href="/">Home</Link>
        <Link href="/delete-account">Delete account</Link>
        {["About", "Privacy", "Terms", "Safety", "Contact"].map(label => <Link key={label} href={`/${label.toLowerCase()}`}>{label}</Link>)}
      </nav>
    </footer>
  );
}

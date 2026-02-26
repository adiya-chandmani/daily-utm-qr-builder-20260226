import Link from "next/link";

export default function SimplePage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="simplePage">
      <header className="simpleHeader">
        <Link className="simpleBrand" href="/">
          <span className="simpleBadge" aria-hidden>
            UTM
          </span>
          <span className="simpleBrandText">UTM Link + QR</span>
        </Link>
        <nav className="simpleNav" aria-label="Site navigation">
          <Link href="/about">About</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </header>

      <main className="simpleMain">
        <h1 className="simpleTitle">{title}</h1>
        <div className="simpleContent">{children}</div>
      </main>

      <footer className="simpleFooter">
        <p>Built as a tiny, privacy-friendly tool.</p>
      </footer>
    </div>
  );
}

import UtmBuilder from "@/components/UtmBuilder";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.badge} aria-hidden>
            UTM
          </div>
          <div>
            <h1 className={styles.title}>UTM 링크 생성기 + QR</h1>
            <p className={styles.subtitle}>
              광고/콘텐츠/오프라인 캠페인까지 — 클릭/유입을 깔끔하게 추적하세요.
            </p>
          </div>
        </div>
        <nav className={styles.nav} aria-label="Footer navigation">
          <a href="/about">About</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/contact">Contact</a>
        </nav>
      </header>

      <main className={styles.main}>
        <UtmBuilder />

        <section className={styles.copyBlock}>
          <h2>왜 UTM이 트래픽을 “돈”으로 바꿔주냐</h2>
          <p>
            UTM 파라미터는 <strong>어디에서</strong>(source),
            <strong>어떤 채널로</strong>(medium),
            <strong>어떤 캠페인</strong>(campaign)을 통해 유입됐는지 분석 도구(GA4 등)에
            기록해요.
          </p>
          <ul>
            <li>소스/매체 네이밍이 흔들리면 리포트가 지저분해집니다.</li>
            <li>
              그래서 이 페이지는 “기본값”을 제공하고, 복사/QR까지 한 번에 끝내요.
            </li>
          </ul>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>
          Made for daily traffic experiments. No tracking on this page. (UTM은
          당신의 링크에만 붙습니다.)
        </p>
      </footer>
    </div>
  );
}

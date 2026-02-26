export default function AboutPage() {
  return (
    <main style={{ maxWidth: 880, margin: "0 auto", padding: "40px 20px" }}>
      <h1>About</h1>
      <p>
        UTM 링크 생성기 + QR은 마케터/크리에이터/광고 운영자가 캠페인 성과를
        추적하기 쉽게 도와주는 작은 도구입니다.
      </p>
      <ul>
        <li>URL을 입력하고 UTM 값을 채우면 즉시 결과 링크가 생성됩니다.</li>
        <li>QR 코드를 PNG로 다운로드할 수 있어 오프라인 캠페인에 유용합니다.</li>
      </ul>
    </main>
  );
}

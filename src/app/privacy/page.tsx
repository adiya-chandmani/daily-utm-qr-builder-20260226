export default function PrivacyPage() {
  return (
    <main style={{ maxWidth: 880, margin: "0 auto", padding: "40px 20px" }}>
      <h1>Privacy Policy</h1>
      <p>
        이 사이트는 UTM 링크를 브라우저에서 생성합니다. 입력한 URL/파라미터는
        서버로 전송하지 않으며, 별도의 회원가입/로그인 기능이 없습니다.
      </p>
      <h2>Cookies / Tracking</h2>
      <p>
        현재 페이지 자체는 분석/추적 스크립트를 사용하지 않습니다. (추후
        광고(AdSense) 도입 시 쿠키/광고 식별자가 사용될 수 있습니다.)
      </p>
      <h2>Contact</h2>
      <p>
        문의: <a href="/contact">Contact 페이지</a>
      </p>
    </main>
  );
}

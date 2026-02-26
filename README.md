# UTM 링크 생성기 + QR

UTM 파라미터를 빠르게 붙이고, QR 코드(PNG)까지 한 번에 뽑는 작은 웹앱입니다.

## 로컬 실행

```bash
npm install
npm run dev
```

## 배포 (Vercel)

1. 이 리포를 GitHub에 푸시
2. Vercel에서 **New Project → Import Git Repository**
3. 환경변수(권장):
   - `NEXT_PUBLIC_SITE_URL` = 배포된 도메인 (예: `https://your-project.vercel.app`)

## AdSense (나중에)

도메인이 준비되면 AdSense 스니펫/광고 슬롯 컴포넌트를 추가합니다.
(현재는 광고 스크립트를 포함하지 않습니다.)

## 페이지

- `/` 메인 도구
- `/privacy`, `/terms`, `/about`, `/contact`

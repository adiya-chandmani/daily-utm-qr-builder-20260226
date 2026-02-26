"use client";

import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";

function safeTrim(s: string) {
  return (s ?? "").trim();
}

function buildUrl(baseUrl: string, params: Record<string, string>) {
  const url = new URL(baseUrl);
  for (const [k, v] of Object.entries(params)) {
    const key = safeTrim(k);
    const value = safeTrim(v);
    if (!key || !value) continue;
    url.searchParams.set(key, value);
  }
  return url.toString();
}

export default function UtmBuilder() {
  const [baseUrl, setBaseUrl] = useState("https://example.com/");
  const [utmSource, setUtmSource] = useState("google");
  const [utmMedium, setUtmMedium] = useState("cpc");
  const [utmCampaign, setUtmCampaign] = useState("brand");
  const [utmTerm, setUtmTerm] = useState("");
  const [utmContent, setUtmContent] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resultUrl = useMemo(() => {
    try {
      setError(null);
      const normalized = safeTrim(baseUrl);
      if (!normalized) return "";
      // URL() requires protocol; help the user a bit.
      const withProtocol = /^https?:\/\//i.test(normalized)
        ? normalized
        : `https://${normalized}`;

      return buildUrl(withProtocol, {
        utm_source: utmSource,
        utm_medium: utmMedium,
        utm_campaign: utmCampaign,
        utm_term: utmTerm,
        utm_content: utmContent,
      });
    } catch {
      setError("URL 형식이 올바르지 않아요. 예: https://example.com/page");
      return "";
    }
  }, [baseUrl, utmSource, utmMedium, utmCampaign, utmTerm, utmContent]);

  useEffect(() => {
    let cancelled = false;
    async function run() {
      if (!resultUrl) {
        setQrDataUrl(null);
        return;
      }
      try {
        const dataUrl = await QRCode.toDataURL(resultUrl, {
          margin: 1,
          width: 720,
          errorCorrectionLevel: "M",
          color: {
            dark: "#0b0b0e",
            light: "#ffffff",
          },
        });
        if (!cancelled) setQrDataUrl(dataUrl);
      } catch {
        if (!cancelled) setQrDataUrl(null);
      }
    }
    run();
    return () => {
      cancelled = true;
    };
  }, [resultUrl]);

  async function copy() {
    if (!resultUrl) return;
    await navigator.clipboard.writeText(resultUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1100);
  }

  return (
    <section className="card">
      <div className="grid">
        <div className="left">
          <div className="field">
            <label>기본 URL</label>
            <input
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder="https://example.com/landing"
              inputMode="url"
              aria-describedby="baseUrlHelp"
            />
            <p className="help" id="baseUrlHelp">
              http(s)로 시작하지 않아도 자동으로 붙여줘요.
            </p>
          </div>

          <div className="two">
            <div className="field">
              <label>utm_source</label>
              <input
                value={utmSource}
                onChange={(e) => setUtmSource(e.target.value)}
                placeholder="google"
                autoCapitalize="none"
              />
              <p className="help">트래픽 출처 (예: google, newsletter)</p>
            </div>
            <div className="field">
              <label>utm_medium</label>
              <input
                value={utmMedium}
                onChange={(e) => setUtmMedium(e.target.value)}
                placeholder="cpc"
                autoCapitalize="none"
              />
              <p className="help">마케팅 매체 (예: cpc, email, social)</p>
            </div>
          </div>

          <div className="field">
            <label>utm_campaign</label>
            <input
              value={utmCampaign}
              onChange={(e) => setUtmCampaign(e.target.value)}
              placeholder="spring_sale"
              autoCapitalize="none"
            />
            <p className="help">캠페인 이름 (예: brand, launch, 2026-q1)</p>
          </div>

          <div className="two">
            <div className="field">
              <label>utm_term (선택)</label>
              <input
                value={utmTerm}
                onChange={(e) => setUtmTerm(e.target.value)}
                placeholder="running shoes"
                autoCapitalize="none"
              />
              <p className="help">키워드/검색어</p>
            </div>
            <div className="field">
              <label>utm_content (선택)</label>
              <input
                value={utmContent}
                onChange={(e) => setUtmContent(e.target.value)}
                placeholder="banner_a"
                autoCapitalize="none"
              />
              <p className="help">A/B 테스트 구분값</p>
            </div>
          </div>

          <div className="result" aria-live="polite">
            <div className="resultTop">
              <span className="resultLabel">결과 URL</span>
              <button
                className="btn"
                type="button"
                onClick={copy}
                disabled={!resultUrl}
              >
                {copied ? "복사됨" : "복사"}
              </button>
            </div>
            <div className="resultBox" role="textbox" aria-readonly>
              {resultUrl || "URL을 입력하면 여기에 생성돼요."}
            </div>
            {error ? <p className="error">{error}</p> : null}
          </div>

          <details className="details">
            <summary>팁: 일관된 네이밍 규칙</summary>
            <ul>
              <li>
                소문자 + 하이픈 추천 (예: <code>spring-sale</code>)
              </li>
              <li>
                공백 대신 <code>-</code> 또는 <code>_</code>
              </li>
              <li>
                캠페인/소스/매체를 팀 규칙으로 고정하면 리포트가 깨끗해져요
              </li>
            </ul>
          </details>
        </div>

        <div className="right">
          <div className="qrWrap">
            <div className="qrTop">
              <span className="resultLabel">QR 코드</span>
              {qrDataUrl ? (
                <a className="btn ghost" href={qrDataUrl} download="utm-qr.png">
                  PNG 다운로드
                </a>
              ) : (
                <button className="btn ghost" type="button" disabled>
                  PNG 다운로드
                </button>
              )}
            </div>
            <div className="qrBox" aria-label="QR code preview">
              {qrDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={qrDataUrl} alt="UTM QR" />
              ) : (
                <div className="qrPlaceholder">URL을 만들면 QR이 생성돼요</div>
              )}
            </div>
            <p className="help">
              QR은 브로셔/포스터/오프라인 캠페인에 붙여두면 전환 추적이 쉬워져요.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

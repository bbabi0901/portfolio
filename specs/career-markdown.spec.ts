import { describe, it, expect } from "vitest";
import { parseBulletGroups } from "@/lib/career-markdown";

describe("parseBulletGroups — 마크다운 링크 (EC-55)", () => {
  it("불릿의 [라벨](URL)은 라벨만 남긴다 — 긴 URL이 모바일 화면을 넘기지 않도록", () => {
    const groups = parseBulletGroups([
      "### 사내 디자인 시스템",
      "- [W3C DTCG 포맷](https://app.notion.com/p/430656db6947815d980bce048ae02c70)으로 토큰을 정의",
      "- 2026.11 출시 · [App Store 링크](https://apps.apple.com/kr/app/id6804370875)",
    ]);
    expect(groups).toEqual([
      ["사내 디자인 시스템", "W3C DTCG 포맷으로 토큰을 정의", "2026.11 출시 · App Store 링크"],
    ]);
  });
});

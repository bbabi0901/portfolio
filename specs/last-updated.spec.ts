import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { getLastUpdatedKst } from "@/lib/last-updated";
import { clearCorpusCache } from "@/services/corpus-loader";
import { clearEnvCache } from "@/lib/env";
import { clearPortfolioCache, loadPortfolio } from "@/lib/portfolio-data";

const original = process.env.CORPUS_S3_BUCKET;

const corpus = (generatedAt: string) =>
  JSON.stringify({
    version: "9.9.9",
    generatedAt,
    chunks: [{ id: "c1", text: "본문" }],
    suggestedQuestions: [],
    profile: { name: "김윤수" },
  });

beforeEach(() => {
  process.env.CORPUS_S3_BUCKET = "corpus-bucket";
  clearEnvCache();
  clearCorpusCache();
  clearPortfolioCache();
});

afterEach(() => {
  if (original === undefined) delete process.env.CORPUS_S3_BUCKET;
  else process.env.CORPUS_S3_BUCKET = original;
  clearEnvCache();
  clearCorpusCache();
});

describe("getLastUpdatedKst (TS-106)", () => {
  it("S3 corpus 의 generatedAt 을 KST 날짜로 반환 — 커밋 데이터가 아니라 Lambda 갱신 시점", async () => {
    const result = await getLastUpdatedKst({
      fetchCorpus: async () => corpus("2026-11-26T13:53:45+09:00"),
    });
    expect(result).toBe("2026-11-26");
  });

  it("UTC 자정 직전 시각은 KST 다음 날로 표기", async () => {
    const result = await getLastUpdatedKst({
      fetchCorpus: async () => corpus("2026-11-25T23:30:00Z"),
    });
    expect(result).toBe("2026-11-26");
  });

  it("S3 장애 시 커밋 데이터 generatedAt 으로 폴백", async () => {
    const result = await getLastUpdatedKst({
      fetchCorpus: async () => {
        throw new Error("network");
      },
    });
    const committed = new Date(loadPortfolio().generatedAt);
    expect(result).toBe(
      new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(committed),
    );
  });

  it("generatedAt 이 날짜로 해석 불가하면 undefined (푸터는 '—')", async () => {
    const result = await getLastUpdatedKst({
      fetchCorpus: async () => corpus("not-a-date"),
    });
    expect(result).toBeUndefined();
  });
});

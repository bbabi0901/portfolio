import { loadRuntimeCorpus, type CorpusLoaderOptions } from "@/services/corpus-loader";

const KST_DATE_FORMAT = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Seoul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/**
 * 푸터·사이드시트 "마지막 업데이트" (FEAT-046, TS-106).
 * 챗봇과 같은 런타임 corpus(S3, Lambda 갱신)의 generatedAt 기준 — 커밋 데이터 기준이면
 * 노션 반영 후에도 재배포 전까지 옛 날짜가 남는다. 장애 시 corpus-loader 가 커밋 데이터로 폴백.
 */
export async function getLastUpdatedKst(opts?: CorpusLoaderOptions): Promise<string | undefined> {
  try {
    const data = await loadRuntimeCorpus(opts);
    const date = new Date(data.generatedAt);
    if (Number.isNaN(date.getTime())) return undefined;
    return KST_DATE_FORMAT.format(date);
  } catch {
    return undefined;
  }
}

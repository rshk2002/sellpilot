import { coupangRules } from "./coupang";
import { naverRules } from "./naver";
import { amazonRules } from "./amazon";
import type { Platform } from "@/types/product";

export const platformRules = {
  coupang: coupangRules,
  naver: naverRules,
  amazon: amazonRules,
} as const;

export function getPlatformRules(platform: Platform) {
  return platformRules[platform];
}

export function getPlatformRulesText(platform: Platform): string {
  const rules = platformRules[platform];
  return `
## ${rules.name} SEO 규칙

### 제목 (최대 ${rules.title.maxLength}자)
포맷: ${rules.title.format}
규칙:
${rules.title.rules.map((r) => `- ${r}`).join("\n")}

### 상품 설명
포맷: ${rules.description.format}
규칙:
${rules.description.rules.map((r) => `- ${r}`).join("\n")}

### 키워드 (최대 ${rules.keywords.maxCount}개)
규칙:
${rules.keywords.rules.map((r) => `- ${r}`).join("\n")}

${
  rules.tags.maxCount > 0
    ? `### 태그 (최대 ${rules.tags.maxCount}개)
규칙:
${rules.tags.rules.map((r) => `- ${r}`).join("\n")}`
    : ""
}
`.trim();
}

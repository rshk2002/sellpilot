import type { Platform, ImageAnalysis } from "@/types/product";
import { getPlatformRulesText } from "@/lib/platforms";

export function buildAnalyzePrompt(): string {
  return `당신은 이커머스 상품 이미지 분석 전문가입니다.
제공된 상품 이미지를 분석하고, 다음 정보를 JSON 형식으로 추출하세요.

반드시 아래 JSON 스키마에 맞게 응답하세요:

{
  "product_type": "상품 종류 (예: 무선 이어폰, 여성 원피스, 주방세제)",
  "category_suggestion": "적합한 카테고리 (예: 가전/디지털 > 이어폰/헤드폰)",
  "physical_attributes": {
    "colors": ["색상1", "색상2"],
    "materials": ["소재1", "소재2"],
    "size_description": "크기/사이즈 설명"
  },
  "key_features": ["특징1", "특징2", "특징3"],
  "use_cases": ["사용 장면1", "사용 장면2"],
  "target_demographic": "타겟 고객층",
  "brand_visible": "이미지에서 보이는 브랜드명 (없으면 null)",
  "selling_points": ["셀링포인트1", "셀링포인트2", "셀링포인트3"]
}

JSON만 응답하세요. 다른 텍스트는 포함하지 마세요.`;
}

export function buildGeneratePrompt(params: {
  imageAnalysis: ImageAnalysis;
  productInfo: {
    original_name: string;
    category: string | null;
    price: number | null;
    features: string[];
    target_audience: string | null;
  };
  platforms: Platform[];
}): string {
  const { imageAnalysis, productInfo, platforms } = params;

  const platformSections = platforms
    .map((p) => getPlatformRulesText(p))
    .join("\n\n---\n\n");

  const platformKeys = platforms
    .map(
      (p) => `
    "${p}": {
      "title": "최적화된 상품 제목",
      "description": "상세 설명 (HTML 가능)",
      "keywords": ["키워드1", "키워드2", ...],
      "meta_title": "메타 타이틀 (60자 이내)",
      "meta_description": "메타 디스크립션 (160자 이내)",
      "tags": ["태그1", "태그2", ...]
    }`
    )
    .join(",");

  return `당신은 이커머스 SEO 최적화 전문가입니다.
아래 상품 정보와 이미지 분석 결과를 바탕으로, 각 플랫폼에 최적화된 SEO 콘텐츠를 생성하세요.

## 상품 정보
- 상품명: ${productInfo.original_name}
- 카테고리: ${productInfo.category || imageAnalysis.category_suggestion}
- 가격: ${productInfo.price ? `${productInfo.price.toLocaleString()}원` : "미정"}
- 핵심 특징: ${productInfo.features.length > 0 ? productInfo.features.join(", ") : imageAnalysis.key_features.join(", ")}
- 타겟 고객: ${productInfo.target_audience || imageAnalysis.target_demographic}

## 이미지 분석 결과
- 상품 유형: ${imageAnalysis.product_type}
- 색상: ${imageAnalysis.physical_attributes.colors.join(", ")}
- 소재: ${imageAnalysis.physical_attributes.materials.join(", ")}
- 크기: ${imageAnalysis.physical_attributes.size_description}
- 주요 셀링포인트: ${imageAnalysis.selling_points.join(", ")}
- 사용 장면: ${imageAnalysis.use_cases.join(", ")}
${imageAnalysis.brand_visible ? `- 브랜드: ${imageAnalysis.brand_visible}` : ""}

## 플랫폼별 SEO 규칙

${platformSections}

## 응답 형식

반드시 아래 JSON 형식으로만 응답하세요:

{
  "results": {${platformKeys}
  }
}

중요 지침:
1. 각 플랫폼의 제목 길이 제한을 반드시 준수하세요
2. 키워드는 실제 소비자가 검색할 법한 자연스러운 검색어로 작성하세요
3. 설명은 구매 전환을 유도하는 설득력 있는 카피로 작성하세요
4. 과장 광고 문구는 피하고 사실에 기반하세요
5. JSON만 응답하세요`;
}

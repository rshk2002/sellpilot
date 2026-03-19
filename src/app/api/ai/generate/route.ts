import { NextRequest, NextResponse } from "next/server";
import { analyzeImage, generateSEOContent } from "@/lib/ai/claude";
import type { Platform } from "@/types/product";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      imageUrls: string[];
      productInfo: {
        original_name: string;
        category: string | null;
        price: number | null;
        features: string[];
        target_audience: string | null;
      };
      platforms: Platform[];
    };

    const { imageUrls, productInfo, platforms } = body;

    if (!imageUrls || imageUrls.length === 0) {
      return NextResponse.json(
        { error: "이미지가 필요합니다" },
        { status: 400 }
      );
    }
    if (!platforms || platforms.length === 0) {
      return NextResponse.json(
        { error: "플랫폼을 선택해주세요" },
        { status: 400 }
      );
    }

    // Step 1: 이미지 분석
    const imageAnalysis = await analyzeImage(imageUrls);

    // Step 2: SEO 콘텐츠 생성
    const results = await generateSEOContent({
      imageAnalysis,
      productInfo,
      platforms,
    });

    return NextResponse.json({
      imageAnalysis,
      results,
    });
  } catch (error) {
    console.error("Generate error:", error);
    return NextResponse.json(
      { error: "SEO 콘텐츠 생성 중 오류가 발생했습니다" },
      { status: 500 }
    );
  }
}

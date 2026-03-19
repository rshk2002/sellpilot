import { NextRequest, NextResponse } from "next/server";
import { analyzeImage } from "@/lib/ai/claude";

export async function POST(request: NextRequest) {
  try {
    const { imageUrls } = (await request.json()) as { imageUrls: string[] };

    if (!imageUrls || imageUrls.length === 0) {
      return NextResponse.json(
        { error: "이미지 URL이 필요합니다" },
        { status: 400 }
      );
    }

    const analysis = await analyzeImage(imageUrls);
    return NextResponse.json({ analysis });
  } catch (error) {
    console.error("Image analysis error:", error);
    return NextResponse.json(
      { error: "이미지 분석 중 오류가 발생했습니다" },
      { status: 500 }
    );
  }
}

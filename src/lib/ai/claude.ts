import Anthropic from "@anthropic-ai/sdk";
import type { ImageAnalysis, Platform } from "@/types/product";
import { buildAnalyzePrompt, buildGeneratePrompt } from "./prompts";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function analyzeImage(
  imageUrls: string[]
): Promise<ImageAnalysis> {
  const imageContent: Anthropic.Messages.ImageBlockParam[] = imageUrls.map(
    (url) => {
      if (url.startsWith("data:")) {
        const match = url.match(/^data:(image\/\w+);base64,(.+)$/);
        if (match) {
          return {
            type: "image" as const,
            source: {
              type: "base64" as const,
              media_type: match[1] as "image/jpeg" | "image/png" | "image/gif" | "image/webp",
              data: match[2],
            },
          };
        }
      }
      return {
        type: "image" as const,
        source: { type: "url" as const, url },
      };
    }
  );

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: [...imageContent, { type: "text", text: buildAnalyzePrompt() }],
      },
    ],
  });

  const text =
    response.content[0].type === "text" ? response.content[0].text : "";
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Failed to parse image analysis response");
  }
  return JSON.parse(jsonMatch[0]) as ImageAnalysis;
}

export async function generateSEOContent(params: {
  imageAnalysis: ImageAnalysis;
  productInfo: {
    original_name: string;
    category: string | null;
    price: number | null;
    features: string[];
    target_audience: string | null;
  };
  platforms: Platform[];
}): Promise<
  Record<
    string,
    {
      title: string;
      description: string;
      keywords: string[];
      meta_title: string;
      meta_description: string;
      tags: string[];
    }
  >
> {
  const prompt = buildGeneratePrompt(params);

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  const text =
    response.content[0].type === "text" ? response.content[0].text : "";
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Failed to parse SEO generation response");
  }
  const parsed = JSON.parse(jsonMatch[0]);
  return parsed.results;
}

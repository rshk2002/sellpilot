"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface PlatformResult {
  title: string;
  description: string;
  keywords: string[];
  meta_title: string;
  meta_description: string;
  tags: string[];
}

interface ResultCardProps {
  platform: string;
  platformName: string;
  result: PlatformResult;
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleCopy}
      className="h-7 text-xs"
    >
      {copied ? "복사됨!" : `${label} 복사`}
    </Button>
  );
}

export function ResultCard({
  platformName,
  result,
}: ResultCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{platformName}</CardTitle>
        <CardDescription>AI가 생성한 SEO 최적화 콘텐츠</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {/* 제목 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-sm text-muted-foreground">
              상품 제목
            </h4>
            <CopyButton text={result.title} label="제목" />
          </div>
          <p className="text-base font-medium bg-muted/50 p-3 rounded-lg">
            {result.title}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {result.title.length}자
          </p>
        </div>

        <Separator />

        {/* 설명 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-sm text-muted-foreground">
              상품 설명
            </h4>
            <CopyButton text={result.description} label="설명" />
          </div>
          <div
            className="bg-muted/50 p-3 rounded-lg text-sm [&_h2]:text-base [&_h2]:font-semibold [&_h2]:mt-4 [&_h2]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-2 [&_li]:my-1 [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-border [&_td]:px-3 [&_td]:py-2 [&_tr:first-child]:bg-muted [&_strong]:font-semibold"
            dangerouslySetInnerHTML={{ __html: result.description }}
          />
        </div>

        <Separator />

        {/* 키워드 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-sm text-muted-foreground">
              키워드
            </h4>
            <CopyButton text={result.keywords.join(", ")} label="키워드" />
          </div>
          <div className="flex flex-wrap gap-2">
            {result.keywords.map((kw, i) => (
              <Badge key={i} variant="secondary">
                {kw}
              </Badge>
            ))}
          </div>
        </div>

        {/* 태그 */}
        {result.tags && result.tags.length > 0 && (
          <>
            <Separator />
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-sm text-muted-foreground">
                  태그
                </h4>
                <CopyButton
                  text={result.tags.map((t) => `#${t}`).join(" ")}
                  label="태그"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {result.tags.map((tag, i) => (
                  <Badge key={i} variant="outline">
                    #{tag}
                  </Badge>
                ))}
              </div>
            </div>
          </>
        )}

        {/* 메타 */}
        {(result.meta_title || result.meta_description) && (
          <>
            <Separator />
            <div>
              <h4 className="font-semibold text-sm text-muted-foreground mb-2">
                메타 태그
              </h4>
              {result.meta_title && (
                <div className="mb-2">
                  <span className="text-xs text-muted-foreground">
                    Meta Title:
                  </span>
                  <p className="text-sm">{result.meta_title}</p>
                </div>
              )}
              {result.meta_description && (
                <div>
                  <span className="text-xs text-muted-foreground">
                    Meta Description:
                  </span>
                  <p className="text-sm">{result.meta_description}</p>
                </div>
              )}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

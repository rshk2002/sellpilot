"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImageUploader } from "@/components/product/ImageUploader";
import {
  ProductInfoForm,
  type ProductInfo,
} from "@/components/product/ProductInfoForm";
import { PlatformSelector } from "@/components/product/PlatformSelector";
import { ResultCard } from "@/components/results/ResultCard";
import type { Platform } from "@/types/product";

const PLATFORM_NAMES: Record<Platform, string> = {
  coupang: "쿠팡",
  naver: "네이버 스마트스토어",
  amazon: "Amazon",
};

interface GeneratedResults {
  [platform: string]: {
    title: string;
    description: string;
    keywords: string[];
    meta_title: string;
    meta_description: string;
    tags: string[];
  };
}

export default function GeneratePage() {
  const [step, setStep] = useState(1);
  const [images, setImages] = useState<File[]>([]);
  const [productInfo, setProductInfo] = useState<ProductInfo>({
    original_name: "",
    category: "",
    price: "",
    features: "",
    target_audience: "",
  });
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState("");
  const [results, setResults] = useState<GeneratedResults | null>(null);
  const [error, setError] = useState("");

  const canProceedStep1 = images.length > 0;
  const canProceedStep2 = productInfo.original_name.trim() !== "";
  const canGenerate = platforms.length > 0;

  const handleGenerate = async () => {
    setIsLoading(true);
    setError("");
    setLoadingStatus("이미지를 업로드하는 중...");

    try {
      // 이미지를 base64 data URL로 변환
      const imageUrls = await Promise.all(
        images.map(
          (file) =>
            new Promise<string>((resolve, reject) => {
              const reader = new FileReader();
              reader.onload = () => resolve(reader.result as string);
              reader.onerror = reject;
              reader.readAsDataURL(file);
            })
        )
      );

      setLoadingStatus("AI가 상품을 분석하고 SEO 콘텐츠를 생성하는 중...");

      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageUrls,
          productInfo: {
            original_name: productInfo.original_name,
            category: productInfo.category || null,
            price: productInfo.price ? parseInt(productInfo.price) : null,
            features: productInfo.features
              ? productInfo.features.split(",").map((f) => f.trim())
              : [],
            target_audience: productInfo.target_audience || null,
          },
          platforms,
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "생성에 실패했습니다");
      }

      const data = await response.json();
      setResults(data.results);
      setStep(4);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "알 수 없는 오류가 발생했습니다"
      );
    } finally {
      setIsLoading(false);
      setLoadingStatus("");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">SEO 콘텐츠 생성</h1>
        <p className="text-muted-foreground mt-1">
          상품 이미지와 정보를 입력하면 플랫폼별 최적화된 콘텐츠를 자동
          생성합니다
        </p>
      </div>

      {/* 스텝 인디케이터 */}
      <div className="flex items-center gap-2">
        {[
          { n: 1, label: "이미지 업로드" },
          { n: 2, label: "상품 정보" },
          { n: 3, label: "플랫폼 선택" },
          { n: 4, label: "결과" },
        ].map(({ n, label }) => (
          <div key={n} className="flex items-center gap-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= n
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {n}
            </div>
            <span
              className={`text-sm hidden sm:inline ${
                step >= n ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              {label}
            </span>
            {n < 4 && (
              <div className="w-8 h-px bg-border hidden sm:block" />
            )}
          </div>
        ))}
      </div>

      {error && (
        <div className="bg-destructive/10 text-destructive p-4 rounded-lg">
          {error}
        </div>
      )}

      {/* Step 1: 이미지 업로드 */}
      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>1. 상품 이미지 업로드</CardTitle>
            <CardDescription>
              상품 사진을 올려주세요. AI가 이미지를 분석하여 특징을 자동으로
              추출합니다.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ImageUploader images={images} onImagesChange={setImages} />
            <div className="flex justify-end">
              <Button onClick={() => setStep(2)} disabled={!canProceedStep1}>
                다음
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: 상품 정보 */}
      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>2. 상품 정보 입력</CardTitle>
            <CardDescription>
              기본 정보를 입력해주세요. 비워두면 AI가 이미지에서 자동으로
              판단합니다.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ProductInfoForm
              productInfo={productInfo}
              onChange={setProductInfo}
            />
            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>
                이전
              </Button>
              <Button onClick={() => setStep(3)} disabled={!canProceedStep2}>
                다음
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: 플랫폼 선택 & 생성 */}
      {step === 3 && (
        <Card>
          <CardHeader>
            <CardTitle>3. 타겟 플랫폼 선택</CardTitle>
            <CardDescription>
              SEO 콘텐츠를 생성할 플랫폼을 선택하세요. 복수 선택 가능합니다.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <PlatformSelector selected={platforms} onChange={setPlatforms} />
            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(2)}>
                이전
              </Button>
              <Button
                onClick={handleGenerate}
                disabled={!canGenerate || isLoading}
                className="min-w-[160px]"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                    생성 중...
                  </span>
                ) : (
                  "SEO 콘텐츠 생성하기"
                )}
              </Button>
            </div>
            {isLoading && loadingStatus && (
              <p className="text-sm text-muted-foreground text-center animate-pulse">
                {loadingStatus}
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Step 4: 결과 */}
      {step === 4 && results && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">생성 결과</h2>
            <Button
              variant="outline"
              onClick={() => {
                setResults(null);
                setStep(1);
                setImages([]);
                setProductInfo({
                  original_name: "",
                  category: "",
                  price: "",
                  features: "",
                  target_audience: "",
                });
                setPlatforms([]);
              }}
            >
              새로 생성하기
            </Button>
          </div>

          <Tabs defaultValue={platforms[0]}>
            <TabsList>
              {platforms.map((p) => (
                <TabsTrigger key={p} value={p}>
                  {PLATFORM_NAMES[p]}
                </TabsTrigger>
              ))}
            </TabsList>
            {platforms.map((p) => (
              <TabsContent key={p} value={p}>
                {results[p] ? (
                  <ResultCard
                    platform={p}
                    platformName={PLATFORM_NAMES[p]}
                    result={results[p]}
                  />
                ) : (
                  <p className="text-muted-foreground p-4">
                    이 플랫폼의 결과가 없습니다.
                  </p>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      )}
    </div>
  );
}

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="border-b">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold">SellPilot</h1>
          <Link href="/generate">
            <Button>시작하기</Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="flex-1 flex items-center">
        <div className="max-w-6xl mx-auto px-6 py-24 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            상품 사진 한 장으로
            <br />
            <span className="text-primary">3개 플랫폼 SEO</span>를 한번에
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            쿠팡, 네이버 스마트스토어, 아마존 — 각 플랫폼에 최적화된 상품
            제목, 설명, 키워드를 AI가 자동으로 생성합니다. 상품 등록 시간을
            90% 절약하세요.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/generate">
              <Button size="lg" className="text-base px-8">
                무료로 시작하기
              </Button>
            </Link>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            회원가입 없이 바로 사용 가능
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="border-t bg-muted/30">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <h3 className="text-2xl font-bold text-center mb-12">
            왜 SellPilot인가?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "📸",
                title: "이미지 자동 분석",
                desc: "상품 사진만 올리면 AI가 색상, 소재, 특징을 자동으로 파악합니다.",
              },
              {
                icon: "🎯",
                title: "플랫폼별 최적화",
                desc: "쿠팡 C-Rank, 네이버 D.I.A, 아마존 A9 — 각 알고리즘에 맞춰 최적화합니다.",
              },
              {
                icon: "⚡",
                title: "30초 만에 완료",
                desc: "상품 하나당 30분 걸리던 작업을 30초로 단축합니다.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="text-center p-6 rounded-xl bg-background border"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h4 className="font-semibold text-lg mb-2">{feature.title}</h4>
                <p className="text-muted-foreground text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <h3 className="text-2xl font-bold text-center mb-12">
            3단계로 끝
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "이미지 업로드",
                desc: "상품 사진을 드래그 앤 드롭으로 업로드합니다.",
              },
              {
                step: "2",
                title: "정보 입력 & 플랫폼 선택",
                desc: "상품명과 기본 정보를 입력하고 타겟 플랫폼을 선택합니다.",
              },
              {
                step: "3",
                title: "결과 복사",
                desc: "AI가 생성한 SEO 콘텐츠를 클릭 한 번으로 복사합니다.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h4 className="font-semibold text-lg mb-2">{item.title}</h4>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t bg-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto px-6 py-16 text-center">
          <h3 className="text-2xl font-bold mb-4">
            지금 바로 시작하세요
          </h3>
          <p className="mb-6 opacity-90">
            매달 5개 상품까지 무료로 사용할 수 있습니다.
          </p>
          <Link href="/generate">
            <Button
              size="lg"
              variant="secondary"
              className="text-base px-8"
            >
              무료로 시작하기
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-muted-foreground">
          &copy; 2026 SellPilot. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

"use client";

import type { Platform } from "@/types/product";

const PLATFORMS: { id: Platform; name: string; icon: string; desc: string }[] = [
  {
    id: "coupang",
    name: "쿠팡",
    icon: "🟥",
    desc: "로켓배송/로켓그로스 최적화",
  },
  {
    id: "naver",
    name: "네이버 스마트스토어",
    icon: "🟩",
    desc: "C-Rank, D.I.A 검색 최적화",
  },
  {
    id: "amazon",
    name: "Amazon",
    icon: "🟧",
    desc: "A9 알고리즘, Backend Keywords",
  },
];

interface PlatformSelectorProps {
  selected: Platform[];
  onChange: (platforms: Platform[]) => void;
}

export function PlatformSelector({
  selected,
  onChange,
}: PlatformSelectorProps) {
  const toggle = (platform: Platform) => {
    if (selected.includes(platform)) {
      onChange(selected.filter((p) => p !== platform));
    } else {
      onChange([...selected, platform]);
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {PLATFORMS.map((platform) => {
        const isSelected = selected.includes(platform.id);
        return (
          <button
            key={platform.id}
            type="button"
            onClick={() => toggle(platform.id)}
            className={`p-4 rounded-xl border-2 text-left transition-all ${
              isSelected
                ? "border-primary bg-primary/5 shadow-sm"
                : "border-border hover:border-primary/30"
            }`}
          >
            <div className="text-2xl mb-1">{platform.icon}</div>
            <div className="font-semibold">{platform.name}</div>
            <div className="text-xs text-muted-foreground mt-1">
              {platform.desc}
            </div>
          </button>
        );
      })}
    </div>
  );
}

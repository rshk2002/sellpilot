"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export interface ProductInfo {
  original_name: string;
  category: string;
  price: string;
  features: string;
  target_audience: string;
}

interface ProductInfoFormProps {
  productInfo: ProductInfo;
  onChange: (info: ProductInfo) => void;
}

export function ProductInfoForm({ productInfo, onChange }: ProductInfoFormProps) {
  const update = (field: keyof ProductInfo, value: string) => {
    onChange({ ...productInfo, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">상품명 *</Label>
        <Input
          id="name"
          placeholder="예: 무선 블루투스 이어폰"
          value={productInfo.original_name}
          onChange={(e) => update("original_name", e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="category">카테고리</Label>
          <Input
            id="category"
            placeholder="예: 가전/디지털 (비워두면 AI가 자동 분류)"
            value={productInfo.category}
            onChange={(e) => update("category", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="price">가격 (원)</Label>
          <Input
            id="price"
            type="number"
            placeholder="예: 29900"
            value={productInfo.price}
            onChange={(e) => update("price", e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="features">핵심 특징</Label>
        <Textarea
          id="features"
          placeholder="쉼표로 구분하여 입력&#10;예: 노이즈캔슬링, 30시간 배터리, IPX5 방수"
          value={productInfo.features}
          onChange={(e) => update("features", e.target.value)}
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="target">타겟 고객</Label>
        <Input
          id="target"
          placeholder="예: 20-30대 직장인 (비워두면 AI가 자동 판단)"
          value={productInfo.target_audience}
          onChange={(e) => update("target_audience", e.target.value)}
        />
      </div>
    </div>
  );
}

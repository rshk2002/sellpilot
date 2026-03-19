export const amazonRules = {
  platform: "amazon" as const,
  name: "Amazon",
  title: {
    maxLength: 200,
    format: "Brand + Product Name + Key Feature + Size/Color/Quantity",
    rules: [
      "Capitalize the first letter of each word",
      "Do not use ALL CAPS",
      "Include the most important keywords naturally",
      "Brand name first, then product type",
      "Include size, color, quantity, or pack count if relevant",
      "Avoid promotional phrases (Best Seller, Free Shipping)",
    ],
  },
  description: {
    format: "HTML supported for A+ Content, plain text for standard",
    rules: [
      "5 bullet points highlighting key benefits",
      "Each bullet point starts with a capitalized benefit keyword",
      "Focus on benefits, not just features",
      "Include relevant dimensions, materials, compatibility",
      "Address common customer questions preemptively",
      "150-300 words for product description",
    ],
  },
  keywords: {
    maxCount: 7,
    rules: [
      "Backend search terms (not visible to customers)",
      "Do NOT repeat words already in the title",
      "Include synonyms and alternative spellings",
      "Include Spanish translations for US market",
      "No competitor brand names",
      "No subjective claims (best, amazing)",
    ],
  },
  tags: {
    maxCount: 0,
    rules: [],
  },
};

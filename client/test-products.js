// Test products to verify auto-categorization
const testProducts = [
  {
    name: "Gold Clover Necklace",
    description: "Beautiful jewelry piece with protective symbols",
    expectedCategory: "Jewelry",
  },
  {
    name: "Luxury Kitchen Storage Set",
    description: "Premium home organization solutions for modern kitchens",
    expectedCategory: "Home & Kitchen",
  },
  {
    name: "Silk Lingerie Collection",
    description: "Elegant clothing made from finest materials",
    expectedCategory: "Clothing",
  },
  {
    name: "Designer Handbag",
    description: "Premium leather accessories for sophisticated women",
    expectedCategory: "Shoes & Accessories",
  },
  {
    name: "Natural Glow Serum",
    description: "Premium skincare product for radiant beauty",
    expectedCategory: "Beauty",
  },
];

// Auto-categorization function (same as in ProductUpload.tsx)
const autoDetectCategory = (name, description) => {
  const text = (name + " " + description).toLowerCase();

  if (
    text.includes("jewelry") ||
    text.includes("necklace") ||
    text.includes("bracelet") ||
    text.includes("ring") ||
    text.includes("earring") ||
    text.includes("pendant")
  ) {
    return "Jewelry";
  }
  if (
    text.includes("kitchen") ||
    text.includes("home") ||
    text.includes("storage") ||
    text.includes("decor")
  ) {
    return "Home & Kitchen";
  }
  if (
    text.includes("clothing") ||
    text.includes("shirt") ||
    text.includes("dress") ||
    text.includes("lingerie") ||
    text.includes("leggings") ||
    text.includes("activewear")
  ) {
    return "Clothing";
  }
  if (
    text.includes("shoes") ||
    text.includes("handbag") ||
    text.includes("bag") ||
    text.includes("accessories") ||
    text.includes("boots") ||
    text.includes("heels")
  ) {
    return "Shoes & Accessories";
  }
  if (
    text.includes("beauty") ||
    text.includes("skincare") ||
    text.includes("makeup") ||
    text.includes("fragrance") ||
    text.includes("serum") ||
    text.includes("lip")
  ) {
    return "Beauty";
  }
  return "";
};

// Test the auto-categorization
console.log("Testing Auto-Categorization:");
testProducts.forEach((product) => {
  const detectedCategory = autoDetectCategory(
    product.name,
    product.description,
  );
  const isCorrect = detectedCategory === product.expectedCategory;

  console.log(`\n✅ Product: ${product.name}`);
  console.log(`   Expected: ${product.expectedCategory}`);
  console.log(`   Detected: ${detectedCategory}`);
  console.log(`   Status: ${isCorrect ? "✅ PASS" : "❌ FAIL"}`);
});

export { testProducts, autoDetectCategory };

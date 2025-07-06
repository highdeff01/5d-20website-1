import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  Upload,
  Search,
  ShoppingBag,
  Menu,
  Plus,
  Trash2,
  Eye,
  Heart,
  Star,
  ImageIcon,
  DollarSign,
  Tag,
  Sparkles,
  Crown,
  Camera,
  X,
  Check,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

interface Product {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  description: string;
  category: string;
  images: string[];
  tags: string[];
  rating: number;
  isNew: boolean;
  isBestseller: boolean;
  isFavorite: boolean;
  condition: "new" | "like-new" | "used" | "refurbished";
  brand?: string;
  size?: string;
  color?: string;
  material?: string;
  dateAdded: string;
}

export default function ProductUpload() {
  const [products, setProducts] = useState<Product[]>([]);
  const [favoriteProducts, setFavoriteProducts] = useState<Set<string>>(
    new Set(),
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    originalPrice: "",
    description: "",
    category: "",
    images: [] as string[],
    tags: "",
    brand: "",
    size: "",
    color: "",
    material: "",
    condition: "new" as const,
    isNew: false,
    isBestseller: false,
  });

  const categories = [
    "Jewelry",
    "Home & Kitchen",
    "Clothing",
    "Shoes & Accessories",
    "Beauty",
    "Electronics",
    "Books",
    "Sports & Outdoors",
    "Collectibles",
    "Art & Crafts",
  ];

  // Enhanced auto-categorization with AI-like detection
  const autoDetectCategory = (
    name: string,
    description: string,
    tags: string,
  ) => {
    const text = (name + " " + description + " " + tags).toLowerCase();

    const categoryKeywords = {
      Jewelry: [
        "jewelry",
        "necklace",
        "bracelet",
        "ring",
        "earring",
        "pendant",
        "chain",
        "charm",
        "gold",
        "silver",
        "diamond",
        "gem",
      ],
      "Home & Kitchen": [
        "kitchen",
        "home",
        "storage",
        "decor",
        "furniture",
        "cookware",
        "utensil",
        "appliance",
        "bedding",
        "towel",
      ],
      Clothing: [
        "clothing",
        "shirt",
        "dress",
        "pants",
        "jeans",
        "sweater",
        "jacket",
        "coat",
        "lingerie",
        "underwear",
        "activewear",
        "swimwear",
      ],
      "Shoes & Accessories": [
        "shoes",
        "boots",
        "sneakers",
        "heels",
        "handbag",
        "purse",
        "wallet",
        "belt",
        "hat",
        "scarf",
        "gloves",
        "sunglasses",
      ],
      Beauty: [
        "beauty",
        "makeup",
        "skincare",
        "cosmetics",
        "fragrance",
        "perfume",
        "nail",
        "hair",
        "serum",
        "moisturizer",
        "foundation",
      ],
      Electronics: [
        "electronics",
        "phone",
        "computer",
        "laptop",
        "tablet",
        "camera",
        "headphones",
        "charger",
        "cable",
        "speaker",
      ],
      Books: [
        "book",
        "novel",
        "textbook",
        "magazine",
        "journal",
        "cookbook",
        "manual",
        "guide",
        "dictionary",
      ],
      "Sports & Outdoors": [
        "sports",
        "fitness",
        "outdoor",
        "camping",
        "hiking",
        "bicycle",
        "yoga",
        "workout",
        "athletic",
        "equipment",
      ],
      Collectibles: [
        "collectible",
        "vintage",
        "antique",
        "rare",
        "limited",
        "memorabilia",
        "figurine",
        "coin",
        "stamp",
      ],
      "Art & Crafts": [
        "art",
        "craft",
        "painting",
        "sculpture",
        "handmade",
        "pottery",
        "canvas",
        "supplies",
        "creative",
        "design",
      ],
    };

    for (const [category, keywords] of Object.entries(categoryKeywords)) {
      if (keywords.some((keyword) => text.includes(keyword))) {
        return category;
      }
    }
    return "";
  };

  // Auto-suggest price based on category and keywords
  const suggestPrice = (
    category: string,
    name: string,
    description: string,
  ) => {
    const text = (name + " " + description).toLowerCase();

    const priceRanges = {
      Jewelry:
        text.includes("gold") || text.includes("diamond")
          ? "150-500"
          : "25-150",
      "Home & Kitchen": text.includes("appliance") ? "50-300" : "15-75",
      Clothing:
        text.includes("designer") || text.includes("premium")
          ? "75-300"
          : "20-100",
      "Shoes & Accessories":
        text.includes("leather") || text.includes("designer")
          ? "100-400"
          : "30-150",
      Beauty:
        text.includes("luxury") || text.includes("premium")
          ? "40-200"
          : "10-60",
      Electronics: "50-800",
      Books: "5-30",
      "Sports & Outdoors": "25-200",
      Collectibles: "20-500",
      "Art & Crafts": "15-150",
    };

    return priceRanges[category as keyof typeof priceRanges] || "20-100";
  };

  // Auto-generate description enhancements
  const enhanceDescription = (
    name: string,
    category: string,
    brand?: string,
    material?: string,
    color?: string,
  ) => {
    let enhanced = "";
    if (brand) enhanced += `Premium ${brand} `;
    if (color) enhanced += `${color} `;
    if (material) enhanced += `${material} `;
    enhanced += `${name.toLowerCase()} from our ${category.toLowerCase()} collection. `;

    const categoryDescriptions = {
      Jewelry:
        "Elegant and timeless piece perfect for special occasions or everyday wear.",
      Clothing:
        "Stylish and comfortable piece that combines fashion with functionality.",
      Beauty: "High-quality product designed to enhance your natural beauty.",
      "Home & Kitchen": "Practical and beautiful addition to your home.",
      "Shoes & Accessories":
        "Perfect accessory to complete your outfit with style.",
    };

    enhanced +=
      categoryDescriptions[category as keyof typeof categoryDescriptions] ||
      "High-quality item with excellent craftsmanship.";
    return enhanced;
  };

  const handleInputChange = (
    field: string,
    value: string | boolean | string[],
  ) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };

      // Auto-detect category when name, description, or tags change
      if (field === "name" || field === "description" || field === "tags") {
        const detectedCategory = autoDetectCategory(
          field === "name" ? (value as string) : updated.name,
          field === "description" ? (value as string) : updated.description,
          field === "tags" ? (value as string) : updated.tags,
        );
        if (detectedCategory && !updated.category) {
          updated.category = detectedCategory;
        }
      }

      // Auto-enhance description
      if (
        field === "name" ||
        field === "category" ||
        field === "brand" ||
        field === "material" ||
        field === "color"
      ) {
        if (updated.name && updated.category && !updated.description) {
          updated.description = enhanceDescription(
            updated.name,
            updated.category,
            updated.brand,
            updated.material,
            updated.color,
          );
        }
      }

      return updated;
    });
  };

  // Handle file upload with drag and drop
  const handleFileUpload = useCallback((files: FileList | null) => {
    if (!files) return;

    Array.from(files).forEach((file) => {
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const imageUrl = e.target?.result as string;
          setFormData((prev) => ({
            ...prev,
            images: [...prev.images, imageUrl],
          }));
        };
        reader.readAsDataURL(file);
      }
    });
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      handleFileUpload(e.dataTransfer.files);
    },
    [handleFileUpload],
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  }, []);

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.price ||
      !formData.category ||
      formData.images.length === 0
    ) {
      alert("Please fill in all required fields and add at least one image.");
      return;
    }

    const newProduct: Product = {
      id: Date.now().toString(),
      name: formData.name,
      price: formData.price,
      originalPrice: formData.originalPrice,
      description: formData.description,
      category: formData.category,
      images: formData.images,
      tags: formData.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      rating: 5,
      isNew: formData.isNew,
      isBestseller: formData.isBestseller,
      isFavorite: false,
      condition: formData.condition,
      brand: formData.brand,
      size: formData.size,
      color: formData.color,
      material: formData.material,
      dateAdded: new Date().toISOString(),
    };

    setProducts((prev) => [newProduct, ...prev]);

    // Reset form
    setFormData({
      name: "",
      price: "",
      originalPrice: "",
      description: "",
      category: "",
      images: [],
      tags: "",
      brand: "",
      size: "",
      color: "",
      material: "",
      condition: "new",
      isNew: false,
      isBestseller: false,
    });
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
    setFavoriteProducts((prev) => {
      const newFavorites = new Set(prev);
      newFavorites.delete(id);
      return newFavorites;
    });
  };

  const toggleFavorite = (id: string) => {
    setFavoriteProducts((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
      } else {
        newFavorites.add(id);
      }
      return newFavorites;
    });

    setProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? { ...product, isFavorite: !product.isFavorite }
          : product,
      ),
    );
  };

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categorizedProducts = categories.reduce(
    (acc, category) => {
      acc[category] = filteredProducts.filter(
        (product) => product.category === category,
      );
      return acc;
    },
    {} as Record<string, Product[]>,
  );

  const suggestedPriceRange = formData.category
    ? suggestPrice(formData.category, formData.name, formData.description)
    : "";

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 relative overflow-hidden">
      {/* Falling Flowers Animation */}
      <div className="fixed inset-0 pointer-events-none z-10">
        <div className="lily-fall lily-1">🌹</div>
        <div className="lily-fall lily-2">🌺</div>
        <div className="lily-fall lily-3">🌻</div>
        <div className="lily-fall lily-4">🌷</div>
        <div className="lily-fall lily-5">🌹</div>
        <div className="lily-fall lily-6">🌸</div>
        <div className="lily-fall lily-7">🌺</div>
        <div className="lily-fall lily-8">���</div>
      </div>

      {/* Navigation */}
      <nav className="border-b border-border/20 bg-pink-50/40 backdrop-blur-md fixed top-0 left-0 right-0 z-50">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-12">
              <Link
                to="/"
                className="text-3xl font-bold tracking-tight bg-gradient-to-r from-purple-800 to-purple-900 bg-clip-text text-transparent"
              >
                LILLY'S
              </Link>
              <div className="hidden lg:flex items-center space-x-8 text-sm font-medium">
                <Link
                  to="/collections"
                  className="hover:text-primary transition-colors"
                >
                  COLLECTIONS
                </Link>
                <div className="relative group">
                  <span className="hover:text-primary transition-colors cursor-pointer">
                    SHOP
                  </span>
                  <div className="absolute top-full left-0 w-48 bg-white shadow-lg border border-gray-200 rounded-md py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    {categories.slice(0, 5).map((category) => (
                      <Link
                        key={category}
                        to={`/shop/${category.toLowerCase().replace(/\s+/g, "-").replace("&", "")}`}
                        className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                      >
                        {category}
                      </Link>
                    ))}
                  </div>
                </div>
                <span className="text-purple-600 font-semibold">
                  ADMIN - UPLOAD PRODUCTS
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Search className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <ShoppingBag className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="lg:hidden">
                <Menu className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <section className="py-24 mt-20">
        <div className="container mx-auto px-6">
          <div className="flex items-center mb-8">
            <Link to="/" className="mr-4">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to Home
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Upload Form */}
            <div className="xl:col-span-2">
              <Card className="shadow-xl bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-3xl text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center justify-center gap-2">
                    <Sparkles className="w-8 h-8 text-purple-600" />
                    Add New Product
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Image Upload Section */}
                    <div>
                      <Label className="text-lg font-semibold mb-3 block">
                        Product Images *
                      </Label>
                      <div
                        className={`border-2 border-dashed rounded-lg p-8 text-center transition-all ${
                          dragOver
                            ? "border-purple-500 bg-purple-50"
                            : "border-gray-300 hover:border-purple-400"
                        }`}
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                      >
                        <Camera className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                        <p className="text-lg font-medium mb-2">
                          Drag & drop images here
                        </p>
                        <p className="text-gray-500 mb-4">
                          or click to select files
                        </p>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <ImageIcon className="w-4 h-4 mr-2" />
                          Choose Images
                        </Button>
                        <input
                          ref={fileInputRef}
                          type="file"
                          multiple
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleFileUpload(e.target.files)}
                        />
                      </div>

                      {/* Image Preview */}
                      {formData.images.length > 0 && (
                        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                          {formData.images.map((image, index) => (
                            <div key={index} className="relative group">
                              <img
                                src={image}
                                alt={`Product ${index + 1}`}
                                className="w-full h-24 object-cover rounded-lg border"
                              />
                              <Button
                                type="button"
                                variant="destructive"
                                size="sm"
                                className="absolute top-1 right-1 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                                onClick={() => removeImage(index)}
                              >
                                <X className="w-3 h-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name" className="text-lg font-semibold">
                          Product Name *
                        </Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) =>
                            handleInputChange("name", e.target.value)
                          }
                          placeholder="Enter product name"
                          className="mt-2"
                          required
                        />
                      </div>

                      <div>
                        <Label
                          htmlFor="category"
                          className="text-lg font-semibold"
                        >
                          Category *
                          {formData.category && (
                            <Badge variant="outline" className="ml-2">
                              <Sparkles className="w-3 h-3 mr-1" />
                              Auto-detected
                            </Badge>
                          )}
                        </Label>
                        <Select
                          value={formData.category}
                          onValueChange={(value) =>
                            handleInputChange("category", value)
                          }
                        >
                          <SelectTrigger className="mt-2">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((category) => (
                              <SelectItem key={category} value={category}>
                                {category}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {suggestedPriceRange && (
                          <p className="text-sm text-gray-500 mt-1">
                            💡 Suggested price range: ${suggestedPriceRange}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label
                          htmlFor="price"
                          className="text-lg font-semibold"
                        >
                          Price *
                        </Label>
                        <div className="relative mt-2">
                          <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <Input
                            id="price"
                            value={formData.price}
                            onChange={(e) =>
                              handleInputChange("price", e.target.value)
                            }
                            placeholder="0.00"
                            className="pl-10"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <Label
                          htmlFor="originalPrice"
                          className="text-lg font-semibold"
                        >
                          Original Price (Optional)
                        </Label>
                        <div className="relative mt-2">
                          <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <Input
                            id="originalPrice"
                            value={formData.originalPrice}
                            onChange={(e) =>
                              handleInputChange("originalPrice", e.target.value)
                            }
                            placeholder="0.00"
                            className="pl-10"
                          />
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          For sale/discount pricing
                        </p>
                      </div>
                    </div>

                    <div>
                      <Label
                        htmlFor="description"
                        className="text-lg font-semibold"
                      >
                        Description *
                      </Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) =>
                          handleInputChange("description", e.target.value)
                        }
                        placeholder="Enter detailed product description"
                        rows={4}
                        className="mt-2"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label
                          htmlFor="brand"
                          className="text-lg font-semibold"
                        >
                          Brand
                        </Label>
                        <Input
                          id="brand"
                          value={formData.brand}
                          onChange={(e) =>
                            handleInputChange("brand", e.target.value)
                          }
                          placeholder="Brand name"
                          className="mt-2"
                        />
                      </div>

                      <div>
                        <Label
                          htmlFor="condition"
                          className="text-lg font-semibold"
                        >
                          Condition
                        </Label>
                        <Select
                          value={formData.condition}
                          onValueChange={(value) =>
                            handleInputChange("condition", value as any)
                          }
                        >
                          <SelectTrigger className="mt-2">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="new">New</SelectItem>
                            <SelectItem value="like-new">Like New</SelectItem>
                            <SelectItem value="used">Used</SelectItem>
                            <SelectItem value="refurbished">
                              Refurbished
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <Label htmlFor="size" className="text-lg font-semibold">
                          Size
                        </Label>
                        <Input
                          id="size"
                          value={formData.size}
                          onChange={(e) =>
                            handleInputChange("size", e.target.value)
                          }
                          placeholder="Size/Dimensions"
                          className="mt-2"
                        />
                      </div>

                      <div>
                        <Label
                          htmlFor="color"
                          className="text-lg font-semibold"
                        >
                          Color
                        </Label>
                        <Input
                          id="color"
                          value={formData.color}
                          onChange={(e) =>
                            handleInputChange("color", e.target.value)
                          }
                          placeholder="Primary color"
                          className="mt-2"
                        />
                      </div>

                      <div>
                        <Label
                          htmlFor="material"
                          className="text-lg font-semibold"
                        >
                          Material
                        </Label>
                        <Input
                          id="material"
                          value={formData.material}
                          onChange={(e) =>
                            handleInputChange("material", e.target.value)
                          }
                          placeholder="Material/Fabric"
                          className="mt-2"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="tags" className="text-lg font-semibold">
                        Tags
                      </Label>
                      <div className="relative mt-2">
                        <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                          id="tags"
                          value={formData.tags}
                          onChange={(e) =>
                            handleInputChange("tags", e.target.value)
                          }
                          placeholder="luxury, handmade, premium, vintage (comma separated)"
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4">
                      <label className="flex items-center space-x-2 bg-green-50 p-3 rounded-lg">
                        <input
                          type="checkbox"
                          checked={formData.isNew}
                          onChange={(e) =>
                            handleInputChange("isNew", e.target.checked)
                          }
                          className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                        />
                        <Sparkles className="w-4 h-4 text-green-600" />
                        <span className="font-medium">Mark as New Arrival</span>
                      </label>

                      <label className="flex items-center space-x-2 bg-purple-50 p-3 rounded-lg">
                        <input
                          type="checkbox"
                          checked={formData.isBestseller}
                          onChange={(e) =>
                            handleInputChange("isBestseller", e.target.checked)
                          }
                          className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                        />
                        <Crown className="w-4 h-4 text-purple-600" />
                        <span className="font-medium">Mark as Bestseller</span>
                      </label>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-lg py-6"
                    >
                      <Plus className="mr-2 w-5 h-5" />
                      Add Product to Store
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Preview */}
            <div>
              <Card className="shadow-xl bg-white/80 backdrop-blur-sm sticky top-24">
                <CardHeader>
                  <CardTitle className="text-2xl text-center">
                    Live Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {formData.name ? (
                    <div className="space-y-4">
                      {formData.images.length > 0 && (
                        <div className="relative">
                          <img
                            src={formData.images[0]}
                            alt={formData.name}
                            className="w-full h-48 object-cover rounded-lg"
                          />
                          {formData.images.length > 1 && (
                            <Badge className="absolute bottom-2 right-2 bg-black/70 text-white">
                              +{formData.images.length - 1} more
                            </Badge>
                          )}
                        </div>
                      )}
                      <div>
                        <h3 className="text-xl font-semibold">
                          {formData.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-2xl font-bold text-purple-600">
                            ${formData.price}
                          </span>
                          {formData.originalPrice && (
                            <span className="text-lg text-gray-500 line-through">
                              ${formData.originalPrice}
                            </span>
                          )}
                        </div>
                      </div>
                      {formData.description && (
                        <p className="text-gray-600 text-sm">
                          {formData.description}
                        </p>
                      )}
                      <div className="flex flex-wrap gap-2">
                        {formData.category && (
                          <Badge>{formData.category}</Badge>
                        )}
                        {formData.condition !== "new" && (
                          <Badge variant="outline">{formData.condition}</Badge>
                        )}
                        {formData.isNew && (
                          <Badge className="bg-green-500">✨ New</Badge>
                        )}
                        {formData.isBestseller && (
                          <Badge className="bg-purple-500">👑 Bestseller</Badge>
                        )}
                      </div>
                      <div className="flex justify-between pt-4">
                        <Button className="flex-1 mr-2">Add to Cart</Button>
                        <Button variant="outline" size="sm">
                          <Heart className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-gray-500 py-12">
                      <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p className="text-lg">
                        Fill out the form to see preview
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Products Management */}
          <div className="mt-16">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Your Products ({filteredProducts.length})
              </h2>

              <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 w-full sm:w-64"
                  />
                </div>
                <Select
                  value={selectedCategory}
                  onValueChange={setSelectedCategory}
                >
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Filter by category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {selectedCategory === "all" ? (
              // Show all categories
              Object.entries(categorizedProducts).map(
                ([category, categoryProducts]) =>
                  categoryProducts.length > 0 && (
                    <div key={category} className="mb-12">
                      <h3 className="text-2xl font-semibold mb-6 flex items-center">
                        {category}{" "}
                        <Badge variant="outline" className="ml-2">
                          {categoryProducts.length} item
                          {categoryProducts.length !== 1 ? "s" : ""}
                        </Badge>
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {categoryProducts.map((product) => (
                          <Card
                            key={product.id}
                            className="shadow-lg hover:shadow-xl transition-all duration-300 group"
                          >
                            <div className="relative overflow-hidden rounded-t-lg">
                              <img
                                src={product.images[0]}
                                alt={product.name}
                                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              <div className="absolute top-2 right-2 flex space-x-2">
                                <Button
                                  size="sm"
                                  variant="secondary"
                                  className="h-8 w-8 p-0 bg-white/80 backdrop-blur-sm"
                                  onClick={() => toggleFavorite(product.id)}
                                >
                                  <Heart
                                    className={`w-4 h-4 ${favoriteProducts.has(product.id) ? "fill-red-500 text-red-500" : ""}`}
                                  />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="secondary"
                                  className="h-8 w-8 p-0 bg-white/80 backdrop-blur-sm"
                                >
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  className="h-8 w-8 p-0"
                                  onClick={() => deleteProduct(product.id)}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                              {product.images.length > 1 && (
                                <Badge className="absolute bottom-2 left-2 bg-black/70 text-white text-xs">
                                  +{product.images.length - 1} photos
                                </Badge>
                              )}
                            </div>
                            <CardContent className="p-4">
                              <div className="flex justify-between items-start mb-2">
                                <h4 className="font-semibold text-lg">
                                  {product.name}
                                </h4>
                                <div className="text-right">
                                  <span className="font-bold text-purple-600 text-lg">
                                    ${product.price}
                                  </span>
                                  {product.originalPrice && (
                                    <div className="text-sm text-gray-500 line-through">
                                      ${product.originalPrice}
                                    </div>
                                  )}
                                </div>
                              </div>
                              <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                                {product.description}
                              </p>
                              <div className="flex flex-wrap gap-1 mb-2">
                                {product.condition !== "new" && (
                                  <Badge variant="outline" className="text-xs">
                                    {product.condition}
                                  </Badge>
                                )}
                                {product.isNew && (
                                  <Badge className="bg-green-500 text-xs">
                                    New
                                  </Badge>
                                )}
                                {product.isBestseller && (
                                  <Badge className="bg-purple-500 text-xs">
                                    Bestseller
                                  </Badge>
                                )}
                                {product.tags.slice(0, 2).map((tag) => (
                                  <Badge
                                    key={tag}
                                    variant="outline"
                                    className="text-xs"
                                  >
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                              <div className="flex items-center justify-between text-xs text-gray-500">
                                <span>
                                  Added{" "}
                                  {new Date(
                                    product.dateAdded,
                                  ).toLocaleDateString()}
                                </span>
                                <div className="flex items-center">
                                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                  <span className="ml-1">{product.rating}</span>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  ),
              )
            ) : (
              // Show specific category
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <Card
                    key={product.id}
                    className="shadow-lg hover:shadow-xl transition-all duration-300 group"
                  >
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2 right-2 flex space-x-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          className="h-8 w-8 p-0 bg-white/80 backdrop-blur-sm"
                          onClick={() => toggleFavorite(product.id)}
                        >
                          <Heart
                            className={`w-4 h-4 ${favoriteProducts.has(product.id) ? "fill-red-500 text-red-500" : ""}`}
                          />
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          className="h-8 w-8 p-0 bg-white/80 backdrop-blur-sm"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          className="h-8 w-8 p-0"
                          onClick={() => deleteProduct(product.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      {product.images.length > 1 && (
                        <Badge className="absolute bottom-2 left-2 bg-black/70 text-white text-xs">
                          +{product.images.length - 1} photos
                        </Badge>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-lg">
                          {product.name}
                        </h4>
                        <div className="text-right">
                          <span className="font-bold text-purple-600 text-lg">
                            ${product.price}
                          </span>
                          {product.originalPrice && (
                            <div className="text-sm text-gray-500 line-through">
                              ${product.originalPrice}
                            </div>
                          )}
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {product.description}
                      </p>
                      <div className="flex flex-wrap gap-1 mb-2">
                        {product.condition !== "new" && (
                          <Badge variant="outline" className="text-xs">
                            {product.condition}
                          </Badge>
                        )}
                        {product.isNew && (
                          <Badge className="bg-green-500 text-xs">New</Badge>
                        )}
                        {product.isBestseller && (
                          <Badge className="bg-purple-500 text-xs">
                            Bestseller
                          </Badge>
                        )}
                        {product.tags.slice(0, 2).map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="text-xs"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>
                          Added{" "}
                          {new Date(product.dateAdded).toLocaleDateString()}
                        </span>
                        <div className="flex items-center">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span className="ml-1">{product.rating}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {filteredProducts.length === 0 && (
              <div className="text-center text-gray-500 py-12">
                <Upload className="w-16 h-16 mx-auto mb-4 opacity-50" />
                {products.length === 0 ? (
                  <>
                    <p className="text-lg">No products added yet</p>
                    <p>Start by adding your first product above</p>
                  </>
                ) : (
                  <>
                    <p className="text-lg">No products found</p>
                    <p>Try adjusting your search or filter criteria</p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

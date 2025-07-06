import { useState, useRef, useCallback, useEffect } from "react";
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
  Camera,
  X,
  Plus,
  DollarSign,
  Tag,
  Sparkles,
  Package,
  Eye,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Users,
  Star,
  Heart,
  Menu,
  ChevronDown,
  Store,
  Zap,
  Shield,
} from "lucide-react";
import { Link } from "react-router-dom";
import ShoppingCart from "@/components/ShoppingCart";
import { useShoppingCart } from "@/hooks/useShoppingCart";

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
  condition: "new" | "like-new" | "used" | "refurbished";
  brand?: string;
  size?: string;
  color?: string;
  dateAdded: string;
}

export default function ProductUpload() {
  const [products, setProducts] = useState<Product[]>([]);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [dragOver, setDragOver] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { cartItems, updateQuantity, removeItem, handleCheckout } =
    useShoppingCart();

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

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
    condition: "new" as const,
  });

  const categories = [
    { name: "Jewelry", icon: "💍", suggested: "$25-500" },
    { name: "Clothing", icon: "👗", suggested: "$20-300" },
    { name: "Beauty", icon: "💄", suggested: "$10-150" },
    { name: "Shoes & Accessories", icon: "👜", suggested: "$30-400" },
    { name: "Home & Kitchen", icon: "🏠", suggested: "$15-200" },
    { name: "Electronics", icon: "📱", suggested: "$50-800" },
  ];

  const steps = [
    { number: 1, title: "Product Details", icon: Package },
    { number: 2, title: "Images & Pricing", icon: Camera },
    { number: 3, title: "Review & Publish", icon: CheckCircle },
  ];

  // Auto-suggestions
  const getSmartSuggestions = (name: string, category: string) => {
    const suggestions = [];
    if (name.toLowerCase().includes("vintage")) suggestions.push("vintage");
    if (name.toLowerCase().includes("new")) suggestions.push("new");
    if (name.toLowerCase().includes("designer")) suggestions.push("designer");
    if (name.toLowerCase().includes("luxury")) suggestions.push("luxury");
    if (category === "Jewelry") suggestions.push("handmade", "elegant", "gift");
    if (category === "Clothing")
      suggestions.push("comfortable", "stylish", "trendy");
    if (category === "Beauty")
      suggestions.push("organic", "premium", "skincare");
    return suggestions.slice(0, 5);
  };

  const handleInputChange = (
    field: string,
    value: string | boolean | string[],
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Enhanced file upload with validation
  const handleFileUpload = useCallback((files: FileList | null) => {
    if (!files) return;

    Array.from(files).forEach((file) => {
      if (file.type.startsWith("image/")) {
        if (file.size > 5 * 1024 * 1024) {
          // 5MB limit
          alert("File size should be less than 5MB");
          return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
          const imageUrl = e.target?.result as string;
          setFormData((prev) => ({
            ...prev,
            images: [...prev.images.slice(0, 4), imageUrl], // Max 5 images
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

  const validateStep = (step: number) => {
    switch (step) {
      case 1:
        return formData.name && formData.category && formData.description;
      case 2:
        return formData.images.length > 0 && formData.price;
      case 3:
        return true;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 3));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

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
      condition: formData.condition,
      brand: formData.brand,
      size: formData.size,
      color: formData.color,
      dateAdded: new Date().toISOString(),
    };

    setProducts((prev) => [newProduct, ...prev]);
    setSubmitSuccess(true);
    setIsSubmitting(false);

    // Reset form after success
    setTimeout(() => {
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
        condition: "new",
      });
      setCurrentStep(1);
      setSubmitSuccess(false);
    }, 3000);
  };

  const suggestedTags = getSmartSuggestions(formData.name, formData.category);
  const selectedCategory = categories.find(
    (cat) => cat.name === formData.category,
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-pink-50 to-purple-100 relative overflow-hidden">
      {/* Background Image Overlay */}
      <div
        className="fixed inset-0 opacity-3 z-0"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Navigation */}
      <nav className="border-b border-white/20 bg-white/80 backdrop-blur-xl fixed top-0 left-0 right-0 z-50 shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-12">
              <Link to="/" className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">L</span>
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-800 to-pink-800 bg-clip-text text-transparent">
                  LILLY'S
                </h1>
              </Link>

              <div className="hidden lg:flex items-center space-x-8">
                <Link
                  to="/collections"
                  className="text-purple-600 hover:text-purple-700 font-medium transition-colors"
                >
                  Collections
                </Link>
                <Link
                  to="/sell-products"
                  className="text-purple-600 hover:text-purple-700 font-medium transition-colors"
                >
                  Sell Products
                </Link>
                <span className="text-purple-600 font-semibold border-b-2 border-purple-600 pb-1">
                  📦 Product Upload
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button
                onClick={() =>
                  window.open(
                    "https://lillys-fashion-couture.myshopify.com",
                    "_blank",
                  )
                }
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-4 py-2 rounded-lg font-semibold shadow-lg"
              >
                🛒 Shopify
              </Button>

              <ShoppingCart
                cartItems={cartItems}
                onUpdateQuantity={updateQuantity}
                onRemoveItem={removeItem}
                onCheckout={handleCheckout}
              />

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowMobileMenu(true)}
                className="lg:hidden"
              >
                <Menu className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-6">
          <div className="flex items-center mb-8">
            <Link to="/sell-products">
              <Button variant="ghost" className="mr-4">
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to Seller Hub
              </Button>
            </Link>
          </div>

          {/* Success Message */}
          {submitSuccess && (
            <div className="mb-8 p-6 bg-green-50 border border-green-200 rounded-xl text-center">
              <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-green-700 mb-2">
                Product Listed Successfully!
              </h3>
              <p className="text-green-600">
                Your product is now live and ready for customers to discover.
              </p>
            </div>
          )}

          {/* Progress Steps */}
          <div className="mb-12">
            <div className="flex justify-center items-center space-x-8">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className={`flex items-center space-x-3 ${
                    currentStep >= step.number
                      ? "text-purple-600"
                      : "text-gray-400"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      currentStep >= step.number
                        ? "bg-gradient-to-br from-purple-600 to-pink-600 text-white"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {currentStep > step.number ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <step.icon className="w-6 h-6" />
                    )}
                  </div>
                  <div className="hidden sm:block">
                    <div className="text-sm font-medium">
                      Step {step.number}
                    </div>
                    <div className="text-lg font-bold">{step.title}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="xl:col-span-2">
              <Card className="shadow-xl bg-white/90 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="text-3xl text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center justify-center gap-3">
                    <Sparkles className="w-8 h-8 text-purple-600" />
                    {currentStep === 1 && "Product Details"}
                    {currentStep === 2 && "Images & Pricing"}
                    {currentStep === 3 && "Review & Publish"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Step 1: Product Details */}
                    {currentStep === 1 && (
                      <div className="space-y-6">
                        <div>
                          <Label
                            htmlFor="name"
                            className="text-lg font-semibold"
                          >
                            Product Name *
                          </Label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) =>
                              handleInputChange("name", e.target.value)
                            }
                            placeholder="e.g., Vintage Diamond Ring"
                            className="mt-2 text-lg p-4"
                            required
                          />
                        </div>

                        <div>
                          <Label
                            htmlFor="category"
                            className="text-lg font-semibold"
                          >
                            Category *
                          </Label>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-2">
                            {categories.map((category) => (
                              <div
                                key={category.name}
                                className={`p-4 border-2 rounded-lg cursor-pointer transition-all text-center ${
                                  formData.category === category.name
                                    ? "border-purple-500 bg-purple-50"
                                    : "border-gray-200 hover:border-purple-300"
                                }`}
                                onClick={() =>
                                  handleInputChange("category", category.name)
                                }
                              >
                                <div className="text-3xl mb-2">
                                  {category.icon}
                                </div>
                                <div className="font-medium">
                                  {category.name}
                                </div>
                                <div className="text-sm text-gray-500">
                                  {category.suggested}
                                </div>
                              </div>
                            ))}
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
                            placeholder="Describe your product in detail..."
                            rows={5}
                            className="mt-2 text-lg"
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
                                <SelectItem value="new">Brand New</SelectItem>
                                <SelectItem value="like-new">
                                  Like New
                                </SelectItem>
                                <SelectItem value="used">
                                  Gently Used
                                </SelectItem>
                                <SelectItem value="refurbished">
                                  Refurbished
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 2: Images & Pricing */}
                    {currentStep === 2 && (
                      <div className="space-y-6">
                        <div>
                          <Label className="text-lg font-semibold mb-3 block">
                            Product Images * (Max 5)
                          </Label>
                          <div
                            className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                              dragOver
                                ? "border-purple-500 bg-purple-50"
                                : "border-gray-300 hover:border-purple-400"
                            }`}
                            onDrop={handleDrop}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                          >
                            <Camera className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                            <p className="text-xl font-medium mb-2">
                              Drop your images here
                            </p>
                            <p className="text-gray-500 mb-4">
                              or click to browse
                            </p>
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => fileInputRef.current?.click()}
                              className="px-8 py-3"
                            >
                              <Upload className="w-5 h-5 mr-2" />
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
                            <p className="text-sm text-gray-400 mt-2">
                              Supports: JPG, PNG, WebP (Max 5MB each)
                            </p>
                          </div>

                          {formData.images.length > 0 && (
                            <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-4">
                              {formData.images.map((image, index) => (
                                <div key={index} className="relative group">
                                  <img
                                    src={image}
                                    alt={`Product ${index + 1}`}
                                    className="w-full h-32 object-cover rounded-lg border-2 border-gray-200"
                                  />
                                  <Button
                                    type="button"
                                    variant="destructive"
                                    size="sm"
                                    className="absolute top-2 right-2 h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                                    onClick={() => removeImage(index)}
                                  >
                                    <X className="w-4 h-4" />
                                  </Button>
                                  {index === 0 && (
                                    <Badge className="absolute bottom-2 left-2 bg-purple-600 text-white">
                                      Main
                                    </Badge>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <Label
                              htmlFor="price"
                              className="text-lg font-semibold"
                            >
                              Price *{" "}
                              {selectedCategory && (
                                <span className="text-sm text-gray-500 font-normal">
                                  (Suggested: {selectedCategory.suggested})
                                </span>
                              )}
                            </Label>
                            <div className="relative mt-2">
                              <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                              <Input
                                id="price"
                                value={formData.price}
                                onChange={(e) =>
                                  handleInputChange("price", e.target.value)
                                }
                                placeholder="0.00"
                                className="pl-12 text-lg p-4"
                                required
                              />
                            </div>
                          </div>
                          <div>
                            <Label
                              htmlFor="originalPrice"
                              className="text-lg font-semibold"
                            >
                              Original Price (if on sale)
                            </Label>
                            <div className="relative mt-2">
                              <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                              <Input
                                id="originalPrice"
                                value={formData.originalPrice}
                                onChange={(e) =>
                                  handleInputChange(
                                    "originalPrice",
                                    e.target.value,
                                  )
                                }
                                placeholder="0.00"
                                className="pl-12 text-lg p-4"
                              />
                            </div>
                          </div>
                        </div>

                        <div>
                          <Label
                            htmlFor="tags"
                            className="text-lg font-semibold"
                          >
                            Tags (comma separated)
                          </Label>
                          <div className="relative mt-2">
                            <Tag className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                            <Textarea
                              id="tags"
                              value={formData.tags}
                              onChange={(e) =>
                                handleInputChange("tags", e.target.value)
                              }
                              placeholder="luxury, handmade, vintage, gift..."
                              className="pl-12 text-lg"
                              rows={3}
                            />
                          </div>
                          {suggestedTags.length > 0 && (
                            <div className="mt-2">
                              <p className="text-sm text-gray-600 mb-2">
                                Suggested tags:
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {suggestedTags.map((tag) => (
                                  <Badge
                                    key={tag}
                                    variant="outline"
                                    className="cursor-pointer hover:bg-purple-50"
                                    onClick={() =>
                                      handleInputChange(
                                        "tags",
                                        formData.tags
                                          ? `${formData.tags}, ${tag}`
                                          : tag,
                                      )
                                    }
                                  >
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Step 3: Review */}
                    {currentStep === 3 && (
                      <div className="space-y-6">
                        <div className="text-center mb-8">
                          <h3 className="text-2xl font-bold text-purple-600 mb-4">
                            Ready to Go Live!
                          </h3>
                          <p className="text-gray-600">
                            Review your product details before publishing
                          </p>
                        </div>

                        <Card className="border-2 border-purple-200 bg-purple-50/50">
                          <CardContent className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                <h4 className="font-semibold text-purple-800 mb-2">
                                  Product Name
                                </h4>
                                <p className="text-purple-600">
                                  {formData.name}
                                </p>
                              </div>
                              <div>
                                <h4 className="font-semibold text-purple-800 mb-2">
                                  Category
                                </h4>
                                <p className="text-purple-600">
                                  {formData.category}
                                </p>
                              </div>
                              <div>
                                <h4 className="font-semibold text-purple-800 mb-2">
                                  Price
                                </h4>
                                <p className="text-purple-600">
                                  ${formData.price}
                                  {formData.originalPrice && (
                                    <span className="text-gray-500 line-through ml-2">
                                      ${formData.originalPrice}
                                    </span>
                                  )}
                                </p>
                              </div>
                              <div>
                                <h4 className="font-semibold text-purple-800 mb-2">
                                  Images
                                </h4>
                                <p className="text-purple-600">
                                  {formData.images.length} uploaded
                                </p>
                              </div>
                            </div>
                            <div className="mt-4">
                              <h4 className="font-semibold text-purple-800 mb-2">
                                Description
                              </h4>
                              <p className="text-purple-600">
                                {formData.description}
                              </p>
                            </div>
                          </CardContent>
                        </Card>

                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                          <div className="flex items-center space-x-3">
                            <Shield className="w-6 h-6 text-green-600" />
                            <div>
                              <h4 className="font-semibold text-green-800">
                                Protected Sale
                              </h4>
                              <p className="text-green-600 text-sm">
                                Your payment is protected by our seller
                                guarantee
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex justify-between pt-8 border-t">
                      {currentStep > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setCurrentStep((prev) => prev - 1)}
                          className="px-8 py-3"
                        >
                          Previous
                        </Button>
                      )}

                      {currentStep < 3 ? (
                        <Button
                          type="button"
                          onClick={handleNext}
                          disabled={!validateStep(currentStep)}
                          className="ml-auto bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3"
                        >
                          Next Step
                        </Button>
                      ) : (
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="ml-auto bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-3"
                        >
                          {isSubmitting ? (
                            <>
                              <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2" />
                              Publishing...
                            </>
                          ) : (
                            <>
                              <Zap className="mr-2 w-5 h-5" />
                              Publish Product
                            </>
                          )}
                        </Button>
                      )}
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Live Preview */}
            <div>
              <Card className="shadow-xl bg-white/90 backdrop-blur-sm sticky top-32 border-0">
                <CardHeader>
                  <CardTitle className="text-2xl text-center text-purple-600 flex items-center justify-center gap-2">
                    <Eye className="w-6 h-6" />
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
                          <Button
                            variant="ghost"
                            size="sm"
                            className="absolute top-2 right-2 bg-white/80"
                          >
                            <Heart className="w-4 h-4" />
                          </Button>
                        </div>
                      )}

                      <div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                          {formData.name}
                        </h3>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl font-bold text-purple-600">
                            ${formData.price}
                          </span>
                          {formData.originalPrice && (
                            <span className="text-lg text-gray-500 line-through">
                              ${formData.originalPrice}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-1 mb-3">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 text-yellow-400 fill-current"
                            />
                          ))}
                          <span className="text-sm text-gray-500 ml-2">
                            (New)
                          </span>
                        </div>
                      </div>

                      {formData.description && (
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {formData.description.length > 100
                            ? `${formData.description.substring(0, 100)}...`
                            : formData.description}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-2">
                        {formData.category && (
                          <Badge className="bg-purple-100 text-purple-600">
                            {formData.category}
                          </Badge>
                        )}
                        {formData.condition !== "new" && (
                          <Badge variant="outline">{formData.condition}</Badge>
                        )}
                        {formData.tags
                          .split(",")
                          .slice(0, 2)
                          .map((tag) => (
                            <Badge
                              key={tag.trim()}
                              variant="outline"
                              className="text-xs"
                            >
                              {tag.trim()}
                            </Badge>
                          ))}
                      </div>

                      <div className="space-y-2 pt-4 border-t">
                        <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                          Add to Cart
                        </Button>
                        <Button variant="outline" className="w-full">
                          <Heart className="w-4 h-4 mr-2" />
                          Add to Wishlist
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-gray-500 py-12">
                      <Package className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <p className="text-lg font-medium">Live Preview</p>
                      <p className="text-sm">
                        Fill out the form to see your product
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Recent Products */}
          {products.length > 0 && (
            <div className="mt-16">
              <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Your Recent Products
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.slice(0, 8).map((product) => (
                  <Card
                    key={product.id}
                    className="shadow-lg hover:shadow-xl transition-shadow border-0 bg-white/80"
                  >
                    <div className="relative">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <Badge className="absolute top-2 left-2 bg-green-500 text-white">
                        Live
                      </Badge>
                    </div>
                    <CardContent className="p-4">
                      <h4 className="font-semibold text-lg mb-2">
                        {product.name}
                      </h4>
                      <div className="flex justify-between items-center">
                        <span className="text-xl font-bold text-purple-600">
                          ${product.price}
                        </span>
                        <Badge variant="outline">{product.category}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowMobileMenu(false)}
          />
          <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-2xl">
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Menu
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowMobileMenu(false)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
              <div className="space-y-6">
                <Link
                  to="/"
                  className="block text-lg font-medium text-purple-600 hover:text-purple-700 transition-colors"
                  onClick={() => setShowMobileMenu(false)}
                >
                  Home
                </Link>
                <Link
                  to="/collections"
                  className="block text-lg font-medium text-purple-600 hover:text-purple-700 transition-colors"
                  onClick={() => setShowMobileMenu(false)}
                >
                  Collections
                </Link>
                <Link
                  to="/sell-products"
                  className="block text-lg font-medium text-purple-600 hover:text-purple-700 transition-colors"
                  onClick={() => setShowMobileMenu(false)}
                >
                  Sell Products
                </Link>
                <span className="block text-lg font-medium text-purple-600 font-semibold border-b-2 border-purple-600 pb-1">
                  📦 Product Upload
                </span>
                <Button
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white mt-6"
                  onClick={() => {
                    setShowMobileMenu(false);
                    window.open(
                      "https://lillys-fashion-couture.myshopify.com",
                      "_blank",
                    );
                  }}
                >
                  🛒 Shopify Store
                </Button>
                <div className="flex items-center justify-center pt-4">
                  <span className="text-purple-600">
                    Cart (
                    {cartItems.reduce((sum, item) => sum + item.quantity, 0)})
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

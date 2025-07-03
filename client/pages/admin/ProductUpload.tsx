import { useState } from "react";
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
} from "lucide-react";
import { Link } from "react-router-dom";

interface Product {
  id: string;
  name: string;
  price: string;
  description: string;
  category: string;
  imageUrl: string;
  tags: string[];
  rating: number;
  isNew: boolean;
  isBestseller: boolean;
}

export default function ProductUpload() {
  const [products, setProducts] = useState<Product[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    imageUrl: "",
    tags: "",
    isNew: false,
    isBestseller: false,
  });

  const categories = [
    "Jewelry",
    "Home & Kitchen",
    "Clothing",
    "Shoes & Accessories",
    "Beauty",
  ];

  // Auto-categorize based on product name/description
  const autoDetectCategory = (name: string, description: string) => {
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

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };

      // Auto-detect category when name or description changes
      if (field === "name" || field === "description") {
        const detectedCategory = autoDetectCategory(
          field === "name" ? (value as string) : updated.name,
          field === "description" ? (value as string) : updated.description,
        );
        if (detectedCategory && !updated.category) {
          updated.category = detectedCategory;
        }
      }

      return updated;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newProduct: Product = {
      id: Date.now().toString(),
      name: formData.name,
      price: formData.price,
      description: formData.description,
      category: formData.category,
      imageUrl: formData.imageUrl,
      tags: formData.tags.split(",").map((tag) => tag.trim()),
      rating: 5,
      isNew: formData.isNew,
      isBestseller: formData.isBestseller,
    };

    setProducts((prev) => [...prev, newProduct]);

    // Reset form
    setFormData({
      name: "",
      price: "",
      description: "",
      category: "",
      imageUrl: "",
      tags: "",
      isNew: false,
      isBestseller: false,
    });
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  const categorizedProducts = categories.reduce(
    (acc, category) => {
      acc[category] = products.filter(
        (product) => product.category === category,
      );
      return acc;
    },
    {} as Record<string, Product[]>,
  );

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Falling Flowers Animation */}
      <div className="fixed inset-0 pointer-events-none z-10">
        <div className="lily-fall lily-1">🌹</div>
        <div className="lily-fall lily-2">🌺</div>
        <div className="lily-fall lily-3">🌻</div>
        <div className="lily-fall lily-4">🌷</div>
        <div className="lily-fall lily-5">🌹</div>
        <div className="lily-fall lily-6">🌸</div>
        <div className="lily-fall lily-7">🌺</div>
        <div className="lily-fall lily-8">🌻</div>
      </div>

      {/* Navigation */}
      <nav className="border-b border-border/20 bg-background/60 backdrop-blur supports-[backdrop-filter]:bg-background/30 fixed top-0 left-0 right-0 z-50">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-12">
              <Link
                to="/"
                className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"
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
                    <Link
                      to="/shop/jewelry"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Jewelry
                    </Link>
                    <Link
                      to="/shop/home-kitchen"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Home & Kitchen
                    </Link>
                    <Link
                      to="/shop/clothing"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Clothing
                    </Link>
                    <Link
                      to="/shop/shoes-accessories"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Shoes & Accessories
                    </Link>
                    <Link
                      to="/shop/beauty"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Beauty
                    </Link>
                  </div>
                </div>
                <span className="text-primary font-semibold">ADMIN</span>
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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Upload Form */}
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl text-center bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                  Add New Product
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name">Product Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      placeholder="Enter product name"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="price">Price</Label>
                    <Input
                      id="price"
                      value={formData.price}
                      onChange={(e) =>
                        handleInputChange("price", e.target.value)
                      }
                      placeholder="$0.00"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) =>
                        handleInputChange("description", e.target.value)
                      }
                      placeholder="Enter product description"
                      rows={3}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="category">
                      Category{" "}
                      {formData.category && (
                        <Badge variant="outline" className="ml-2">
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
                      <SelectTrigger>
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
                  </div>

                  <div>
                    <Label htmlFor="imageUrl">Image URL</Label>
                    <Input
                      id="imageUrl"
                      value={formData.imageUrl}
                      onChange={(e) =>
                        handleInputChange("imageUrl", e.target.value)
                      }
                      placeholder="https://example.com/image.jpg"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="tags">Tags (comma separated)</Label>
                    <Input
                      id="tags"
                      value={formData.tags}
                      onChange={(e) =>
                        handleInputChange("tags", e.target.value)
                      }
                      placeholder="luxury, handmade, premium"
                    />
                  </div>

                  <div className="flex space-x-4">
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={formData.isNew}
                        onChange={(e) =>
                          handleInputChange("isNew", e.target.checked)
                        }
                        className="rounded border-gray-300 text-primary focus:ring-primary"
                      />
                      <span>Mark as New</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={formData.isBestseller}
                        onChange={(e) =>
                          handleInputChange("isBestseller", e.target.checked)
                        }
                        className="rounded border-gray-300 text-primary focus:ring-primary"
                      />
                      <span>Mark as Bestseller</span>
                    </label>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-700"
                  >
                    <Plus className="mr-2 w-4 h-4" />
                    Add Product
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Preview */}
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl text-center">
                  Product Preview
                </CardTitle>
              </CardHeader>
              <CardContent>
                {formData.name ? (
                  <div className="space-y-4">
                    {formData.imageUrl && (
                      <img
                        src={formData.imageUrl}
                        alt={formData.name}
                        className="w-full h-48 object-contain bg-gray-50 rounded-lg"
                      />
                    )}
                    <div>
                      <h3 className="text-xl font-semibold">{formData.name}</h3>
                      <p className="text-lg font-bold text-primary">
                        {formData.price}
                      </p>
                    </div>
                    {formData.description && (
                      <p className="text-gray-600">{formData.description}</p>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {formData.category && <Badge>{formData.category}</Badge>}
                      {formData.isNew && (
                        <Badge className="bg-green-500">✨ New</Badge>
                      )}
                      {formData.isBestseller && (
                        <Badge className="bg-purple-500">🏆 Bestseller</Badge>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-gray-500 py-12">
                    Fill out the form to see preview
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Products by Category */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Added Products ({products.length})
            </h2>

            {Object.entries(categorizedProducts).map(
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
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {categoryProducts.map((product) => (
                        <Card
                          key={product.id}
                          className="shadow-lg hover:shadow-xl transition-shadow"
                        >
                          <div className="relative">
                            <img
                              src={product.imageUrl}
                              alt={product.name}
                              className="w-full h-48 object-contain bg-gray-50"
                            />
                            <div className="absolute top-2 right-2 flex space-x-2">
                              <Button
                                size="sm"
                                variant="secondary"
                                className="h-8 w-8 p-0"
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
                          </div>
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-semibold">{product.name}</h4>
                              <span className="font-bold text-primary">
                                {product.price}
                              </span>
                            </div>
                            <p className="text-gray-600 text-sm mb-3">
                              {product.description}
                            </p>
                            <div className="flex flex-wrap gap-1">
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
                              {product.tags.map((tag) => (
                                <Badge
                                  key={tag}
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ),
            )}

            {products.length === 0 && (
              <div className="text-center text-gray-500 py-12">
                <Upload className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No products added yet</p>
                <p>Start by adding your first product above</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

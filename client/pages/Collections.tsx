import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Filter,
  Heart,
  Eye,
  Search,
  ShoppingBag,
  Menu,
  Star,
  ArrowRight,
  Grid,
  List,
  ChevronDown,
  X,
  Smartphone,
} from "lucide-react";
import { Link } from "react-router-dom";
import ShoppingCart from "@/components/ShoppingCart";
import { useShoppingCart } from "@/hooks/useShoppingCart";
import BackToTop from "@/components/BackToTop";

export default function Collections() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const { cartItems, addToCart, updateQuantity, removeItem, handleCheckout } =
    useShoppingCart();

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const collections = [
    {
      id: "haute-couture",
      name: "Ethereal Elegance",
      description:
        "Exclusive designer pieces crafted with precision and artistry",
      image: "👗",
      realImage:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2F0822c9a99e90454e90fb2668b0c76933?format=webp&width=400",
      items: 28,
      category: "clothing",
      featured: true,
      gradient: "from-purple-500 to-pink-500",
      link: "/shop/clothing",
    },
    {
      id: "diamond-dreams",
      name: "Celestial Diamonds",
      description: "Luxurious diamond jewelry that captures starlight",
      image: "💎",
      realImage:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fec6faad76e0a4127a1b1793b6e79281f?format=webp&width=400",
      items: 45,
      category: "jewelry",
      featured: true,
      gradient: "from-blue-500 to-purple-500",
      link: "/shop/jewelry",
    },
    {
      id: "beauty-essentials",
      name: "Radiant Goddess",
      description: "Premium beauty collection for your inner glow",
      image: "💄",
      realImage:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fb48aaef84c5d4e5fa9960bc14ba3849e?format=webp&width=400",
      items: 67,
      category: "beauty",
      featured: false,
      gradient: "from-pink-500 to-red-500",
      link: "/shop/beauty",
    },
    {
      id: "luxury-accessories",
      name: "Golden Aura",
      description: "Statement accessories that define sophistication",
      image: "👜",
      realImage:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2F1856dd4a29f54d25aab2a1f95437b145?format=webp&width=400",
      items: 39,
      category: "accessories",
      featured: true,
      gradient: "from-amber-500 to-orange-500",
      link: "/shop/shoes-accessories",
    },
    {
      id: "home-essentials",
      name: "Sanctuary Luxe",
      description: "Transform your space into a luxury retreat",
      image: "🏠",
      realImage:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2F43bf2e35e44b458fb944c73fb35a5605?format=webp&width=400",
      items: 42,
      category: "home",
      featured: true,
      gradient: "from-emerald-500 to-teal-500",
      link: "/shop/home-kitchen",
    },
    {
      id: "bridal-collection",
      name: "Eternal Romance",
      description: "Perfect pieces for your most magical moments",
      image: "💒",
      realImage:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fc15060186fc94e5586b70291e8647e98?format=webp&width=400",
      items: 31,
      category: "bridal",
      featured: false,
      gradient: "from-rose-500 to-pink-500",
      link: "/shop/clothing",
    },
  ];

  const featuredProducts = [
    {
      id: "black-elegance-dress",
      name: "Black Elegance Dress",
      price: 285,
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2F0822c9a99e90454e90fb2668b0c76933?format=webp&width=800",
      category: "Clothing",
      badge: "Premium",
      description: "Sophisticated black dress with premium fabric",
      rating: 4.8,
      reviews: 124,
    },
    {
      id: "ocean-dreams-dress",
      name: "Ocean Dreams Dress",
      price: 320,
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fa1c557bde8fe4b8bbd85882c9aaa8df3?format=webp&width=800",
      category: "Clothing",
      badge: "Artistic",
      description: "Stunning blue dress with artistic patterns",
      rating: 4.9,
      reviews: 89,
    },
    {
      id: "rainbow-burst-scarf",
      name: "Rainbow Burst Scarf",
      price: 185,
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2F1856dd4a29f54d25aab2a1f95437b145?format=webp&width=800",
      category: "Shoes & Accessories",
      badge: "Colorful",
      description: "Vibrant rainbow tie-dye scarf",
      rating: 4.7,
      reviews: 156,
    },
    {
      id: "azure-pattern-top",
      name: "Azure Pattern Top",
      price: 245,
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2F96d971342d9f489a899785b4254dba6c?format=webp&width=800",
      category: "Clothing",
      badge: "Pattern",
      description: "Elegant azure top with unique patterns",
      rating: 4.6,
      reviews: 78,
    },
    {
      id: "ice-chill-deodorant",
      name: "Ice Chill Deodorant",
      price: 12,
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fb48aaef84c5d4e5fa9960bc14ba3849e?format=webp&width=800",
      category: "Beauty",
      badge: "Fresh",
      description: "48hr non-stop freshness with cooling effect",
      rating: 4.5,
      reviews: 203,
    },
    {
      id: "blue-geometric-tie",
      name: "Blue Geometric Tie",
      price: 65,
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fec6faad76e0a4127a1b1793b6e79281f?format=webp&width=800",
      category: "Shoes & Accessories",
      badge: "Formal",
      description: "Professional geometric pattern tie",
      rating: 4.4,
      reviews: 92,
    },
    {
      id: "silver-metallic-dress",
      name: "Silver Metallic Dress",
      price: 385,
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Ff8c285ee3c4c4d97ac1282d61ad30f7d?format=webp&width=800",
      category: "Clothing",
      badge: "Metallic",
      description: "Glamorous silver dress for special occasions",
      rating: 4.7,
      reviews: 67,
    },
    {
      id: "navy-floral-shorts",
      name: "Navy Floral Shorts",
      price: 145,
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2F3369878a736a4948877a7c9df2752887?format=webp&width=800",
      category: "Clothing",
      badge: "Navy Floral",
      description: "Casual navy shorts with floral pattern",
      rating: 4.3,
      reviews: 98,
    },
    {
      id: "classic-plaid-robe",
      name: "Classic Plaid Robe",
      price: 165,
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2F43bf2e35e44b458fb944c73fb35a5605?format=webp&width=800",
      category: "Home & Kitchen",
      badge: "Comfort",
      description: "Cozy red plaid robe perfect for relaxing",
      rating: 4.6,
      reviews: 143,
    },
    {
      id: "blue-daisy-dress",
      name: "Blue Daisy Dress",
      price: 295,
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fc15060186fc94e5586b70291e8647e98?format=webp&width=800",
      category: "Clothing",
      badge: "New Addition",
      description: "Beautiful blue dress with daisy patterns",
      rating: 4.8,
      reviews: 76,
    },
    {
      id: "luxury-face-cream",
      name: "Luxury Face Cream",
      price: 89,
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fb48aaef84c5d4e5fa9960bc14ba3849e?format=webp&width=800",
      category: "Beauty",
      badge: "Skincare",
      description: "Premium anti-aging face cream",
      rating: 4.9,
      reviews: 234,
    },
    {
      id: "designer-handbag",
      name: "Designer Handbag",
      price: 450,
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2F1856dd4a29f54d25aab2a1f95437b145?format=webp&width=800",
      category: "Shoes & Accessories",
      badge: "Luxury",
      description: "Handcrafted designer leather handbag",
      rating: 4.6,
      reviews: 52,
    },
  ];

  const filteredCollections = collections.filter((collection) => {
    const matchesSearch = collection.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || collection.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Debug logging
  console.log("Collections:", collections.length);
  console.log("Filtered Collections:", filteredCollections.length);
  console.log("Search Query:", searchQuery);
  console.log("Selected Category:", selectedCategory);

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

      {/* Floating Mobile App Button */}
      <div className="fixed bottom-6 right-6 z-50 lg:hidden">
        <Link to="/mobile-app">
          <Button className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center">
            <Smartphone className="w-6 h-6" />
          </Button>
        </Link>
      </div>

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
                  className="text-purple-600 font-semibold border-b-2 border-purple-600 pb-1"
                >
                  Collections
                </Link>
                <div className="relative group">
                  <button className="text-gray-700 hover:text-purple-600 font-medium transition-colors flex items-center space-x-1">
                    <span>Shop</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <Link
                      to="/shop/jewelry"
                      className="block px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                    >
                      💍 Jewelry
                    </Link>
                    <Link
                      to="/shop/clothing"
                      className="block px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                    >
                      👗 Clothing
                    </Link>
                    <Link
                      to="/shop/beauty"
                      className="block px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                    >
                      💄 Beauty
                    </Link>
                    <Link
                      to="/shop/shoes-accessories"
                      className="block px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                    >
                      ���� Accessories
                    </Link>
                  </div>
                </div>
                <Link
                  to="/about"
                  className="text-gray-700 hover:text-purple-600 font-medium transition-colors"
                >
                  About
                </Link>
                <Link
                  to="/contact"
                  className="text-gray-700 hover:text-purple-600 font-medium transition-colors"
                >
                  Contact
                </Link>
                <Link
                  to="/mobile-app"
                  className="text-purple-600 hover:text-purple-700 font-medium transition-colors flex items-center"
                >
                  📱 Mobile App
                </Link>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Link to="/mobile-app">
                <Button
                  variant="ghost"
                  size="sm"
                  className="hover:bg-purple-100 flex items-center space-x-2"
                  title="Mobile App"
                >
                  <Smartphone className="w-5 h-5 text-purple-600" />
                  <span className="hidden sm:inline text-purple-600 font-medium">
                    App
                  </span>
                </Button>
              </Link>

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

      {/* Header Section */}
      <section className="pt-32 pb-16 relative">
        <div className="container mx-auto px-6">
          <div className="flex items-center mb-8">
            <Link to="/">
              <Button variant="ghost" className="mr-4">
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to Home
              </Button>
            </Link>
          </div>

          <div className="text-center max-w-4xl mx-auto mb-16">
            <Badge className="mb-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 text-lg">
              ✨ Curated Collections
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-purple-800 to-pink-800 bg-clip-text text-transparent">
              Collections
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Discover our carefully curated collections, each telling a unique
              story of elegance, style, and sophistication.
            </p>
          </div>

          {/* Search and Filter Bar */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 mb-12 shadow-xl">
            <div className="flex flex-col lg:flex-row gap-6 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search collections..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 py-3 text-lg rounded-xl border-2 border-gray-200 focus:border-purple-500"
                />
              </div>

              <div className="flex gap-4 items-center">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 bg-white"
                >
                  <option value="all">All Categories</option>
                  <option value="clothing">Clothing</option>
                  <option value="jewelry">Jewelry</option>
                  <option value="beauty">Beauty</option>
                  <option value="accessories">Accessories</option>
                  <option value="seasonal">Seasonal</option>
                  <option value="bridal">Bridal</option>
                </select>

                <div className="flex bg-gray-100 rounded-lg p-1">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="px-3 py-2"
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className="px-3 py-2"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="pb-12">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Featured Collections
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {filteredCollections
              .filter((collection) => collection.featured)
              .slice(0, 2)
              .map((collection) => (
                <Card
                  key={collection.id}
                  className="group overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 border-0 cursor-pointer bg-gradient-to-br from-white to-gray-50"
                >
                  <div className="relative h-80 overflow-hidden">
                    <div
                      className={`w-full h-full bg-gradient-to-br ${collection.gradient} flex items-center justify-center`}
                    >
                      <span className="text-9xl opacity-80">
                        {collection.image}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                    <div className="absolute top-6 left-6">
                      <Badge className="bg-white/90 text-gray-800 px-4 py-2">
                        Featured
                      </Badge>
                    </div>
                    <div className="absolute bottom-6 right-6">
                      <Link to={collection.link}>
                        <Button className="bg-white/90 text-gray-800 hover:bg-white shadow-lg">
                          View Collection{" "}
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-purple-700 to-pink-700 bg-clip-text text-transparent">
                      {collection.name}
                    </h3>
                    <p className="text-purple-600 mb-4 text-lg leading-relaxed">
                      {collection.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold text-purple-600">
                        {collection.items} items
                      </span>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Heart className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </section>

      {/* All Collections */}
      <section className="pb-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            All Collections ({filteredCollections.length} collections)
          </h2>

          {/* Debug section */}
          <div className="mb-8 p-4 bg-yellow-100 border border-yellow-400 rounded">
            <p className="text-black font-bold">
              DEBUG: Collections: {collections.length}, Filtered:{" "}
              {filteredCollections.length}
            </p>
            <p className="text-black">
              Search: "{searchQuery}", Category: "{selectedCategory}"
            </p>
            <div className="mt-2">
              <p className="text-black font-bold">All Collection Names:</p>
              {collections.map((c, i) => (
                <span
                  key={i}
                  className="text-black bg-white p-1 m-1 rounded inline-block"
                >
                  {c.name}
                </span>
              ))}
            </div>
          </div>

          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCollections.map((collection) => (
                <Link key={collection.id} to={collection.link}>
                  <Card className="group overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 cursor-pointer">
                    <div className="relative h-64 overflow-hidden bg-white">
                      <img
                        src={collection.realImage}
                        alt={collection.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-102"
                        style={{
                          filter: "brightness(1) contrast(1) saturate(1)",
                          objectFit: "cover",
                        }}
                      />
                      {collection.featured && (
                        <div className="absolute top-3 left-3">
                          <Badge className="bg-purple-600 text-white text-xs">
                            Featured
                          </Badge>
                        </div>
                      )}
                      <div className="absolute top-3 right-3">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="bg-white/90 backdrop-blur-sm hover:bg-white text-gray-700 w-8 h-8 p-0"
                          onClick={(e) => e.preventDefault()}
                        >
                          <Heart className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-3xl font-black mb-3 text-black tracking-wide bg-white/90 p-2 rounded">
                        {collection.name}
                      </h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {collection.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-purple-600">
                          {collection.items} items
                        </span>
                        <Button
                          size="sm"
                          className="bg-purple-600 hover:bg-purple-700"
                          onClick={(e) => e.preventDefault()}
                        >
                          View <ArrowRight className="ml-1 w-3 h-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {filteredCollections.map((collection) => (
                <Card
                  key={collection.id}
                  className="group overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 cursor-pointer"
                >
                  <Link to={collection.link} className="block">
                    <div className="flex items-center p-6">
                      <div className="relative w-24 h-24 mr-6 overflow-hidden rounded-lg bg-white">
                        <img
                          src={collection.realImage}
                          alt={collection.name}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          style={{
                            filter: "brightness(1) contrast(1) saturate(1)",
                            objectFit: "cover",
                          }}
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-3xl font-black mb-2 text-black tracking-wide bg-white/90 p-2 rounded">
                              {collection.name}
                            </h3>
                            <p className="text-gray-600 mb-3 leading-relaxed">
                              {collection.description}
                            </p>
                            <div className="flex items-center space-x-4">
                              <span className="font-semibold text-purple-600 text-sm">
                                {collection.items} items available
                              </span>
                              {collection.featured && (
                                <Badge className="bg-purple-600 text-white text-xs">
                                  Featured Collection
                                </Badge>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center space-x-3 ml-4">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-gray-500 hover:text-purple-600"
                              onClick={(e) => e.preventDefault()}
                            >
                              <Heart className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              className="bg-purple-600 hover:bg-purple-700 text-white px-4"
                            >
                              Explore Collection
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </Card>
              ))}
            </div>
          )}

          {filteredCollections.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-6">🔍</div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                No collections found
              </h3>
              <p className="text-purple-600 max-w-md mx-auto">
                Try adjusting your search terms or filters to find what you're
                looking for.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Featured Products
            </h2>
            <p className="text-xl text-purple-600 max-w-3xl mx-auto">
              Discover our most loved products across all collections
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <Card
                key={product.id}
                className="group overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border-0 cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 p-4"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-purple-500 text-white">
                      {product.badge}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Button variant="ghost" size="sm" className="bg-white/80">
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-800">
                      {product.name}
                    </h3>
                    <span className="text-xl font-bold text-purple-600">
                      ${product.price}
                    </span>
                  </div>
                  <p className="text-purple-600 mb-4">{product.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? "text-yellow-400 fill-current"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                      <span className="text-sm text-purple-500 ml-2">
                        ({product.reviews})
                      </span>
                    </div>
                    <Badge variant="outline">{product.category}</Badge>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => addToCart(product)}
                      className="flex-1 bg-purple-600 hover:bg-purple-700"
                    >
                      Add to Cart
                    </Button>
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile App Promotion */}
      <section className="py-20 bg-gradient-to-r from-purple-900 to-pink-900 text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Get Our Mobile App</h2>
              <p className="text-xl mb-8 opacity-90">
                Shop on the go with our mobile app. Get exclusive offers, early
                access to sales, and seamless shopping experience.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Smartphone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Easy Mobile Shopping</h3>
                    <p className="opacity-80">
                      Browse and buy with just a few taps
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Exclusive App Offers</h3>
                    <p className="opacity-80">
                      Get special discounts only for app users
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Quick Checkout</h3>
                    <p className="opacity-80">
                      Save payment methods for faster purchases
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Button
                  className="bg-black hover:bg-gray-800 px-6 py-3"
                  onClick={() =>
                    window.open(
                      "https://apps.apple.com/app/lillys-fashion",
                      "_blank",
                    )
                  }
                >
                  📱 Download for iOS
                </Button>
                <Button
                  className="bg-green-600 hover:bg-green-700 px-6 py-3"
                  onClick={() =>
                    window.open(
                      "https://play.google.com/store/apps/details?id=com.lillys.fashion",
                      "_blank",
                    )
                  }
                >
                  🤖 Download for Android
                </Button>
                <Link to="/mobile-app">
                  <Button
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-purple-900 px-6 py-3"
                  >
                    📱 Try Live Demo
                  </Button>
                </Link>
              </div>
            </div>
            <div className="text-center">
              <Link to="/mobile-app">
                <div className="inline-block p-8 bg-white/10 rounded-3xl backdrop-blur-sm cursor-pointer hover:bg-white/20 transition-all duration-300">
                  <div className="text-8xl mb-4">📱</div>
                  <h3 className="text-2xl font-bold mb-4">Lilly's Mobile</h3>
                  <p className="opacity-90">Available on all devices</p>
                  <Button className="mt-4 bg-white text-purple-900 hover:bg-gray-100">
                    Try Demo
                  </Button>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-slate-100 to-purple-100">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-purple-600">
            Explore our individual shop categories or contact us for
            personalized recommendations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/shop/jewelry">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold">
                Browse All Products
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                variant="outline"
                className="border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white px-8 py-3 rounded-lg font-semibold"
              >
                Contact Us
              </Button>
            </Link>
          </div>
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
                  className="block text-lg font-medium text-gray-800 hover:text-purple-600 transition-colors"
                  onClick={() => setShowMobileMenu(false)}
                >
                  Home
                </Link>
                <Link
                  to="/collections"
                  className="block text-lg font-medium text-purple-600 border-b-2 border-purple-600 pb-1"
                  onClick={() => setShowMobileMenu(false)}
                >
                  Collections
                </Link>
                <Link
                  to="/about"
                  className="block text-lg font-medium text-gray-800 hover:text-purple-600 transition-colors"
                  onClick={() => setShowMobileMenu(false)}
                >
                  About
                </Link>
                <Link
                  to="/contact"
                  className="block text-lg font-medium text-gray-800 hover:text-purple-600 transition-colors"
                  onClick={() => setShowMobileMenu(false)}
                >
                  Contact
                </Link>
                <Link
                  to="/mobile-app"
                  className="block text-lg font-medium text-purple-600 hover:text-purple-700 transition-colors"
                  onClick={() => setShowMobileMenu(false)}
                >
                  📱 Mobile App
                </Link>
                <div className="border-t pt-6">
                  <h3 className="font-semibold text-gray-700 mb-4">Shop</h3>
                  <div className="space-y-3 ml-4">
                    <Link
                      to="/shop/jewelry"
                      className="block text-gray-600 hover:text-purple-600 transition-colors"
                      onClick={() => setShowMobileMenu(false)}
                    >
                      💍 Jewelry
                    </Link>
                    <Link
                      to="/shop/clothing"
                      className="block text-gray-600 hover:text-purple-600 transition-colors"
                      onClick={() => setShowMobileMenu(false)}
                    >
                      👗 Clothing
                    </Link>
                    <Link
                      to="/shop/beauty"
                      className="block text-gray-600 hover:text-purple-600 transition-colors"
                      onClick={() => setShowMobileMenu(false)}
                    >
                      💄 Beauty
                    </Link>
                    <Link
                      to="/shop/shoes-accessories"
                      className="block text-gray-600 hover:text-purple-600 transition-colors"
                      onClick={() => setShowMobileMenu(false)}
                    >
                      👜 Accessories
                    </Link>
                  </div>
                </div>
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
                  <span className="text-gray-600">
                    Cart (
                    {cartItems.reduce((sum, item) => sum + item.quantity, 0)})
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3">
        {/* Sell Products Button */}
        <Link to="/sell-products">
          <Button
            size="lg"
            className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-2xl rounded-full h-14 w-14 sm:h-16 sm:w-16 flex items-center justify-center group hover:scale-110 transition-all duration-300"
            title="Start Selling"
          >
            <span className="text-2xl group-hover:scale-110 transition-transform">
              💼
            </span>
          </Button>
        </Link>

        {/* Quick Upload Button */}
        <Link to="/admin/products">
          <Button
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-2xl rounded-full h-12 w-12 sm:h-14 sm:w-14 flex items-center justify-center group hover:scale-110 transition-all duration-300"
            title="Upload Products"
          >
            <span className="text-xl group-hover:scale-110 transition-transform">
              📦
            </span>
          </Button>
        </Link>

        {/* Mobile App Button - Only visible on mobile */}
        <Link
          to="/mobile-app"
          className="lg:hidden"
          title="Download Mobile App"
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-2xl rounded-full h-12 w-12 flex items-center justify-center group hover:scale-110 transition-all duration-300"
          >
            <Smartphone className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </Button>
        </Link>
      </div>

      {/* Back to Top Component */}
      <BackToTop />
    </div>
  );
}

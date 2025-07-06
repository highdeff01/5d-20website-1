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
} from "lucide-react";
import { Link } from "react-router-dom";
import ShoppingCart from "@/components/ShoppingCart";
import { useShoppingCart } from "@/hooks/useShoppingCart";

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
      name: "Haute Couture",
      description: "Exclusive designer pieces crafted with precision",
      image: "👗",
      items: 28,
      category: "clothing",
      featured: true,
      gradient: "from-purple-500 to-pink-500",
    },
    {
      id: "diamond-dreams",
      name: "Diamond Dreams",
      description: "Luxurious diamond jewelry collections",
      image: "💍",
      items: 45,
      category: "jewelry",
      featured: true,
      gradient: "from-blue-500 to-purple-500",
    },
    {
      id: "beauty-essentials",
      name: "Beauty Essentials",
      description: "Premium skincare and makeup collections",
      image: "💄",
      items: 67,
      category: "beauty",
      featured: false,
      gradient: "from-pink-500 to-red-500",
    },
    {
      id: "luxury-accessories",
      name: "Luxury Accessories",
      description: "Statement pieces and everyday elegance",
      image: "👜",
      items: 39,
      category: "accessories",
      featured: true,
      gradient: "from-amber-500 to-orange-500",
    },
    {
      id: "seasonal-edit",
      name: "Seasonal Edit",
      description: "Curated pieces for the current season",
      image: "🌸",
      items: 52,
      category: "seasonal",
      featured: true,
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      id: "bridal-collection",
      name: "Bridal Collection",
      description: "Perfect pieces for your special day",
      image: "💒",
      items: 31,
      category: "bridal",
      featured: false,
      gradient: "from-rose-500 to-pink-500",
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
                      👜 Accessories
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
          <h2 className="text-3xl font-bold mb-8 text-gray-800">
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
                      <Button className="bg-white/90 text-gray-800 hover:bg-white shadow-lg">
                        View Collection <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-3 text-gray-800">
                      {collection.name}
                    </h3>
                    <p className="text-gray-600 mb-4 text-lg leading-relaxed">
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
          <h2 className="text-3xl font-bold mb-8 text-gray-800">
            All Collections
          </h2>

          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCollections.map((collection) => (
                <Card
                  key={collection.id}
                  className="group overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border-0 cursor-pointer"
                >
                  <div className="relative h-64 overflow-hidden">
                    <div
                      className={`w-full h-full bg-gradient-to-br ${collection.gradient} flex items-center justify-center`}
                    >
                      <span className="text-6xl opacity-80">
                        {collection.image}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                    {collection.featured && (
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-white/90 text-gray-800">
                          Featured
                        </Badge>
                      </div>
                    )}
                    <div className="absolute top-4 right-4">
                      <Button variant="ghost" size="sm" className="bg-white/80">
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">
                      {collection.name}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {collection.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-purple-600">
                        {collection.items} items
                      </span>
                      <Button
                        size="sm"
                        className="bg-purple-600 hover:bg-purple-700"
                      >
                        View <ArrowRight className="ml-1 w-3 h-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {filteredCollections.map((collection) => (
                <Card
                  key={collection.id}
                  className="group overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border-0 cursor-pointer"
                >
                  <div className="flex items-center p-6">
                    <div
                      className={`w-24 h-24 bg-gradient-to-br ${collection.gradient} rounded-xl flex items-center justify-center mr-6`}
                    >
                      <span className="text-3xl">{collection.image}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-bold mb-2 text-gray-800">
                            {collection.name}
                          </h3>
                          <p className="text-gray-600 mb-3">
                            {collection.description}
                          </p>
                          <div className="flex items-center space-x-4">
                            <span className="font-semibold text-purple-600">
                              {collection.items} items
                            </span>
                            {collection.featured && (
                              <Badge className="bg-purple-100 text-purple-800">
                                Featured
                              </Badge>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Heart className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            className="bg-purple-600 hover:bg-purple-700"
                          >
                            View Collection
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {filteredCollections.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-6">🔍</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">
                No collections found
              </h3>
              <p className="text-gray-600 max-w-md mx-auto">
                Try adjusting your search terms or filters to find what you're
                looking for.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-purple-900 to-pink-900">
        <div className="container mx-auto px-6 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Explore our individual shop categories or contact us for
            personalized recommendations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => (window.location.href = "/shop/jewelry")}
              className="bg-white text-purple-900 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold"
            >
              Browse All Products
            </Button>
            <Button
              onClick={() => (window.location.href = "/contact")}
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-purple-900 px-8 py-3 rounded-lg font-semibold"
            >
              Contact Us
            </Button>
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
    </div>
  );
}

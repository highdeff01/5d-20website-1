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
  Plus,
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
      id: "ethereal-elegance",
      name: "Ethereal Elegance",
      description:
        "Exclusive designer pieces crafted with precision and artistry",
      image:
        "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500",
      items: 28,
      category: "clothing",
      featured: true,
      price: "From $285",
      link: "/shop/clothing",
    },
    {
      id: "celestial-diamonds",
      name: "Celestial Diamonds",
      description: "Luxurious diamond jewelry that captures starlight",
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
      items: 45,
      category: "jewelry",
      featured: true,
      price: "From $850",
      link: "/shop/jewelry",
    },
    {
      id: "radiant-goddess",
      name: "Radiant Goddess",
      description: "Premium beauty collection for your inner glow",
      image:
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
      items: 67,
      category: "beauty",
      featured: false,
      price: "From $45",
      link: "/shop/beauty",
    },
    {
      id: "golden-aura",
      name: "Golden Aura",
      description: "Statement accessories that define sophistication",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
      items: 39,
      category: "accessories",
      featured: true,
      price: "From $125",
      link: "/shop/shoes-accessories",
    },
    {
      id: "sanctuary-luxe",
      name: "Sanctuary Luxe",
      description: "Transform your space into a luxury retreat",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500",
      items: 42,
      category: "home",
      featured: true,
      price: "From $75",
      link: "/shop/home-kitchen",
    },
    {
      id: "eternal-romance",
      name: "Eternal Romance",
      description: "Perfect pieces for your most magical moments",
      image:
        "https://images.unsplash.com/photo-1594736797933-d0e3ba7a5702?w=500",
      items: 31,
      category: "bridal",
      featured: false,
      price: "From $450",
      link: "/shop/clothing",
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-pink-50 to-purple-100">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-sm fixed top-0 left-0 right-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <Link to="/" className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">L</span>
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  LILLY'S
                </h1>
              </Link>

              <div className="hidden lg:flex items-center space-x-6 text-sm font-medium">
                <Link
                  to="/collections"
                  className="text-purple-600 font-semibold"
                >
                  Collections
                </Link>
                <div className="relative group">
                  <span className="text-gray-700 hover:text-purple-600 transition-colors cursor-pointer flex items-center">
                    Shop <ChevronDown className="ml-1 w-4 h-4" />
                  </span>
                  <div className="absolute top-full left-0 w-48 bg-white shadow-lg border border-gray-200 rounded-md py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <Link
                      to="/shop/jewelry"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Jewelry
                    </Link>
                    <Link
                      to="/shop/clothing"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Clothing
                    </Link>
                    <Link
                      to="/shop/beauty"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Beauty
                    </Link>
                    <Link
                      to="/shop/shoes-accessories"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Accessories
                    </Link>
                  </div>
                </div>
                <Link
                  to="/about"
                  className="text-gray-700 hover:text-purple-600 transition-colors"
                >
                  About
                </Link>
                <Link
                  to="/contact"
                  className="text-gray-700 hover:text-purple-600 transition-colors"
                >
                  Contact
                </Link>
                <Link
                  to="/membership"
                  className="text-gray-700 hover:text-purple-600 transition-colors"
                >
                  Membership
                </Link>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden sm:block">
                <ShoppingCart
                  cartItems={cartItems}
                  onUpdateQuantity={updateQuantity}
                  onRemoveItem={removeItem}
                  onCheckout={handleCheckout}
                />
              </div>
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

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setShowMobileMenu(false)}
          />
          <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-xl p-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-gray-900">Menu</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowMobileMenu(false)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            <nav className="space-y-4">
              <Link
                to="/collections"
                className="block text-lg font-medium text-purple-600"
                onClick={() => setShowMobileMenu(false)}
              >
                Collections
              </Link>
              <Link
                to="/shop/jewelry"
                className="block text-lg text-gray-700"
                onClick={() => setShowMobileMenu(false)}
              >
                Jewelry
              </Link>
              <Link
                to="/shop/clothing"
                className="block text-lg text-gray-700"
                onClick={() => setShowMobileMenu(false)}
              >
                Clothing
              </Link>
              <Link
                to="/shop/beauty"
                className="block text-lg text-gray-700"
                onClick={() => setShowMobileMenu(false)}
              >
                Beauty
              </Link>
              <Link
                to="/shop/shoes-accessories"
                className="block text-lg text-gray-700"
                onClick={() => setShowMobileMenu(false)}
              >
                Accessories
              </Link>
              <Link
                to="/about"
                className="block text-lg text-gray-700"
                onClick={() => setShowMobileMenu(false)}
              >
                About
              </Link>
              <Link
                to="/contact"
                className="block text-lg text-gray-700"
                onClick={() => setShowMobileMenu(false)}
              >
                Contact
              </Link>
              <Link
                to="/membership"
                className="block text-lg text-gray-700"
                onClick={() => setShowMobileMenu(false)}
              >
                Membership
              </Link>
            </nav>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="pt-20 pb-16">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="text-center py-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              Our Collections
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover curated collections of luxury fashion, jewelry, beauty,
              and lifestyle products. Each piece is carefully selected to embody
              elegance and sophistication.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-12">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search collections..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="flex items-center space-x-4">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="all">All Categories</option>
                  <option value="clothing">Clothing</option>
                  <option value="jewelry">Jewelry</option>
                  <option value="beauty">Beauty</option>
                  <option value="accessories">Accessories</option>
                  <option value="home">Home</option>
                  <option value="bridal">Bridal</option>
                </select>

                <div className="flex items-center space-x-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Collections Grid */}
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCollections.map((collection) => (
                <div
                  key={collection.id}
                  className="group cursor-pointer"
                  onClick={() => {
                    console.log(`Navigating to ${collection.link}`);
                    window.location.href = collection.link;
                  }}
                >
                  <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border-0 bg-white">
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={collection.image}
                        alt={collection.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {collection.featured && (
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-purple-600 text-white">
                            Featured
                          </Badge>
                        </div>
                      )}
                      <div className="absolute top-4 right-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="bg-white/90 backdrop-blur-sm hover:bg-white text-gray-700 w-8 h-8 p-0"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                          }}
                        >
                          <Heart className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    <CardContent className="p-6">
                      <h3 className="text-2xl font-bold mb-2 text-gray-900">
                        {collection.name}
                      </h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {collection.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-500">
                            {collection.items} items
                          </p>
                          <p className="font-semibold text-purple-600">
                            {collection.price}
                          </p>
                        </div>
                        <Button
                          size="sm"
                          className="bg-purple-600 hover:bg-purple-700"
                        >
                          Explore <ArrowRight className="ml-1 w-3 h-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {filteredCollections.map((collection) => (
                <Card
                  key={collection.id}
                  className="overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border-0 bg-white cursor-pointer"
                  onClick={() => {
                    console.log(`Navigating to ${collection.link}`);
                    window.location.href = collection.link;
                  }}
                >
                  <div className="block">
                    <div className="flex items-center p-6">
                      <div className="relative w-32 h-32 mr-6 overflow-hidden rounded-lg">
                        <img
                          src={collection.image}
                          alt={collection.name}
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-2xl font-bold mb-2 text-gray-900">
                              {collection.name}
                            </h3>
                            <p className="text-gray-600 mb-3 leading-relaxed">
                              {collection.description}
                            </p>
                            <div className="flex items-center space-x-4">
                              <span className="text-sm text-gray-500">
                                {collection.items} items available
                              </span>
                              <span className="font-semibold text-purple-600">
                                {collection.price}
                              </span>
                              {collection.featured && (
                                <Badge className="bg-purple-600 text-white text-xs">
                                  Featured
                                </Badge>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center space-x-3 ml-4">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-gray-500 hover:text-purple-600"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                              }}
                            >
                              <Heart className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              className="bg-purple-600 hover:bg-purple-700 text-white"
                            >
                              Explore Collection{" "}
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

          {/* No Results */}
          {filteredCollections.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-6">🔍</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                No collections found
              </h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search or filter criteria
              </p>
              <Button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </main>

      {/* Quick Upload Button */}
      <Link to="/admin/products">
        <Button
          size="lg"
          className="fixed bottom-6 right-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-2xl rounded-full h-14 w-14 flex items-center justify-center group hover:scale-110 transition-all duration-300"
          title="Upload Products"
        >
          <Plus className="w-6 h-6 group-hover:scale-110 transition-transform" />
        </Button>
      </Link>

      {/* Back to Top Component */}
      <BackToTop />
    </div>
  );
}
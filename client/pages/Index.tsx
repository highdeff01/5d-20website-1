import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import {
  ArrowRight,
  Star,
  Sparkles,
  Users,
  Award,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  Smartphone,
  X,
  Play,
  ChevronDown,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { Link } from "react-router-dom";
import ShoppingCart from "@/components/ShoppingCart";
import SocialMediaPopup from "@/components/SocialMediaPopup";
import MobileApp from "@/components/MobileApp";
import ProductPopout from "@/components/ProductPopout";
import ProductFilter from "@/components/ProductFilter";
import { useShoppingCart } from "@/hooks/useShoppingCart";

function Index() {
  // COMPLETELY NEW MODERN SITE - v2024.1209
  const DEPLOYMENT_ID = "MODERN_COMPLETE_SITE_v2024.1209";
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [showSocialPopup, setShowSocialPopup] = useState(false);
  const [showMobileApp, setShowMobileApp] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showProductPopout, setShowProductPopout] = useState(false);
  const [showFilter, setShowFilter] = useState(false);

  const { cartItems, addToCart, updateQuantity, removeItem, handleCheckout } =
    useShoppingCart();

  const handleAddToCart = (productData: any) => {
    addToCart(productData);
  };

  const handleProductView = (product: any) => {
    setSelectedProduct(product);
    setShowProductPopout(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-pink-50 to-purple-100 relative overflow-hidden">
      {/* Background Image Overlay */}
      <div
        className="fixed inset-0 opacity-5 z-0"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Floating Elements */}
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

      {/* Modern Navigation */}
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
                  className="text-gray-700 hover:text-purple-600 font-medium transition-colors"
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
                variant="ghost"
                size="sm"
                onClick={() => setShowSearchInput(!showSearchInput)}
                className="hover:bg-purple-100"
              >
                <Search className="w-5 h-5" />
              </Button>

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

      {/* Search Overlay */}
      {showSearchInput && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-60 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full mx-4 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800">
                Search Products
              </h3>
              <Button variant="ghost" onClick={() => setShowSearchInput(false)}>
                <X className="w-6 h-6" />
              </Button>
            </div>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-4 text-lg rounded-xl border-2 border-gray-200 focus:border-purple-500"
                autoFocus
              />
            </div>
            {searchQuery && (
              <div className="mt-4 p-4 bg-purple-50 rounded-xl">
                <p className="text-purple-700">
                  Searching for "{searchQuery}"...
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="container mx-auto px-6 text-center relative z-20">
          <div className="max-w-4xl mx-auto">
            <Badge className="mb-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 text-lg">
              ✨ Haute Couture Collection 2024
            </Badge>
            <h1 className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-purple-800 to-pink-800 bg-clip-text text-transparent leading-tight">
              LILLY'S
            </h1>
            <h2 className="text-3xl md:text-4xl font-light mb-6 text-gray-700">
              Where Elegance Meets Innovation
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed">
              Discover our exclusive collection of luxury fashion, exquisite
              jewelry, and premium lifestyle products crafted for the modern
              connoisseur.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                onClick={() => (window.location.href = "/collections")}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-xl hover:shadow-2xl transition-all"
              >
                Explore Collections <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowMobileApp(true)}
                className="border-2 border-purple-300 hover:bg-purple-50 px-8 py-4 rounded-xl text-lg font-semibold"
              >
                <Play className="mr-2 w-5 h-5" />
                Watch Story
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Shop by Category
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Curated collections for every style and occasion
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Jewelry */}
            <Card className="group cursor-pointer hover:shadow-2xl transition-all duration-500 overflow-hidden border-0 bg-gradient-to-br from-purple-50 to-pink-50">
              <div className="relative p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                  💍
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">
                  Jewelry
                </h3>
                <p className="text-gray-600 mb-6">
                  Exquisite pieces that tell your story
                </p>
                <div className="space-y-2 text-sm text-gray-500 mb-6">
                  <p>• Diamond Collections</p>
                  <p>• Custom Designs</p>
                  <p>• Vintage Pieces</p>
                </div>
                <Button
                  onClick={() => (window.location.href = "/shop/jewelry")}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg"
                >
                  Explore Jewelry
                </Button>
              </div>
            </Card>

            {/* Clothing */}
            <Card className="group cursor-pointer hover:shadow-2xl transition-all duration-500 overflow-hidden border-0 bg-gradient-to-br from-pink-50 to-purple-50">
              <div className="relative p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                  👗
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">
                  Clothing
                </h3>
                <p className="text-gray-600 mb-6">
                  Fashion that defines elegance
                </p>
                <div className="space-y-2 text-sm text-gray-500 mb-6">
                  <p>• Designer Dresses</p>
                  <p>• Casual Wear</p>
                  <p>• Evening Gowns</p>
                </div>
                <Button
                  onClick={() => (window.location.href = "/shop/clothing")}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white rounded-lg"
                >
                  Shop Clothing
                </Button>
              </div>
            </Card>

            {/* Beauty */}
            <Card className="group cursor-pointer hover:shadow-2xl transition-all duration-500 overflow-hidden border-0 bg-gradient-to-br from-teal-50 to-emerald-50">
              <div className="relative p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                  💄
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">
                  Beauty
                </h3>
                <p className="text-gray-600 mb-6">
                  Enhance your natural radiance
                </p>
                <div className="space-y-2 text-sm text-gray-500 mb-6">
                  <p>• Skincare Essentials</p>
                  <p>• Makeup Collections</p>
                  <p>• Luxury Fragrances</p>
                </div>
                <Button
                  onClick={() => (window.location.href = "/shop/beauty")}
                  className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white rounded-lg"
                >
                  Discover Beauty
                </Button>
              </div>
            </Card>

            {/* Accessories */}
            <Card className="group cursor-pointer hover:shadow-2xl transition-all duration-500 overflow-hidden border-0 bg-gradient-to-br from-amber-50 to-orange-50">
              <div className="relative p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                  👜
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">
                  Accessories
                </h3>
                <p className="text-gray-600 mb-6">Complete your perfect look</p>
                <div className="space-y-2 text-sm text-gray-500 mb-6">
                  <p>• Designer Handbags</p>
                  <p>• Premium Shoes</p>
                  <p>• Statement Pieces</p>
                </div>
                <Button
                  onClick={() =>
                    (window.location.href = "/shop/shoes-accessories")
                  }
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-lg"
                >
                  Shop Accessories
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Featured Collection
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Handpicked items from our most exclusive collections
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Product 1 */}
            <Card className="group overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border-0">
              <div className="relative overflow-hidden">
                <div className="w-full h-80 bg-gradient-to-br from-purple-100 via-pink-100 to-purple-200 flex items-center justify-center">
                  <span className="text-8xl">💍</span>
                </div>
                <div className="absolute top-4 left-4">
                  <Badge className="bg-purple-600 text-white">New</Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="bg-white/80 hover:bg-white"
                  >
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <Button
                    onClick={() =>
                      handleProductView({
                        id: "diamond-ring",
                        name: "Diamond Eternity Ring",
                        price: 1299,
                        image: "",
                        category: "Jewelry",
                      })
                    }
                    className="bg-white text-gray-800 hover:bg-gray-100"
                  >
                    Quick View
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-800">
                    Diamond Eternity Ring
                  </h3>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-purple-600">$1,299</p>
                    <p className="text-sm text-gray-500 line-through">$1,599</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">
                  18k gold with premium diamonds, handcrafted to perfection.
                </p>
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                  <span className="ml-2 text-sm text-gray-500">
                    (127 reviews)
                  </span>
                </div>
                <Button
                  onClick={() =>
                    handleAddToCart({
                      id: "diamond-ring",
                      name: "Diamond Eternity Ring",
                      price: 1299,
                      image: "",
                      category: "Jewelry",
                    })
                  }
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                >
                  Add to Cart
                </Button>
              </CardContent>
            </Card>

            {/* Product 2 */}
            <Card className="group overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border-0">
              <div className="relative overflow-hidden">
                <div className="w-full h-80 bg-gradient-to-br from-pink-100 via-purple-100 to-pink-200 flex items-center justify-center">
                  <span className="text-8xl">👗</span>
                </div>
                <div className="absolute top-4 left-4">
                  <Badge className="bg-pink-600 text-white">Bestseller</Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="bg-white/80 hover:bg-white"
                  >
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <Button
                    onClick={() =>
                      handleProductView({
                        id: "evening-dress",
                        name: "Silk Evening Gown",
                        price: 899,
                        image: "",
                        category: "Clothing",
                      })
                    }
                    className="bg-white text-gray-800 hover:bg-gray-100"
                  >
                    Quick View
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-800">
                    Silk Evening Gown
                  </h3>
                  <p className="text-2xl font-bold text-pink-600">$899</p>
                </div>
                <p className="text-gray-600 mb-4">
                  Luxurious silk gown perfect for special occasions and events.
                </p>
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                  <span className="ml-2 text-sm text-gray-500">
                    (89 reviews)
                  </span>
                </div>
                <Button
                  onClick={() =>
                    handleAddToCart({
                      id: "evening-dress",
                      name: "Silk Evening Gown",
                      price: 899,
                      image: "",
                      category: "Clothing",
                    })
                  }
                  className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white"
                >
                  Add to Cart
                </Button>
              </CardContent>
            </Card>

            {/* Product 3 */}
            <Card className="group overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border-0">
              <div className="relative overflow-hidden">
                <div className="w-full h-80 bg-gradient-to-br from-teal-100 via-emerald-100 to-teal-200 flex items-center justify-center">
                  <span className="text-8xl">💄</span>
                </div>
                <div className="absolute top-4 left-4">
                  <Badge className="bg-teal-600 text-white">Limited</Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="bg-white/80 hover:bg-white"
                  >
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <Button
                    onClick={() =>
                      handleProductView({
                        id: "luxury-set",
                        name: "Luxury Beauty Set",
                        price: 299,
                        image: "",
                        category: "Beauty",
                      })
                    }
                    className="bg-white text-gray-800 hover:bg-gray-100"
                  >
                    Quick View
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-800">
                    Luxury Beauty Set
                  </h3>
                  <p className="text-2xl font-bold text-teal-600">$299</p>
                </div>
                <p className="text-gray-600 mb-4">
                  Complete skincare and makeup collection with premium
                  ingredients.
                </p>
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                  <span className="ml-2 text-sm text-gray-500">
                    (234 reviews)
                  </span>
                </div>
                <Button
                  onClick={() =>
                    handleAddToCart({
                      id: "luxury-set",
                      name: "Luxury Beauty Set",
                      price: 299,
                      image: "",
                      category: "Beauty",
                    })
                  }
                  className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white"
                >
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 bg-gradient-to-r from-purple-900 to-pink-900 text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-6 bg-white/20 text-white border-white/30">
                Our Story
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">
                Crafting Beauty Since 2020
              </h2>
              <p className="text-xl mb-8 text-purple-100 leading-relaxed">
                From humble beginnings to becoming a beacon of luxury and
                elegance, Lilly's has been dedicated to bringing you the finest
                in fashion, jewelry, and lifestyle products.
              </p>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">Premium Quality</h4>
                    <p className="text-purple-200">
                      Every item is carefully selected and quality tested
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">Customer Focused</h4>
                    <p className="text-purple-200">
                      Your satisfaction is our top priority
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">
                      Innovative Designs
                    </h4>
                    <p className="text-purple-200">
                      Unique pieces that set trends
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl p-8 shadow-2xl">
                <div className="h-full bg-white/10 rounded-2xl backdrop-blur-sm flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">✨</div>
                    <h3 className="text-2xl font-bold mb-4">10,000+</h3>
                    <p className="text-purple-200">Happy Customers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Ready to Start Shopping?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
            Join thousands of satisfied customers and discover your perfect
            style today.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              onClick={() => (window.location.href = "/collections")}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-xl"
            >
              Browse All Collections
            </Button>
            <Button
              onClick={() => (window.location.href = "/admin/products")}
              variant="outline"
              className="border-2 border-purple-300 hover:bg-purple-50 px-8 py-4 rounded-xl text-lg font-semibold"
            >
              Sell Your Products
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">L</span>
                </div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  LILLY'S
                </h3>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Premium fashion and lifestyle products for the modern,
                sophisticated customer.
              </p>
              <div className="flex space-x-4">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-400 hover:text-white"
                >
                  📘
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-400 hover:text-white"
                >
                  📷
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-400 hover:text-white"
                >
                  🐦
                </Button>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/about"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    to="/collections"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Collections
                  </Link>
                </li>
                <li>
                  <Link
                    to="/admin/products"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Sell Products
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6">Categories</h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/shop/jewelry"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Jewelry
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop/clothing"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Clothing
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop/beauty"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Beauty
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop/shoes-accessories"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Accessories
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-purple-400" />
                  <span className="text-gray-400">
                    123 Fashion Ave, NY 10001
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-purple-400" />
                  <span className="text-gray-400">(555) 123-4567</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-purple-400" />
                  <span className="text-gray-400">hello@lillys.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              &copy; 2024 Lilly's Fashion Couture. All rights reserved. |
              <span className="text-purple-400 ml-1">
                Built with ❤️ for fashion lovers
              </span>
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowMobileMenu(false)}
          />
          <div className="fixed inset-y-0 right-0 max-w-sm w-full bg-white shadow-2xl">
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold">Menu</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowMobileMenu(false)}
                >
                  <X className="w-6 h-6" />
                </Button>
              </div>
              <nav className="space-y-6">
                <Link
                  to="/collections"
                  className="block text-lg font-medium text-gray-800 hover:text-purple-600 transition-colors"
                >
                  Collections
                </Link>
                <Link
                  to="/about"
                  className="block text-lg font-medium text-gray-800 hover:text-purple-600 transition-colors"
                >
                  About
                </Link>
                <Link
                  to="/contact"
                  className="block text-lg font-medium text-gray-800 hover:text-purple-600 transition-colors"
                >
                  Contact
                </Link>
                <div className="border-t pt-6">
                  <h3 className="font-semibold text-gray-800 mb-4">
                    Shop Categories
                  </h3>
                  <div className="space-y-3">
                    <Link
                      to="/shop/jewelry"
                      className="block text-gray-600 hover:text-purple-600 transition-colors"
                    >
                      💍 Jewelry
                    </Link>
                    <Link
                      to="/shop/clothing"
                      className="block text-gray-600 hover:text-purple-600 transition-colors"
                    >
                      👗 Clothing
                    </Link>
                    <Link
                      to="/shop/beauty"
                      className="block text-gray-600 hover:text-purple-600 transition-colors"
                    >
                      💄 Beauty
                    </Link>
                    <Link
                      to="/shop/shoes-accessories"
                      className="block text-gray-600 hover:text-purple-600 transition-colors"
                    >
                      👜 Accessories
                    </Link>
                  </div>
                </div>
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* Components */}
      {showSocialPopup && (
        <SocialMediaPopup onClose={() => setShowSocialPopup(false)} />
      )}
      {showMobileApp && <MobileApp onClose={() => setShowMobileApp(false)} />}
      {showProductPopout && selectedProduct && (
        <ProductPopout
          product={selectedProduct}
          isOpen={showProductPopout}
          onClose={() => setShowProductPopout(false)}
        />
      )}
      {showFilter && (
        <ProductFilter
          isOpen={showFilter}
          onClose={() => setShowFilter(false)}
          filters={{}}
          onFiltersChange={() => {}}
        />
      )}
    </div>
  );
}

export default Index;

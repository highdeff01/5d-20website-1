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
} from "lucide-react";
import { Link } from "react-router-dom";
import ShoppingCart from "@/components/ShoppingCart";
import SocialMediaPopup from "@/components/SocialMediaPopup";
import MobileApp from "@/components/MobileApp";
import ProductPopout from "@/components/ProductPopout";
import ProductFilter from "@/components/ProductFilter";
import { useShoppingCart } from "@/hooks/useShoppingCart";

function Index() {
  // WORKING SIMPLIFIED VERSION - v2024.1208.6
  const DEPLOYMENT_ID = "DEPLOY_2024_12_08_WORKING_FULL_SITE_V6";
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [showSocialPopup, setShowSocialPopup] = useState(false);
  const [showMobileApp, setShowMobileApp] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [addedToCartItem, setAddedToCartItem] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showProductPopout, setShowProductPopout] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({
    categories: [],
    priceRange: { min: 0, max: 1000 },
    sortBy: "featured",
    inStockOnly: false,
  });

  // Try-catch for potential hook error
  let cartItems = [];
  let addToCart = () => {};
  let updateQuantity = () => {};
  let removeItem = () => {};
  let handleCheckout = () => {};

  try {
    const shoppingCart = useShoppingCart();
    cartItems = shoppingCart.cartItems;
    addToCart = shoppingCart.addToCart;
    updateQuantity = shoppingCart.updateQuantity;
    removeItem = shoppingCart.removeItem;
    handleCheckout = shoppingCart.handleCheckout;
  } catch (error) {
    console.error("Shopping cart hook error:", error);
  }

  const handleAddToCart = (productData: {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
  }) => {
    addToCart(productData);
    setAddedToCartItem(productData.id);
    setTimeout(() => setAddedToCartItem(null), 2000);
  };

  const handleProductView = (product: any) => {
    setSelectedProduct(product);
    setShowProductPopout(true);
  };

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
        <div className="lily-fall lily-8">🌻</div>
      </div>

      {/* Navigation - v2024.1208.6 WORKING VERSION */}
      <nav className="border-b border-border/10 bg-pink-50/40 backdrop-blur-md fixed top-0 left-0 right-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 sm:space-x-12">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight bg-gradient-to-r from-purple-800 to-purple-900 bg-clip-text text-transparent">
                LILLY'S
                <span
                  className="text-xs text-green-600 ml-2"
                  data-deployment="v2024.1208.6"
                  style={{ fontSize: "8px", color: "#16a34a" }}
                >
                  ✓
                </span>
              </h1>
              <div
                className="flex items-center space-x-8 text-sm font-medium"
                style={{ display: "flex" }}
              >
                <button
                  onClick={() => (window.location.href = "/collections")}
                  className="hover:text-primary transition-colors duration-200 bg-transparent border-none cursor-pointer"
                  data-update="v2024.1208.6"
                >
                  COLLECTIONS
                </button>
                <button
                  onClick={() => (window.location.href = "/about")}
                  className="hover:text-primary transition-colors duration-200 bg-transparent border-none cursor-pointer"
                  data-update="v2024.1208.6"
                >
                  ABOUT
                </button>
                <button
                  onClick={() => (window.location.href = "/contact")}
                  className="hover:text-primary transition-colors duration-200 bg-transparent border-none cursor-pointer"
                  data-update="v2024.1208.6"
                >
                  CONTACT
                </button>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              {/* Search Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowSearchInput(!showSearchInput)}
                title="Search Products"
                className="hover:bg-pink-100 transition-colors"
                data-feature="search-v2024"
              >
                <Search className="w-4 h-4" />
              </Button>

              {/* SHOPIFY BUTTON - WORKING */}
              <div
                onClick={() =>
                  window.open(
                    "https://lillys-fashion-couture.myshopify.com",
                    "_blank",
                  )
                }
                title="Visit Shopify Store"
                className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded-md shadow-lg cursor-pointer transition-all duration-200 flex items-center"
                data-force-render="shopify-v2024.1208.6"
                style={{
                  backgroundColor: "#16a34a",
                  color: "white",
                  padding: "8px 16px",
                  borderRadius: "6px",
                  fontSize: "12px",
                  fontWeight: "bold",
                  cursor: "pointer",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  display: "flex",
                  alignItems: "center",
                  minWidth: "80px",
                  zIndex: "1000",
                }}
              >
                🛒 SHOPIFY
              </div>

              {/* Shopping Cart - Simple Version */}
              <div className="text-xs text-gray-500 bg-white px-2 py-1 rounded">
                Cart: {cartItems.length || 0}
              </div>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowMobileMenu(true)}
                title="Open Menu"
                className="lg:hidden hover:bg-pink-100 transition-colors"
                data-feature="mobile-menu-v2024"
              >
                <Menu className="w-4 h-4" />
              </Button>

              {/* Mobile App Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowMobileApp(true)}
                title="Open Mobile App"
                className="hover:bg-pink-100 transition-colors"
              >
                <Smartphone className="w-4 h-4" />
                <span className="text-xs ml-1 hidden sm:inline">Mobile</span>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Search Input Section */}
      {showSearchInput && (
        <div className="fixed top-20 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-border/10 shadow-lg">
          <div className="container mx-auto px-6 py-4">
            <div className="max-w-md mx-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  autoFocus
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowSearchInput(false)}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              {searchQuery && (
                <div className="mt-2 text-sm text-gray-600">
                  Search functionality will filter products by "{searchQuery}"
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MAIN HERO SECTION */}
      <section className="py-32 mt-20 bg-gradient-to-br from-purple-50 via-pink-50 to-purple-100">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            LILLY'S
          </h1>
          <h2 className="text-3xl md:text-4xl font-light mb-6 text-gray-700">
            HAUTE COUTURE COLLECTION 2024
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Experience luxury fashion with our carefully curated collection of
            premium items
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => (window.location.href = "/collections")}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-lg transition-all"
            >
              View Collections
            </button>
            <button
              onClick={() =>
                window.open(
                  "https://lillys-fashion-couture.myshopify.com",
                  "_blank",
                )
              }
              className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors"
            >
              🛒 Shop on Shopify
            </button>
          </div>
        </div>
      </section>

      {/* SHOP CATEGORIES SECTION */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Shop by Category
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Discover our handpicked selection of premium fashion, jewelry, and
              lifestyle products
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Jewelry Card */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-purple-50 to-pink-100">
              <div className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl">
                  💍
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">
                  Jewelry
                </h3>
                <p className="text-gray-600 mb-6">
                  Elegant pieces for every occasion
                </p>
                <button
                  onClick={() => (window.location.href = "/shop/jewelry")}
                  className="bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-600 transition-colors font-semibold"
                >
                  Shop Jewelry
                </button>
              </div>
            </Card>

            {/* Clothing Card */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-pink-50 to-purple-100">
              <div className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl">
                  👗
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">
                  Clothing
                </h3>
                <p className="text-gray-600 mb-6">
                  Stylish apparel and fashion
                </p>
                <button
                  onClick={() => (window.location.href = "/shop/clothing")}
                  className="bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-600 transition-colors font-semibold"
                >
                  Shop Clothing
                </button>
              </div>
            </Card>

            {/* Beauty Card */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-teal-50 to-green-100">
              <div className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-teal-500 to-green-500 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl">
                  💄
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">
                  Beauty
                </h3>
                <p className="text-gray-600 mb-6">
                  Premium cosmetics and skincare
                </p>
                <button
                  onClick={() => (window.location.href = "/shop/beauty")}
                  className="bg-teal-500 text-white px-6 py-3 rounded-lg hover:bg-teal-600 transition-colors font-semibold"
                >
                  Shop Beauty
                </button>
              </div>
            </Card>

            {/* Accessories Card */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-amber-50 to-orange-100">
              <div className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl">
                  👜
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">
                  Accessories
                </h3>
                <p className="text-gray-600 mb-6">
                  Bags, shoes, and accessories
                </p>
                <button
                  onClick={() =>
                    (window.location.href = "/shop/shoes-accessories")
                  }
                  className="bg-amber-500 text-white px-6 py-3 rounded-lg hover:bg-amber-600 transition-colors font-semibold"
                >
                  Shop Accessories
                </button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS SECTION */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-pink-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Featured Products
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Handpicked items from our premium collection
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Product 1 */}
            <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative">
                <div className="w-full h-64 bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                  <span className="text-6xl">💍</span>
                </div>
                <Badge className="absolute top-4 left-4 bg-purple-500">
                  New
                </Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Elegant Diamond Ring</h3>
                <p className="text-gray-600 mb-4">
                  Stunning diamond ring with premium setting
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-purple-600">
                    $1,299
                  </span>
                  <Button className="bg-purple-500 hover:bg-purple-600">
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Product 2 */}
            <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative">
                <div className="w-full h-64 bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
                  <span className="text-6xl">👗</span>
                </div>
                <Badge className="absolute top-4 left-4 bg-pink-500">
                  Bestseller
                </Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">
                  Designer Evening Dress
                </h3>
                <p className="text-gray-600 mb-4">
                  Elegant evening wear for special occasions
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-pink-600">$899</span>
                  <Button className="bg-pink-500 hover:bg-pink-600">
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Product 3 */}
            <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative">
                <div className="w-full h-64 bg-gradient-to-br from-teal-100 to-green-100 flex items-center justify-center">
                  <span className="text-6xl">💄</span>
                </div>
                <Badge className="absolute top-4 left-4 bg-teal-500">
                  Premium
                </Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Luxury Beauty Set</h3>
                <p className="text-gray-600 mb-4">
                  Complete beauty collection for daily care
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-teal-600">$299</span>
                  <Button className="bg-teal-500 hover:bg-teal-600">
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION SECTION */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="container mx-auto px-6 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Shop?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Explore our full collection and discover the perfect items for your
            style
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => (window.location.href = "/collections")}
              className="bg-white text-purple-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Browse All Collections
            </button>
            <button
              onClick={() => (window.location.href = "/admin/products")}
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors"
            >
              Upload Your Products
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                LILLY'S
              </h3>
              <p className="text-gray-400">
                Premium fashion and lifestyle products for the modern woman
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => (window.location.href = "/about")}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => (window.location.href = "/contact")}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Contact
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => (window.location.href = "/collections")}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Collections
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Shop</h4>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => (window.location.href = "/shop/jewelry")}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Jewelry
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => (window.location.href = "/shop/clothing")}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Clothing
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => (window.location.href = "/shop/beauty")}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Beauty
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      (window.location.href = "/shop/shoes-accessories")
                    }
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Accessories
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Connect</h4>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() =>
                      window.open(
                        "https://lillys-fashion-couture.myshopify.com",
                        "_blank",
                      )
                    }
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Shopify Store
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setShowSocialPopup(true)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Social Media
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setShowMobileApp(true)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Mobile App
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Lilly's Fashion Couture. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* MOBILE MENU */}
      {showMobileMenu && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowMobileMenu(false)}
          />
          <div className="fixed inset-y-0 right-0 max-w-xs w-full bg-white shadow-xl">
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold">Menu</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowMobileMenu(false)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
              <nav className="space-y-4">
                <button
                  onClick={() => {
                    setShowMobileMenu(false);
                    window.location.href = "/collections";
                  }}
                  className="block w-full text-left text-lg font-medium text-gray-800 hover:text-pink-600 py-2"
                >
                  COLLECTIONS
                </button>
                <button
                  onClick={() => {
                    setShowMobileMenu(false);
                    window.location.href = "/about";
                  }}
                  className="block w-full text-left text-lg font-medium text-gray-800 hover:text-pink-600 py-2"
                >
                  ABOUT
                </button>
                <button
                  onClick={() => {
                    setShowMobileMenu(false);
                    window.location.href = "/contact";
                  }}
                  className="block w-full text-left text-lg font-medium text-gray-800 hover:text-pink-600 py-2"
                >
                  CONTACT
                </button>
                <button
                  onClick={() => {
                    setShowMobileMenu(false);
                    window.open(
                      "https://lillys-fashion-couture.myshopify.com",
                      "_blank",
                    );
                  }}
                  className="block w-full text-left text-lg font-medium text-green-600 hover:text-green-700 py-2"
                >
                  🛒 SHOPIFY STORE
                </button>
                <button
                  onClick={() => {
                    setShowMobileMenu(false);
                    window.location.href = "/admin/products";
                  }}
                  className="block w-full text-left text-lg font-medium text-purple-600 hover:text-purple-700 py-2"
                >
                  ⬆️ UPLOAD PRODUCTS
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* SOCIAL MEDIA POPUP */}
      {showSocialPopup && (
        <SocialMediaPopup onClose={() => setShowSocialPopup(false)} />
      )}

      {/* MOBILE APP */}
      {showMobileApp && <MobileApp onClose={() => setShowMobileApp(true)} />}

      {/* PRODUCT POPOUT */}
      {showProductPopout && selectedProduct && (
        <ProductPopout
          product={selectedProduct}
          isOpen={showProductPopout}
          onClose={() => setShowProductPopout(false)}
        />
      )}

      {/* PRODUCT FILTER */}
      {showFilter && (
        <ProductFilter
          isOpen={showFilter}
          onClose={() => setShowFilter(false)}
          filters={filters}
          onFiltersChange={setFilters}
        />
      )}
    </div>
  );
}

export default Index;

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Star,
  DollarSign,
  Users,
  TrendingUp,
  Shield,
  Zap,
  Heart,
  Package,
  Camera,
  Globe,
  CheckCircle,
  Menu,
  ChevronDown,
  X,
  Upload,
  Store,
  CreditCard,
  Smartphone,
} from "lucide-react";
import { Link } from "react-router-dom";
import ShoppingCart from "@/components/ShoppingCart";
import { useShoppingCart } from "@/hooks/useShoppingCart";

export default function SellProducts() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const { cartItems, updateQuantity, removeItem, handleCheckout } =
    useShoppingCart();

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const benefits = [
    {
      icon: DollarSign,
      title: "Earn More Money",
      description:
        "Keep up to 85% of your sales revenue with our low commission rates",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Users,
      title: "Reach More Customers",
      description: "Access our community of 500,000+ active shoppers worldwide",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Zap,
      title: "Quick & Easy Setup",
      description: "Get your store online in minutes with our intuitive tools",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Shield,
      title: "Secure Transactions",
      description: "Protected payments and buyer/seller protection included",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: TrendingUp,
      title: "Analytics & Insights",
      description: "Track your sales performance with detailed analytics",
      color: "from-indigo-500 to-purple-500",
    },
    {
      icon: Globe,
      title: "Global Marketplace",
      description: "Sell to customers in over 50 countries worldwide",
      color: "from-teal-500 to-green-500",
    },
  ];

  const steps = [
    {
      title: "Create Your Account",
      description: "Sign up and verify your seller profile",
      icon: Users,
    },
    {
      title: "Add Your Products",
      description: "Upload photos and product details",
      icon: Camera,
    },
    {
      title: "Set Your Prices",
      description: "Price competitively and manage inventory",
      icon: DollarSign,
    },
    {
      title: "Start Selling",
      description: "Go live and start earning money",
      icon: TrendingUp,
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      avatar: "👩‍💼",
      business: "Vintage Clothing",
      revenue: "$15,000",
      text: "I've made over $15,000 selling my vintage collection. The platform is so easy to use!",
      rating: 5,
    },
    {
      name: "Mike Chen",
      avatar: "👨‍🎨",
      business: "Handmade Jewelry",
      revenue: "$8,500",
      text: "Started as a hobby, now it's my full-time business. Amazing support team!",
      rating: 5,
    },
    {
      name: "Emma Wilson",
      avatar: "👩‍🎨",
      business: "Home Decor",
      revenue: "$12,300",
      text: "The analytics help me understand what customers want. Sales keep growing!",
      rating: 5,
    },
  ];

  const stats = [
    { number: "500K+", label: "Active Buyers", icon: "👥" },
    { number: "85%", label: "Revenue Share", icon: "💰" },
    { number: "50+", label: "Countries", icon: "🌍" },
    { number: "4.9/5", label: "Seller Rating", icon: "⭐" },
  ];

  const categories = [
    { name: "Fashion & Clothing", icon: "👗", count: "25,000+" },
    { name: "Jewelry & Accessories", icon: "💍", count: "18,000+" },
    { name: "Home & Garden", icon: "🏠", count: "15,000+" },
    { name: "Beauty & Personal Care", icon: "💄", count: "12,000+" },
    { name: "Electronics", icon: "📱", count: "8,000+" },
    { name: "Art & Collectibles", icon: "🎨", count: "6,000+" },
  ];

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
                <div className="relative group">
                  <button className="text-purple-600 hover:text-purple-700 font-medium transition-colors flex items-center space-x-1">
                    <span>Shop</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <Link
                      to="/shop/jewelry"
                      className="block px-4 py-3 text-purple-600 hover:bg-purple-50 hover:text-purple-700 transition-colors"
                    >
                      💍 Jewelry
                    </Link>
                    <Link
                      to="/shop/clothing"
                      className="block px-4 py-3 text-purple-600 hover:bg-purple-50 hover:text-purple-700 transition-colors"
                    >
                      👗 Clothing
                    </Link>
                    <Link
                      to="/shop/beauty"
                      className="block px-4 py-3 text-purple-600 hover:bg-purple-50 hover:text-purple-700 transition-colors"
                    >
                      💄 Beauty
                    </Link>
                    <Link
                      to="/shop/shoes-accessories"
                      className="block px-4 py-3 text-purple-600 hover:bg-purple-50 hover:text-purple-700 transition-colors"
                    >
                      👜 Accessories
                    </Link>
                  </div>
                </div>
                <Link
                  to="/about"
                  className="text-purple-600 hover:text-purple-700 font-medium transition-colors"
                >
                  About
                </Link>
                <Link
                  to="/contact"
                  className="text-purple-600 hover:text-purple-700 font-medium transition-colors"
                >
                  Contact
                </Link>
                <Link
                  to="/sell-products"
                  className="text-purple-600 font-semibold border-b-2 border-purple-600 pb-1"
                >
                  💼 Sell Products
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

      {/* Hero Section */}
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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 text-lg">
                💼 Start Selling Today
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-purple-800 to-pink-800 bg-clip-text text-transparent">
                Turn Your Passion Into Profit
              </h1>
              <p className="text-xl text-purple-600 mb-8 leading-relaxed">
                Join thousands of successful sellers on Lilly's marketplace.
                Sell fashion, jewelry, home goods, and more to our global
                community of buyers.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link to="/admin/products">
                  <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-xl">
                    <Store className="mr-3 w-5 h-5" />
                    Start Selling Now
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  className="border-purple-600 text-purple-600 hover:bg-purple-50 px-8 py-4 rounded-xl font-semibold text-lg"
                  onClick={() =>
                    document
                      .getElementById("how-it-works")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Learn How It Works
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {stats.slice(0, 2).map((stat, index) => (
                  <div
                    key={index}
                    className="text-center p-4 bg-white/50 rounded-xl backdrop-blur-sm"
                  >
                    <div className="text-3xl mb-2">{stat.icon}</div>
                    <div className="text-2xl font-bold text-purple-600">
                      {stat.number}
                    </div>
                    <div className="text-purple-500 font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative mx-auto">
                {/* Main seller dashboard mockup */}
                <div className="bg-white rounded-2xl shadow-2xl p-6 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-purple-600">
                      Your Store Dashboard
                    </h3>
                    <Badge className="bg-green-100 text-green-600">Live</Badge>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                      <span className="font-medium">Monthly Revenue</span>
                      <span className="text-2xl font-bold text-green-600">
                        $3,247
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                      <span className="font-medium">Total Sales</span>
                      <span className="text-xl font-bold text-blue-600">
                        127
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-pink-50 rounded-lg">
                      <span className="font-medium">Active Listings</span>
                      <span className="text-xl font-bold text-pink-600">
                        43
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating product cards */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center text-3xl animate-bounce shadow-lg">
                  👗
                </div>
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-xl flex items-center justify-center text-3xl animate-pulse shadow-lg">
                  💍
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white/70 rounded-2xl backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-5xl mb-4">{stat.icon}</div>
                <div className="text-3xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-purple-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Why Sell With Lilly's?
            </h2>
            <p className="text-xl text-purple-600 max-w-3xl mx-auto">
              Join a platform designed to help you succeed with powerful tools,
              fair pricing, and a community that cares about your success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                className={`p-8 text-center hover:shadow-xl transition-all duration-500 border-0 cursor-pointer transform hover:-translate-y-2 bg-gradient-to-br ${benefit.color} text-white`}
              >
                <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <benefit.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-4">{benefit.title}</h3>
                <p className="opacity-90">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works"
        className="py-20 bg-gradient-to-br from-purple-100 to-pink-100"
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              How It Works
            </h2>
            <p className="text-xl text-purple-600">
              Get started in just 4 simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="text-center"
                onClick={() => setActiveStep(index)}
              >
                <div
                  className={`w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center transition-all cursor-pointer ${
                    activeStep === index
                      ? "bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-lg scale-110"
                      : "bg-white text-purple-600 shadow-md hover:shadow-lg"
                  }`}
                >
                  <step.icon className="w-8 h-8" />
                </div>
                <div className="text-lg font-bold text-purple-600 mb-2">
                  Step {index + 1}
                </div>
                <h3 className="text-xl font-bold mb-4 text-purple-800">
                  {step.title}
                </h3>
                <p className="text-purple-600">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/admin/products">
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-xl font-semibold text-lg">
                Get Started Now <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              What Can You Sell?
            </h2>
            <p className="text-xl text-purple-600">
              From fashion to home goods, we have categories for every seller
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <Card
                key={index}
                className="p-6 text-center hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm"
              >
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-purple-800">
                  {category.name}
                </h3>
                <p className="text-purple-600 font-medium">
                  {category.count} active listings
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Success Stories
            </h2>
            <p className="text-xl text-purple-600">
              See how our sellers are building successful businesses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="p-8 text-center shadow-xl border-0 bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-shadow"
              >
                <div className="text-4xl mb-4">{testimonial.avatar}</div>
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {testimonial.revenue}
                </div>
                <div className="text-sm text-purple-600 mb-4">
                  Revenue in 6 months
                </div>
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-purple-600 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <h4 className="font-semibold text-purple-800">
                  {testimonial.name}
                </h4>
                <p className="text-sm text-purple-600">
                  {testimonial.business}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-900 to-pink-900 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of successful sellers and turn your passion into
            profit. It's free to get started and you can be live in minutes!
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/admin/products">
              <Button className="bg-white text-purple-900 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold text-lg">
                <Store className="mr-3 w-5 h-5" />
                Start Selling Now
              </Button>
            </Link>
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-purple-900 px-8 py-4 rounded-xl font-semibold text-lg"
              onClick={() => window.open("/contact", "_blank")}
            >
              Have Questions? Contact Us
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
                  to="/about"
                  className="block text-lg font-medium text-purple-600 hover:text-purple-700 transition-colors"
                  onClick={() => setShowMobileMenu(false)}
                >
                  About
                </Link>
                <Link
                  to="/contact"
                  className="block text-lg font-medium text-purple-600 hover:text-purple-700 transition-colors"
                  onClick={() => setShowMobileMenu(false)}
                >
                  Contact
                </Link>
                <Link
                  to="/sell-products"
                  className="block text-lg font-medium text-purple-600 font-semibold border-b-2 border-purple-600 pb-1"
                  onClick={() => setShowMobileMenu(false)}
                >
                  💼 Sell Products
                </Link>
                <div className="border-t pt-6">
                  <h3 className="font-semibold text-purple-700 mb-4">Shop</h3>
                  <div className="space-y-3 ml-4">
                    <Link
                      to="/shop/jewelry"
                      className="block text-purple-600 hover:text-purple-700 transition-colors"
                      onClick={() => setShowMobileMenu(false)}
                    >
                      💍 Jewelry
                    </Link>
                    <Link
                      to="/shop/clothing"
                      className="block text-purple-600 hover:text-purple-700 transition-colors"
                      onClick={() => setShowMobileMenu(false)}
                    >
                      👗 Clothing
                    </Link>
                    <Link
                      to="/shop/beauty"
                      className="block text-purple-600 hover:text-purple-700 transition-colors"
                      onClick={() => setShowMobileMenu(false)}
                    >
                      💄 Beauty
                    </Link>
                    <Link
                      to="/shop/shoes-accessories"
                      className="block text-purple-600 hover:text-purple-700 transition-colors"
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

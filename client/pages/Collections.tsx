import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowLeft,
  Filter,
  Heart,
  Eye,
  Search,
  ShoppingBag,
  Menu,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Collections() {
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

      {/* Realistic Flower Decorations at Top */}
      <div className="fixed top-0 left-0 right-0 z-[60] pointer-events-none">
        <div className="relative h-40 overflow-hidden">
          {/* Left side - Pink roses isolated */}
          <div className="absolute top-2 left-4 opacity-70">
            <img
              src="https://images.pexels.com/photos/7291705/pexels-photo-7291705.jpeg"
              alt="Pink roses isolated"
              className="w-28 h-20 object-contain animate-pulse drop-shadow-lg"
              style={{
                filter: "brightness(1.3) contrast(1.5) saturate(1.2)",
                mixBlendMode: "multiply",
                backgroundColor: "transparent",
              }}
            />
          </div>

          {/* Center - Pink lilies isolated */}
          <div className="absolute top-1 left-1/2 transform -translate-x-1/2 opacity-75">
            <img
              src="https://images.pexels.com/photos/132466/pexels-photo-132466.jpeg"
              alt="Pink lilies isolated"
              className="w-24 h-28 object-contain animate-bounce drop-shadow-lg"
              style={{
                animationDelay: "1s",
                filter: "brightness(1.3) contrast(1.5) saturate(1.2)",
                mixBlendMode: "multiply",
                backgroundColor: "transparent",
              }}
            />
          </div>

          {/* Right side - Orange flowers isolated */}
          <div className="absolute top-2 right-4 opacity-70">
            <img
              src="https://images.pexels.com/photos/65589/flower-orange-bright-garden-flower-65589.jpeg"
              alt="Orange flowers isolated"
              className="w-28 h-20 object-contain animate-pulse drop-shadow-lg"
              style={{
                animationDelay: "2s",
                filter: "brightness(1.3) contrast(1.5) saturate(1.2)",
                mixBlendMode: "multiply",
                backgroundColor: "transparent",
              }}
            />
          </div>

          {/* Additional smaller decorative flowers */}
          <div className="absolute top-6 left-1/4 opacity-50">
            <img
              src="https://images.pexels.com/photos/7291705/pexels-photo-7291705.jpeg"
              alt="Pink roses accent"
              className="w-20 h-14 object-contain animate-bounce drop-shadow-md"
              style={{
                animationDelay: "0.5s",
                filter: "brightness(1.3) contrast(1.5) saturate(1.2)",
                mixBlendMode: "multiply",
                backgroundColor: "transparent",
              }}
            />
          </div>
          <div className="absolute top-4 right-1/4 opacity-55">
            <img
              src="https://images.pexels.com/photos/132466/pexels-photo-132466.jpeg"
              alt="Pink lilies accent"
              className="w-18 h-22 object-contain animate-pulse drop-shadow-md"
              style={{
                animationDelay: "1.5s",
                filter: "brightness(1.3) contrast(1.5) saturate(1.2)",
                mixBlendMode: "multiply",
                backgroundColor: "transparent",
              }}
            />
          </div>
        </div>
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
                <Link to="/collections" className="text-primary font-semibold">
                  COLLECTIONS
                </Link>
                <a
                  href="#about"
                  className="hover:text-primary transition-colors"
                >
                  ABOUT
                </a>
                <a
                  href="#atelier"
                  className="hover:text-primary transition-colors"
                >
                  ATELIER
                </a>
                <a
                  href="#contact"
                  className="hover:text-primary transition-colors"
                >
                  CONTACT
                </a>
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
              <Button size="sm" className="hidden lg:inline-flex">
                Book Consultation
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 mt-20">
        <div className="container mx-auto px-6">
          <div className="flex items-center mb-8">
            <Link to="/" className="mr-4">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to Home
              </Button>
            </Link>
          </div>

          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Our Collections
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Discover our carefully curated collections, each piece
              representing the pinnacle of craftsmanship and timeless elegance.
              From formal wear to casual luxury, find your perfect expression of
              style.
            </p>
          </div>

          <div className="flex justify-center mb-12">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                className="border-primary/30 hover:bg-primary/10"
              >
                <Filter className="mr-2 w-4 h-4" />
                Filter by Category
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Textured Elegance Collection */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-pink-50 to-rose-100">
              <div className="relative overflow-hidden">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2F9f9f5e0484a343fe810daef579fa8ac1?format=webp&width=800"
                  alt="Burgundy textured handbag"
                  className="w-full h-80 object-contain group-hover:scale-105 transition-transform duration-500 p-8"
                  style={{
                    filter: "brightness(1.2) contrast(1.3) saturate(1.1)",
                    mixBlendMode: "multiply",
                    backgroundColor: "transparent",
                  }}
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-pink-500 text-white">
                    👜 New Collection
                  </Badge>
                </div>
                <div className="absolute top-4 right-4 flex space-x-2">
                  <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold">Textured Elegance</h3>
                  <span className="text-lg font-bold text-pink-600">
                    From $1,850
                  </span>
                </div>
                <p className="text-gray-600 mb-4">
                  Sophisticated handbags featuring unique textures and premium
                  materials, designed for the modern woman who values both style
                  and functionality.
                </p>
                <div className="flex space-x-2 mb-4">
                  <Badge variant="outline">Handbags</Badge>
                  <Badge variant="outline">Luxury</Badge>
                  <Badge variant="outline">Textured</Badge>
                </div>
                <Button className="w-full bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700">
                  Explore Collection
                </Button>
              </CardContent>
            </Card>

            {/* Protective Luxury Collection */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-purple-50 to-violet-100">
              <div className="relative overflow-hidden">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2F98c9162090064a05a85343bf31be8930?format=webp&width=800"
                  alt="Blue evil eye protective bracelet"
                  className="w-full h-80 object-contain group-hover:scale-105 transition-transform duration-500 p-8"
                  style={{
                    filter: "brightness(1.2) contrast(1.3) saturate(1.1)",
                    mixBlendMode: "multiply",
                    backgroundColor: "transparent",
                  }}
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-purple-500 text-white">
                    ✨ Bestseller
                  </Badge>
                </div>
                <div className="absolute top-4 right-4 flex space-x-2">
                  <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold">Protective Luxury</h3>
                  <span className="text-lg font-bold text-purple-600">
                    From $890
                  </span>
                </div>
                <p className="text-gray-600 mb-4">
                  Exquisite protective jewelry featuring evil eye designs and
                  spiritual motifs, combining ancient wisdom with elegant luxury
                  craftsmanship.
                </p>
                <div className="flex space-x-2 mb-4">
                  <Badge variant="outline">Jewelry</Badge>
                  <Badge variant="outline">Protection</Badge>
                  <Badge variant="outline">Spiritual</Badge>
                </div>
                <Button className="w-full bg-gradient-to-r from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700">
                  Explore Collection
                </Button>
              </CardContent>
            </Card>

            {/* Silk & Lace Collection */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-rose-50 to-pink-100">
              <div className="relative overflow-hidden">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fad71e3b8a0b74bd7bdf9c6564286c0b8?format=webp&width=800"
                  alt="Pink luxury lingerie"
                  className="w-full h-80 object-contain group-hover:scale-105 transition-transform duration-500 p-8"
                  style={{
                    filter: "brightness(1.2) contrast(1.3) saturate(1.1)",
                    mixBlendMode: "multiply",
                    backgroundColor: "transparent",
                  }}
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-rose-500 text-white">💕 Intimate</Badge>
                </div>
                <div className="absolute top-4 right-4 flex space-x-2">
                  <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold">Silk & Lace</h3>
                  <span className="text-lg font-bold text-rose-600">
                    From $125
                  </span>
                </div>
                <p className="text-gray-600 mb-4">
                  Luxurious intimate apparel crafted from the finest silks and
                  delicate laces, designed for comfort, elegance, and feminine
                  confidence.
                </p>
                <div className="flex space-x-2 mb-4">
                  <Badge variant="outline">Lingerie</Badge>
                  <Badge variant="outline">Silk</Badge>
                  <Badge variant="outline">Luxury</Badge>
                </div>
                <Button className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700">
                  Explore Collection
                </Button>
              </CardContent>
            </Card>

            {/* Athletic Chic Collection */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-blue-50 to-indigo-100">
              <div className="relative overflow-hidden">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Ff3a40d7520804d348e817d35756fc207?format=webp&width=800"
                  alt="Blue patterned designer leggings"
                  className="w-full h-80 object-contain group-hover:scale-105 transition-transform duration-500 p-8"
                  style={{
                    filter: "brightness(1.2) contrast(1.3) saturate(1.1)",
                    mixBlendMode: "multiply",
                    backgroundColor: "transparent",
                  }}
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-indigo-500 text-white">🏃‍♀️ Active</Badge>
                </div>
                <div className="absolute top-4 right-4 flex space-x-2">
                  <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold">Athletic Chic</h3>
                  <span className="text-lg font-bold text-indigo-600">
                    From $285
                  </span>
                </div>
                <p className="text-gray-600 mb-4">
                  High-performance activewear with artistic patterns and premium
                  fabrics, bridging the gap between fitness and fashion.
                </p>
                <div className="flex space-x-2 mb-4">
                  <Badge variant="outline">Activewear</Badge>
                  <Badge variant="outline">Performance</Badge>
                  <Badge variant="outline">Artistic</Badge>
                </div>
                <Button className="w-full bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700">
                  Explore Collection
                </Button>
              </CardContent>
            </Card>

            {/* Gemstone Luxury Collection */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-teal-50 to-emerald-100">
              <div className="relative overflow-hidden">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2F30c05568e663495381159e3834a93778?format=webp&width=800"
                  alt="Gold and teal jewelry bracelet"
                  className="w-full h-80 object-contain group-hover:scale-105 transition-transform duration-500 p-8"
                  style={{
                    filter: "brightness(1.2) contrast(1.3) saturate(1.1)",
                    mixBlendMode: "multiply",
                    backgroundColor: "transparent",
                  }}
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-teal-500 text-white">💎 Precious</Badge>
                </div>
                <div className="absolute top-4 right-4 flex space-x-2">
                  <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold">Gemstone Luxury</h3>
                  <span className="text-lg font-bold text-teal-600">
                    From $1,200
                  </span>
                </div>
                <p className="text-gray-600 mb-4">
                  Exquisite jewelry featuring precious metals and stunning
                  gemstones, each piece carefully crafted to complement your
                  couture wardrobe.
                </p>
                <div className="flex space-x-2 mb-4">
                  <Badge variant="outline">Jewelry</Badge>
                  <Badge variant="outline">Gemstones</Badge>
                  <Badge variant="outline">Gold</Badge>
                </div>
                <Button className="w-full bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700">
                  Explore Collection
                </Button>
              </CardContent>
            </Card>

            {/* Clover Collection */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-amber-50 to-yellow-100">
              <div className="relative overflow-hidden">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2F58b088204c5941629cce86cf5b2878f9?format=webp&width=800"
                  alt="White gold clover necklace"
                  className="w-full h-80 object-contain group-hover:scale-105 transition-transform duration-500 p-8"
                  style={{
                    filter: "brightness(1.2) contrast(1.3) saturate(1.1)",
                    mixBlendMode: "multiply",
                    backgroundColor: "transparent",
                  }}
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-amber-500 text-white">🍀 Lucky</Badge>
                </div>
                <div className="absolute top-4 right-4 flex space-x-2">
                  <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold">Four Leaf Clover</h3>
                  <span className="text-lg font-bold text-amber-600">
                    From $650
                  </span>
                </div>
                <p className="text-gray-600 mb-4">
                  Elegant clover-inspired jewelry symbolizing luck and
                  prosperity, crafted in precious metals with meticulous
                  attention to detail.
                </p>
                <div className="flex space-x-2 mb-4">
                  <Badge variant="outline">Jewelry</Badge>
                  <Badge variant="outline">Clover</Badge>
                  <Badge variant="outline">Lucky</Badge>
                </div>
                <Button className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700">
                  Explore Collection
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-pink-100 via-purple-100 to-rose-100 relative overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            Need Something Unique?
          </h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Can't find exactly what you're looking for? Our bespoke design
            service creates one-of-a-kind pieces tailored specifically to your
            vision.
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 shadow-lg"
          >
            Start Custom Design
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-purple-900 to-pink-900 text-white">
        <div className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-pink-200 to-purple-200 bg-clip-text text-transparent">
                LILLY'S FASHION COUTURE
              </h3>
              <p className="text-lg opacity-90 mb-6 max-w-md">
                Creating timeless elegance through floral-inspired fashion,
                luxury jewelry, and exceptional craftsmanship since 1985.
              </p>
              <div className="flex space-x-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-pink-300/30 text-pink-200 hover:bg-pink-200 hover:text-purple-900"
                >
                  Follow Us
                </Button>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6 text-pink-200">
                Collections
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="opacity-75 hover:opacity-100 hover:text-pink-200 transition-all"
                  >
                    Textured Elegance
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="opacity-75 hover:opacity-100 hover:text-pink-200 transition-all"
                  >
                    Protective Luxury
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="opacity-75 hover:opacity-100 hover:text-pink-200 transition-all"
                  >
                    Silk & Lace
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="opacity-75 hover:opacity-100 hover:text-pink-200 transition-all"
                  >
                    Athletic Chic
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6 text-purple-200">
                Contact
              </h4>
              <ul className="space-y-3 opacity-75">
                <li>123 Blossom Boulevard</li>
                <li>New York, NY 10001</li>
                <li>+1 (555) 123-ROSE</li>
                <li>bloom@lillysfashion.com</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 mt-12 pt-8 text-center opacity-75">
            <p>
              &copy; 2024 Lilly's Fashion Couture. Where elegance blooms. All
              rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

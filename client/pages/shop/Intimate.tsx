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
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Intimate() {
  const products = [
    {
      id: 1,
      name: "Pink Luxury Lace Set",
      price: "$125",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fad71e3b8a0b74bd7bdf9c6564286c0b8?format=webp&width=800",
      description:
        "Luxurious pink lace lingerie set with delicate floral patterns and silk accents.",
      rating: 5,
      isNew: true,
    },
    {
      id: 2,
      name: "Silk Dreams Collection",
      price: "$180",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fad71e3b8a0b74bd7bdf9c6564286c0b8?format=webp&width=800",
      description:
        "Pure silk intimate set with hand-finished edges and premium craftsmanship.",
      rating: 5,
      isBestseller: true,
    },
    {
      id: 3,
      name: "Rose Petal Elegance",
      price: "$145",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fad71e3b8a0b74bd7bdf9c6564286c0b8?format=webp&width=800",
      description:
        "Romantic rose-inspired design with soft tulle and delicate embroidery.",
      rating: 4,
    },
    {
      id: 4,
      name: "Midnight Satin Set",
      price: "$160",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fad71e3b8a0b74bd7bdf9c6564286c0b8?format=webp&width=800",
      description: "Sophisticated black satin lingerie with gold trim details.",
      rating: 5,
    },
    {
      id: 5,
      name: "Ivory Lace Luxury",
      price: "$135",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fad71e3b8a0b74bd7bdf9c6564286c0b8?format=webp&width=800",
      description:
        "Classic ivory lace set with vintage-inspired details and comfort fit.",
      rating: 4,
    },
    {
      id: 6,
      name: "Blush Romance Set",
      price: "$155",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fad71e3b8a0b74bd7bdf9c6564286c0b8?format=webp&width=800",
      description:
        "Soft blush colored intimate wear with pearl button accents.",
      rating: 5,
    },
  ];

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
          <div className="absolute top-2 left-4 opacity-70">
            <img
              src="https://images.pexels.com/photos/7291705/pexels-photo-7291705.jpeg"
              alt="Pink roses isolated"
              className="w-28 h-20 object-contain animate-pulse drop-shadow-lg flower-decoration"
            />
          </div>
          <div className="absolute top-1 left-1/2 transform -translate-x-1/2 opacity-75">
            <img
              src="https://images.pexels.com/photos/132466/pexels-photo-132466.jpeg"
              alt="Pink lilies isolated"
              className="w-24 h-28 object-contain animate-bounce drop-shadow-lg flower-decoration"
              style={{ animationDelay: "1s" }}
            />
          </div>
          <div className="absolute top-2 right-4 opacity-70">
            <img
              src="https://images.pexels.com/photos/65589/flower-orange-bright-garden-flower-65589.jpeg"
              alt="Orange flowers isolated"
              className="w-28 h-20 object-contain animate-pulse drop-shadow-lg flower-decoration"
              style={{ animationDelay: "2s" }}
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
                <Link
                  to="/collections"
                  className="hover:text-primary transition-colors"
                >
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
      <section className="py-24 bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100 mt-20">
        <div className="container mx-auto px-6">
          <div className="flex items-center mb-8">
            <Link to="/collections" className="mr-4">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to Collections
              </Button>
            </Link>
          </div>

          <div className="text-center mb-12">
            <Badge className="mb-4 bg-rose-500 text-white text-lg px-6 py-2">
              💕 Intimate Collection
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
              Silk & Lace
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Luxurious intimate apparel crafted from the finest silks and
              delicate laces, designed for comfort, elegance, and feminine
              confidence. Each piece celebrates the beauty of intimate fashion
              with exquisite attention to detail.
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
                Filter by Size
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-primary/30 hover:bg-primary/10"
              >
                Sort by Style
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Card
                key={product.id}
                className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-rose-50 to-pink-100"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-80 object-contain group-hover:scale-105 transition-transform duration-500 p-8"
                    style={{
                      filter: "brightness(1.2) contrast(1.3) saturate(1.1)",
                      mixBlendMode: "multiply",
                      backgroundColor: "transparent",
                    }}
                  />
                  <div className="absolute top-4 left-4">
                    {product.isNew && (
                      <Badge className="bg-rose-500 text-white">✨ New</Badge>
                    )}
                    {product.isBestseller && (
                      <Badge className="bg-pink-500 text-white">
                        🏆 Bestseller
                      </Badge>
                    )}
                  </div>
                  <div className="absolute top-4 right-4 flex space-x-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      className="h-8 w-8 p-0"
                    >
                      <Heart className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="h-8 w-8 p-0"
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold">{product.name}</h3>
                    <span className="text-lg font-bold text-rose-600">
                      {product.price}
                    </span>
                  </div>
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < product.rating
                            ? "fill-current text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-sm text-gray-600">
                      ({product.rating}.0)
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <div className="flex space-x-2 mb-4">
                    <Badge variant="outline">Luxury</Badge>
                    <Badge variant="outline">Comfort Fit</Badge>
                  </div>
                  <div className="flex space-x-2">
                    <Button className="flex-1 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700">
                      Add to Cart
                    </Button>
                    <Button variant="outline" size="sm" className="px-3">
                      Size Guide
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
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
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-6 text-pink-200">
                Collections
              </h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/shop/handbags"
                    className="opacity-75 hover:opacity-100 hover:text-pink-200 transition-all"
                  >
                    Textured Elegance
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop/jewelry"
                    className="opacity-75 hover:opacity-100 hover:text-pink-200 transition-all"
                  >
                    Fine Jewelry
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop/intimate"
                    className="opacity-75 hover:opacity-100 hover:text-pink-200 transition-all"
                  >
                    Silk & Lace
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop/activewear"
                    className="opacity-75 hover:opacity-100 hover:text-pink-200 transition-all"
                  >
                    Athletic Chic
                  </Link>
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

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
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
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border/20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 fixed top-0 left-0 right-0 z-50">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-12">
              <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                LILLY'S
              </h1>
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

      {/* Floral Header Strip */}
      <section className="bg-gradient-to-r from-pink-50 via-purple-50 to-pink-50 py-6 mt-20">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center space-x-8 overflow-hidden">
            <div className="flex-shrink-0">
              <div
                className="w-16 h-16 rounded-full bg-cover bg-center border-2 border-pink-200"
                style={{
                  backgroundImage: `url(https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fe76507be9cdb40118fc21bfbbe7b74fe?format=webp&width=800)`,
                  backgroundPosition: "85% 25%",
                }}
                aria-label="Fresh pink roses"
              />
            </div>
            <div className="flex-shrink-0">
              <div
                className="w-16 h-16 rounded-full bg-cover bg-center border-2 border-purple-200"
                style={{
                  backgroundImage: `url(https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fe76507be9cdb40118fc21bfbbe7b74fe?format=webp&width=800)`,
                  backgroundPosition: "50% 50%",
                }}
                aria-label="Luxury jewelry"
              />
            </div>
            <div className="flex-shrink-0">
              <div
                className="w-16 h-16 rounded-full bg-cover bg-center border-2 border-pink-200"
                style={{
                  backgroundImage: `url(https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fe76507be9cdb40118fc21bfbbe7b74fe?format=webp&width=800)`,
                  backgroundPosition: "15% 25%",
                }}
                aria-label="Luxury handbag"
              />
            </div>
            <div className="flex-shrink-0 hidden md:block">
              <div
                className="w-16 h-16 rounded-full bg-cover bg-center border-2 border-purple-200"
                style={{
                  backgroundImage: `url(https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fe76507be9cdb40118fc21bfbbe7b74fe?format=webp&width=800)`,
                  backgroundPosition: "50% 25%",
                }}
                aria-label="Designer pants"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 relative overflow-hidden">
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <Badge
              variant="outline"
              className="mb-8 text-sm font-medium border-primary/30 bg-white/80 backdrop-blur"
            >
              <Sparkles className="w-4 h-4 mr-2 text-primary" />
              HAUTE COUTURE COLLECTION 2024
            </Badge>

            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-8 tracking-tight leading-none">
              <span className="block text-gray-800">LILLY'S</span>
              <span className="block bg-gradient-to-r from-primary via-purple-600 to-pink-500 bg-clip-text text-transparent">
                COUTURE
              </span>
            </h1>

            <p className="text-xl md:text-2xl mb-12 text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Where floral elegance meets exquisite jewelry. Experience bespoke
              fashion adorned with nature's beauty and luxurious details.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link to="/collections">
                <Button
                  size="lg"
                  className="text-lg px-8 py-6 bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-700 shadow-lg"
                >
                  Explore Collections
                  <ArrowRight className="ml-3 w-5 h-5" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-2 border-primary/30 hover:bg-primary/10 bg-white/80 backdrop-blur"
              >
                Book Private Fitting
              </Button>
            </div>
          </div>
        </div>

        {/* Floating Floral Elements */}
        <div className="absolute top-20 left-10 hidden xl:block opacity-60">
          <div
            className="w-24 h-24 rounded-full bg-cover bg-center animate-pulse"
            style={{
              backgroundImage: `url(https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fe76507be9cdb40118fc21bfbbe7b74fe?format=webp&width=800)`,
              backgroundPosition: "85% 25%",
            }}
          />
        </div>
        <div className="absolute top-1/3 right-16 hidden xl:block opacity-40">
          <div
            className="w-20 h-20 rounded-full bg-cover bg-center animate-bounce"
            style={{
              backgroundImage: `url(https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fe76507be9cdb40118fc21bfbbe7b74fe?format=webp&width=800)`,
              backgroundPosition: "50% 50%",
              animationDelay: "0.5s",
            }}
          />
        </div>
        <div className="absolute bottom-32 left-1/4 hidden xl:block opacity-50">
          <div
            className="w-16 h-16 rounded-full bg-cover bg-center animate-pulse"
            style={{
              backgroundImage: `url(https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fe76507be9cdb40118fc21bfbbe7b74fe?format=webp&width=800)`,
              backgroundPosition: "15% 25%",
              animationDelay: "1s",
            }}
          />
        </div>
        <div className="absolute bottom-20 right-1/3 hidden xl:block opacity-30">
          <div className="w-32 h-px bg-gradient-to-r from-primary via-purple-400 to-pink-400"></div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-gradient-to-br from-white via-pink-50 to-purple-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-800 to-purple-800 bg-clip-text text-transparent">
              Exceptional Craftsmanship
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Every piece tells a story of meticulous attention to detail,
              adorned with nature's beauty and luxurious accents
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="relative w-20 h-20 mx-auto mb-8 group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl opacity-20"></div>
                <div
                  className="w-full h-full rounded-2xl bg-cover bg-center border-2 border-pink-200"
                  style={{
                    backgroundImage: `url(https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fe76507be9cdb40118fc21bfbbe7b74fe?format=webp&width=800)`,
                    backgroundPosition: "85% 25%",
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Star className="w-8 h-8 text-white drop-shadow-lg" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">
                Floral Couture
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Uniquely crafted pieces inspired by nature's beauty, with
                delicate floral motifs and botanical elegance
              </p>
            </div>

            <div className="text-center group">
              <div className="relative w-20 h-20 mx-auto mb-8 group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl opacity-20"></div>
                <div
                  className="w-full h-full rounded-2xl bg-cover bg-center border-2 border-purple-200"
                  style={{
                    backgroundImage: `url(https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fe76507be9cdb40118fc21bfbbe7b74fe?format=webp&width=800)`,
                    backgroundPosition: "50% 50%",
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-white drop-shadow-lg" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">
                Jewelry Collection
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Exquisite jewelry pieces and accessories that complement your
                couture wardrobe with luxury and sophistication
              </p>
            </div>

            <div className="text-center group">
              <div className="relative w-20 h-20 mx-auto mb-8 group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl opacity-20"></div>
                <div
                  className="w-full h-full rounded-2xl bg-cover bg-center border-2 border-pink-200"
                  style={{
                    backgroundImage: `url(https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fe76507be9cdb40118fc21bfbbe7b74fe?format=webp&width=800)`,
                    backgroundPosition: "15% 25%",
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Award className="w-8 h-8 text-white drop-shadow-lg" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">
                Luxury Accessories
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Handcrafted accessories and bags that embody elegance, featuring
                premium materials and distinctive design details
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Signature Collections
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Discover our curated selection of floral-inspired pieces, luxury
              accessories, and timeless elegance that captures nature's beauty
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Garden Elegance */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-pink-50 to-rose-100 relative">
              <div className="p-8 h-96 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-4 right-4 opacity-30">
                  <div
                    className="w-20 h-20 rounded-full bg-cover bg-center"
                    style={{
                      backgroundImage: `url(https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fe76507be9cdb40118fc21bfbbe7b74fe?format=webp&width=800)`,
                      backgroundPosition: "85% 25%",
                    }}
                  />
                </div>
                <div>
                  <Badge className="mb-4 bg-pink-500 text-white border-none">
                    🌸 Garden Collection
                  </Badge>
                  <h3 className="text-3xl font-bold mb-4 text-gray-800">
                    Rose Garden
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Romantic pieces inspired by blooming roses, featuring
                    delicate florals and soft, feminine silhouettes that capture
                    spring's essence.
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-pink-600">
                    From $2,500
                  </span>
                  <Button
                    variant="outline"
                    className="group-hover:bg-pink-500 group-hover:text-white transition-colors border-pink-300"
                  >
                    View Collection
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>

            {/* Jewelry & Accessories */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-purple-50 to-violet-100 relative">
              <div className="p-8 h-96 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-4 right-4 opacity-30">
                  <div
                    className="w-20 h-20 rounded-full bg-cover bg-center"
                    style={{
                      backgroundImage: `url(https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fe76507be9cdb40118fc21bfbbe7b74fe?format=webp&width=800)`,
                      backgroundPosition: "50% 50%",
                    }}
                  />
                </div>
                <div>
                  <Badge className="mb-4 bg-purple-500 text-white border-none">
                    ✨ Jewelry Collection
                  </Badge>
                  <h3 className="text-3xl font-bold mb-4 text-gray-800">
                    Diamond Dreams
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Exquisite jewelry and accessories that complement your
                    wardrobe with sparkling elegance and timeless
                    sophistication.
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-purple-600">
                    From $1,200
                  </span>
                  <Button
                    variant="outline"
                    className="group-hover:bg-purple-500 group-hover:text-white transition-colors border-purple-300"
                  >
                    View Collection
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>

            {/* Luxury Handbags */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-rose-50 to-pink-100 relative">
              <div className="p-8 h-96 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-4 right-4 opacity-30">
                  <div
                    className="w-20 h-20 rounded-full bg-cover bg-center"
                    style={{
                      backgroundImage: `url(https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fe76507be9cdb40118fc21bfbbe7b74fe?format=webp&width=800)`,
                      backgroundPosition: "15% 25%",
                    }}
                  />
                </div>
                <div>
                  <Badge className="mb-4 bg-rose-500 text-white border-none">
                    👜 Luxury Bags
                  </Badge>
                  <h3 className="text-3xl font-bold mb-4 text-gray-800">
                    Couture Bags
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Handcrafted luxury handbags and accessories that embody
                    elegance, featuring premium materials and distinctive design
                    details.
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-rose-600">
                    From $850
                  </span>
                  <Button
                    variant="outline"
                    className="group-hover:bg-rose-500 group-hover:text-white transition-colors border-rose-300"
                  >
                    View Collection
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              What Our Clients Say
            </h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Experience the difference that true craftsmanship makes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-white/10 backdrop-blur border-white/20 text-white">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-current text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-lg mb-6 leading-relaxed">
                  "The attention to detail and quality of craftsmanship is
                  unparalleled. Every piece feels like a work of art."
                </p>
                <div>
                  <p className="font-semibold">Sarah Chen</p>
                  <p className="text-sm opacity-75">Executive Director</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur border-white/20 text-white">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-current text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-lg mb-6 leading-relaxed">
                  "Lilly's team understood my vision perfectly. The bespoke
                  service exceeded all my expectations."
                </p>
                <div>
                  <p className="font-semibold">Maria Rodriguez</p>
                  <p className="text-sm opacity-75">Fashion Designer</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur border-white/20 text-white">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-current text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-lg mb-6 leading-relaxed">
                  "Timeless elegance meets modern sophistication. I've never
                  felt more confident in my wardrobe."
                </p>
                <div>
                  <p className="font-semibold">James Mitchell</p>
                  <p className="text-sm opacity-75">CEO</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-pink-100 via-purple-100 to-rose-100 relative overflow-hidden">
        <div className="absolute top-10 left-10 opacity-20">
          <div
            className="w-32 h-32 rounded-full bg-cover bg-center"
            style={{
              backgroundImage: `url(https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fe76507be9cdb40118fc21bfbbe7b74fe?format=webp&width=800)`,
              backgroundPosition: "85% 25%",
            }}
          />
        </div>
        <div className="absolute bottom-10 right-10 opacity-20">
          <div
            className="w-24 h-24 rounded-full bg-cover bg-center"
            style={{
              backgroundImage: `url(https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fe76507be9cdb40118fc21bfbbe7b74fe?format=webp&width=800)`,
              backgroundPosition: "50% 50%",
            }}
          />
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            Ready to Bloom in Style?
          </h2>
          <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
            Schedule a private consultation with our expert stylists and
            discover the art of floral couture, luxury jewelry, and bespoke
            fashion.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 shadow-lg"
            >
              <Heart className="mr-3 w-5 h-5" />
              Book Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-2 border-purple-300 hover:bg-purple-50 bg-white/80 backdrop-blur"
            >
              View Lookbook
            </Button>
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
                    Rose Garden
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="opacity-75 hover:opacity-100 hover:text-pink-200 transition-all"
                  >
                    Jewelry & Accessories
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="opacity-75 hover:opacity-100 hover:text-pink-200 transition-all"
                  >
                    Luxury Handbags
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="opacity-75 hover:opacity-100 hover:text-pink-200 transition-all"
                  >
                    Floral Couture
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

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

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary/30 to-accent/20 pt-20">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <Badge
              variant="outline"
              className="mb-8 text-sm font-medium border-primary/20"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              HAUTE COUTURE COLLECTION 2024
            </Badge>

            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-8 tracking-tight leading-none">
              <span className="block">FASHION</span>
              <span className="block bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
                COUTURE
              </span>
            </h1>

            <p className="text-xl md:text-2xl mb-12 text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Where timeless sophistication meets contemporary artistry.
              Experience bespoke fashion crafted exclusively for the modern
              connoisseur.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link to="/collections">
                <Button
                  size="lg"
                  className="text-lg px-8 py-6 bg-primary hover:bg-primary/90"
                >
                  Explore Collections
                  <ArrowRight className="ml-3 w-5 h-5" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-2"
              >
                Book Private Fitting
              </Button>
            </div>
          </div>

          {/* Floating Elements */}
          <div className="absolute top-1/4 left-10 hidden xl:block">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          </div>
          <div className="absolute top-1/3 right-16 hidden xl:block">
            <div className="w-1 h-16 bg-gradient-to-b from-primary to-transparent"></div>
          </div>
          <div className="absolute bottom-1/4 left-1/4 hidden xl:block">
            <div className="w-32 h-px bg-gradient-to-r from-primary to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Exceptional Craftsmanship
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Every piece tells a story of meticulous attention to detail and
              uncompromising quality
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300">
                <Star className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Bespoke Design</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Uniquely crafted pieces tailored to your exact measurements,
                style preferences, and vision
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Personal Styling</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                One-on-one consultations with our expert stylists to curate your
                perfect wardrobe
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Premium Quality</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Finest materials sourced globally, ensuring each garment meets
                the highest standards
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Signature Collections
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover our curated selection of timeless pieces, each embodying
              elegance and sophistication
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Evening Elegance */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-background to-secondary/30">
              <div className="p-8 h-96 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full -translate-y-16 translate-x-16"></div>
                <div>
                  <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                    Evening Collection
                  </Badge>
                  <h3 className="text-3xl font-bold mb-4">Midnight Elegance</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Sophisticated evening gowns featuring intricate beadwork and
                    flowing silhouettes for unforgettable occasions.
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">From $2,500</span>
                  <Button
                    variant="outline"
                    className="group-hover:bg-primary group-hover:text-white transition-colors"
                  >
                    View Collection
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>

            {/* Business Attire */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-background to-secondary/30">
              <div className="p-8 h-96 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent/10 to-primary/10 rounded-full -translate-y-16 translate-x-16"></div>
                <div>
                  <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
                    Business Collection
                  </Badge>
                  <h3 className="text-3xl font-bold mb-4">Executive Power</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Precision-tailored suits and blazers crafted from premium
                    fabrics for the modern professional.
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">From $1,800</span>
                  <Button
                    variant="outline"
                    className="group-hover:bg-accent group-hover:text-white transition-colors"
                  >
                    View Collection
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>

            {/* Casual Luxury */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-background to-secondary/30">
              <div className="p-8 h-96 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-secondary/20 rounded-full -translate-y-16 translate-x-16"></div>
                <div>
                  <Badge className="mb-4 bg-secondary/50 text-primary border-secondary">
                    Casual Collection
                  </Badge>
                  <h3 className="text-3xl font-bold mb-4">Effortless Chic</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Relaxed yet refined pieces that bridge comfort and
                    sophistication for everyday luxury.
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">From $850</span>
                  <Button
                    variant="outline"
                    className="group-hover:bg-primary group-hover:text-white transition-colors"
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
      <section className="py-24 bg-gradient-to-br from-secondary/30 to-accent/20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Experience True Luxury?
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            Schedule a private consultation with our expert stylists and
            discover the art of bespoke fashion tailored exclusively for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="text-lg px-8 py-6">
              <Heart className="mr-3 w-5 h-5" />
              Book Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-2"
            >
              View Lookbook
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <h3 className="text-3xl font-bold mb-6">
                LILLY'S FASHION COUTURE
              </h3>
              <p className="text-lg opacity-90 mb-6 max-w-md">
                Creating timeless elegance through bespoke fashion and
                exceptional craftsmanship since 1985.
              </p>
              <div className="flex space-x-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-white/20 text-white hover:bg-white hover:text-primary"
                >
                  Follow Us
                </Button>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6">Collections</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="opacity-75 hover:opacity-100 transition-opacity"
                  >
                    Evening Wear
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="opacity-75 hover:opacity-100 transition-opacity"
                  >
                    Business Attire
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="opacity-75 hover:opacity-100 transition-opacity"
                  >
                    Casual Luxury
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="opacity-75 hover:opacity-100 transition-opacity"
                  >
                    Accessories
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6">Contact</h4>
              <ul className="space-y-3 opacity-75">
                <li>123 Fashion Avenue</li>
                <li>New York, NY 10001</li>
                <li>+1 (555) 123-4567</li>
                <li>hello@lillysfashion.com</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 mt-12 pt-8 text-center opacity-75">
            <p>&copy; 2024 Lilly's Fashion Couture. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

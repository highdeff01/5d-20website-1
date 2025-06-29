import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Star, Sparkles, Users, Award, Heart } from "lucide-react";
import { Link } from "react-router-dom";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <h1 className="text-2xl font-bold tracking-tight">
                Lilly's Fashion Couture
              </h1>
              <div className="hidden md:flex items-center space-x-6 text-sm">
                <Link
                  to="/collections"
                  className="hover:text-primary transition-colors"
                >
                  Collections
                </Link>
                <a
                  href="#about"
                  className="hover:text-primary transition-colors"
                >
                  About
                </a>
                <a
                  href="#atelier"
                  className="hover:text-primary transition-colors"
                >
                  Atelier
                </a>
                <a
                  href="#contact"
                  className="hover:text-primary transition-colors"
                >
                  Contact
                </a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
              <Button size="sm">Book Consultation</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Featured Products Header */}
      <section className="bg-black py-8">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            <div className="text-center">
              <div
                className="w-32 h-32 mx-auto rounded-lg bg-cover bg-center"
                style={{
                  backgroundImage: `url(https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fe76507be9cdb40118fc21bfbbe7b74fe?format=webp&width=800)`,
                  backgroundPosition: "15% 25%",
                }}
                role="img"
                aria-label="Luxury burgundy handbag"
              />
            </div>
            <div className="text-center">
              <div
                className="w-32 h-32 mx-auto rounded-lg bg-cover bg-center"
                style={{
                  backgroundImage: `url(https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fe76507be9cdb40118fc21bfbbe7b74fe?format=webp&width=800)`,
                  backgroundPosition: "50% 25%",
                }}
                role="img"
                aria-label="Designer burgundy pants"
              />
            </div>
            <div className="text-center">
              <div
                className="w-32 h-32 mx-auto rounded-lg bg-cover bg-center"
                style={{
                  backgroundImage: `url(https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fe76507be9cdb40118fc21bfbbe7b74fe?format=webp&width=800)`,
                  backgroundPosition: "50% 50%",
                }}
                role="img"
                aria-label="Luxury jewelry and accessories"
              />
            </div>
            <div className="text-center">
              <div
                className="w-32 h-32 mx-auto rounded-lg bg-cover bg-center"
                style={{
                  backgroundImage: `url(https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fe76507be9cdb40118fc21bfbbe7b74fe?format=webp&width=800)`,
                  backgroundPosition: "85% 25%",
                }}
                role="img"
                aria-label="Fresh pink roses"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `url(https://cdn.builder.io/api/v1/image/assets%2F05b041be32d34efbb1e61aac38222b43%2Fe76507be9cdb40118fc21bfbbe7b74fe?format=webp&width=800)`,
              backgroundPosition: "50% 75%",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center h-full">
          <div className="text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              WELCOME TO
              <br />
              LILLY'S
              <br />
              FASHION
              <br />
              <span className="text-amber-300">COUTURE</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl leading-relaxed">
              Discover the epitome of elegance and sophistication with our
              exclusive haute couture collection. Each piece is meticulously
              crafted to perfection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/collections">
                <Button
                  size="lg"
                  className="bg-amber-300 text-black hover:bg-amber-400 font-semibold"
                >
                  Explore Collections
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-black"
              >
                Book Consultation
              </Button>
            </div>
          </div>
          <div className="hidden lg:block"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Bespoke Design</h3>
              <p className="text-muted-foreground">
                Every piece is uniquely crafted to your measurements and style
                preferences
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Personal Stylist</h3>
              <p className="text-muted-foreground">
                Work one-on-one with our expert stylists for the perfect look
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Premium Quality</h3>
              <p className="text-muted-foreground">
                Finest fabrics and materials sourced from renowned fashion
                houses
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Collections Preview */}
      <section id="collections" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Latest Collections</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover our curated selection of exquisite pieces, each telling a
              unique story of craftsmanship and elegance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/32713508/pexels-photo-32713508.jpeg"
                  alt="Evening wear collection"
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge>Evening Wear</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">
                  Midnight Elegance
                </h3>
                <p className="text-muted-foreground mb-4">
                  Sophisticated evening gowns with intricate beadwork and
                  flowing silhouettes
                </p>
                <Button variant="outline" className="w-full">
                  View Collection
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>

            <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/6764993/pexels-photo-6764993.jpeg"
                  alt="Tailored suits collection"
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge>Tailored</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">Executive Power</h3>
                <p className="text-muted-foreground mb-4">
                  Precision-tailored suits and blazers for the modern
                  professional
                </p>
                <Button variant="outline" className="w-full">
                  View Collection
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>

            <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/32764121/pexels-photo-32764121.jpeg"
                  alt="Casual luxury collection"
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge>Casual Luxury</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">Effortless Chic</h3>
                <p className="text-muted-foreground mb-4">
                  Relaxed yet refined pieces for everyday sophistication
                </p>
                <Button variant="outline" className="w-full">
                  View Collection
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Create Your Perfect Look?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Schedule a private consultation with our expert stylists and
            experience the art of bespoke fashion
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              <Heart className="mr-2 w-5 h-5" />
              Book Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary"
            >
              View Lookbook
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary/30 border-t border-border">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">
                Lilly's Fashion Couture
              </h3>
              <p className="text-muted-foreground text-sm">
                Creating timeless elegance through bespoke fashion and
                exceptional craftsmanship since 1985.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Collections</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Evening Wear
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Business Attire
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Casual Luxury
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Accessories
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Personal Styling
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Bespoke Design
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Alterations
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Wardrobe Consultation
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>123 Fashion Avenue</li>
                <li>New York, NY 10001</li>
                <li>+1 (555) 123-4567</li>
                <li>hello@lillysfashion.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Lilly's Fashion Couture. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

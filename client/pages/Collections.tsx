import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Filter, Heart, Eye } from "lucide-react";
import { Link } from "react-router-dom";

export default function Collections() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <Link to="/" className="text-2xl font-bold tracking-tight">
                Lilly's Fashion Couture
              </Link>
              <div className="hidden md:flex items-center space-x-6 text-sm">
                <Link to="/collections" className="text-primary font-medium">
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

      {/* Hero Section */}
      <section className="py-20 bg-secondary/30">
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
            <h1 className="text-5xl font-bold mb-6">Our Collections</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover our carefully curated collections, each piece
              representing the pinnacle of craftsmanship and timeless elegance.
              From formal wear to casual luxury, find your perfect expression of
              style.
            </p>
          </div>

          <div className="flex justify-center mb-12">
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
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
            {/* Evening Wear Collection */}
            <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/32713508/pexels-photo-32713508.jpeg"
                  alt="Midnight Elegance Evening Collection"
                  className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-black/80 text-white">
                    New Collection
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
                  <h3 className="text-xl font-semibold">Midnight Elegance</h3>
                  <span className="text-lg font-bold">From $2,500</span>
                </div>
                <p className="text-muted-foreground mb-4">
                  Exquisite evening gowns featuring hand-sewn beadwork,
                  luxurious silk fabrics, and dramatic silhouettes perfect for
                  galas and special occasions.
                </p>
                <div className="flex space-x-2 mb-4">
                  <Badge variant="outline">Evening Wear</Badge>
                  <Badge variant="outline">Formal</Badge>
                  <Badge variant="outline">Beadwork</Badge>
                </div>
                <Button className="w-full">Explore Collection</Button>
              </CardContent>
            </Card>

            {/* Executive Power Collection */}
            <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/6764993/pexels-photo-6764993.jpeg"
                  alt="Executive Power Business Collection"
                  className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary text-primary-foreground">
                    Bestseller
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
                  <h3 className="text-xl font-semibold">Executive Power</h3>
                  <span className="text-lg font-bold">From $1,800</span>
                </div>
                <p className="text-muted-foreground mb-4">
                  Precision-tailored suits and blazers crafted from premium wool
                  and silk blends, designed for the modern professional who
                  demands excellence.
                </p>
                <div className="flex space-x-2 mb-4">
                  <Badge variant="outline">Business</Badge>
                  <Badge variant="outline">Tailored</Badge>
                  <Badge variant="outline">Premium</Badge>
                </div>
                <Button className="w-full">Explore Collection</Button>
              </CardContent>
            </Card>

            {/* Effortless Chic Collection */}
            <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/32764121/pexels-photo-32764121.jpeg"
                  alt="Effortless Chic Casual Collection"
                  className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-accent text-accent-foreground">
                    Limited Edition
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
                  <h3 className="text-xl font-semibold">Effortless Chic</h3>
                  <span className="text-lg font-bold">From $850</span>
                </div>
                <p className="text-muted-foreground mb-4">
                  Relaxed yet refined pieces that bridge the gap between comfort
                  and sophistication, perfect for everyday luxury and weekend
                  elegance.
                </p>
                <div className="flex space-x-2 mb-4">
                  <Badge variant="outline">Casual</Badge>
                  <Badge variant="outline">Comfort</Badge>
                  <Badge variant="outline">Versatile</Badge>
                </div>
                <Button className="w-full">Explore Collection</Button>
              </CardContent>
            </Card>

            {/* Placeholder Collections */}
            <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <div className="w-full h-96 bg-muted flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-2xl font-semibold text-muted-foreground mb-2">
                      Bridal Couture
                    </p>
                    <p className="text-sm text-muted-foreground">Coming Soon</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold">Bridal Dreams</h3>
                  <span className="text-lg font-bold">From $5,000</span>
                </div>
                <p className="text-muted-foreground mb-4">
                  Bespoke wedding gowns and bridal accessories designed to make
                  your special day unforgettable.
                </p>
                <div className="flex space-x-2 mb-4">
                  <Badge variant="outline">Bridal</Badge>
                  <Badge variant="outline">Bespoke</Badge>
                  <Badge variant="outline">Luxury</Badge>
                </div>
                <Button className="w-full" variant="outline">
                  Notify Me
                </Button>
              </CardContent>
            </Card>

            <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <div className="w-full h-96 bg-muted flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-2xl font-semibold text-muted-foreground mb-2">
                      Accessories
                    </p>
                    <p className="text-sm text-muted-foreground">Coming Soon</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold">
                    Signature Accessories
                  </h3>
                  <span className="text-lg font-bold">From $300</span>
                </div>
                <p className="text-muted-foreground mb-4">
                  Handcrafted jewelry, handbags, and accessories to complement
                  your couture wardrobe.
                </p>
                <div className="flex space-x-2 mb-4">
                  <Badge variant="outline">Accessories</Badge>
                  <Badge variant="outline">Handcrafted</Badge>
                  <Badge variant="outline">Luxury</Badge>
                </div>
                <Button className="w-full" variant="outline">
                  Notify Me
                </Button>
              </CardContent>
            </Card>

            <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <div className="w-full h-96 bg-muted flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-2xl font-semibold text-muted-foreground mb-2">
                      Men's Collection
                    </p>
                    <p className="text-sm text-muted-foreground">Coming Soon</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold">Gentleman's Choice</h3>
                  <span className="text-lg font-bold">From $2,200</span>
                </div>
                <p className="text-muted-foreground mb-4">
                  Sophisticated menswear featuring classic tailoring with
                  contemporary touches.
                </p>
                <div className="flex space-x-2 mb-4">
                  <Badge variant="outline">Men's</Badge>
                  <Badge variant="outline">Tailored</Badge>
                  <Badge variant="outline">Classic</Badge>
                </div>
                <Button className="w-full" variant="outline">
                  Notify Me
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Need Something Unique?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Can't find exactly what you're looking for? Our bespoke design
            service creates one-of-a-kind pieces tailored specifically to your
            vision.
          </p>
          <Button size="lg" variant="secondary">
            Start Custom Design
          </Button>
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

import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowLeft,
  Heart,
  Star,
  Sparkles,
  Award,
  Shield,
  Users,
  Target,
  Gem,
  Shirt,
  Home,
  Palette,
  Crown,
  Leaf,
} from "lucide-react";

export default function AboutUs() {
  const productCategories = [
    {
      icon: Shirt,
      title: "Fashion & Clothing",
      items: [
        "High-quality dresses",
        "Male & female clothing",
        "Underwear",
        "Ties",
      ],
      color: "from-pink-500 to-purple-600",
    },
    {
      icon: Gem,
      title: "Jewelry & Accessories",
      items: ["Premium jewelry", "Tote bags", "Combs", "Fashion accessories"],
      color: "from-purple-500 to-indigo-600",
    },
    {
      icon: Palette,
      title: "Beauty & Cosmetics",
      items: ["Eyelashes", "Makeup puffs", "Body cream", "Cologne"],
      color: "from-pink-500 to-rose-600",
    },
    {
      icon: Home,
      title: "Personal Care",
      items: ["Premium soaps", "Deodorants", "Body care", "Lip masks"],
      color: "from-blue-500 to-cyan-600",
    },
  ];

  const values = [
    {
      icon: Crown,
      title: "Affordable Elegance",
      description:
        "High-end quality at prices that won't break the bank. Luxury should be accessible to everyone.",
    },
    {
      icon: Shield,
      title: "Premium Quality",
      description:
        "Long-lasting materials with mate finishes, real latex and cotton. Quality you can see and feel.",
    },
    {
      icon: Heart,
      title: "Confidence Boost",
      description:
        "Our products are designed to elevate your confidence and help you shine in every situation.",
    },
    {
      icon: Leaf,
      title: "Natural Materials",
      description:
        "We use real, natural-looking materials that stand the test of time and look authentic.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100">
      {/* Floating Flowers Background */}
      <div className="fixed inset-0 pointer-events-none z-10">
        <div className="lily-fall lily-1">🌹</div>
        <div className="lily-fall lily-2">🌺</div>
        <div className="lily-fall lily-3">🌻</div>
        <div className="lily-fall lily-4">🌷</div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 bg-pink-50/80 backdrop-blur-md border-b border-pink-200/30">
        <div className="container mx-auto px-6 py-4">
          <Link
            to="/"
            className="flex items-center space-x-2 text-gray-600 hover:text-pink-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Home</span>
          </Link>
        </div>
      </nav>

      <div className="relative z-20">
        {/* Hero Section */}
        <section className="py-20 text-center">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                About Lilly's Fashion Couture
              </h1>
              <div className="text-2xl md:text-3xl font-semibold mb-8 text-gray-800">
                Affordable Elegance for Every Lifestyle,
                <br />
                <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  Shine with Confidence!
                </span>
              </div>
              <p className="text-xl text-gray-700 leading-relaxed">
                Lilly's represents the peacefulness of enjoying life without
                worrying about the depressing aspects of life. We offer quality
                items that remove the stress of everyday experiences by boosting
                your confidence and appearance to escalate above the current
                situation and into a new life of prosperity, wealth, and peace
                of mind. Similar to your favorite blanket!
              </p>
            </div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="py-16 bg-pink-50/60 backdrop-blur-sm">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">
                    Our Mission
                  </h2>
                  <div className="space-y-4 text-lg text-gray-700">
                    <p>
                      We sell high-quality fashion clothes and jewelry at
                      affordable prices, plus we have cosmetics under our own
                      brand that targets mainly suburban lifestyle.
                    </p>
                    <p>
                      Our clothes are high quality - they are long-lasting and
                      made from top materials. You can clearly see the mate
                      finishes and polishes. The latex and cotton are real and
                      natural looking.
                    </p>
                    <p>
                      Most of our items you can find in high-end stores only.
                      However, we sell for really affordable prices and still
                      maintain the quality image in our brands.
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <Card className="bg-gradient-to-br from-pink-500 to-purple-600 text-white p-8 shadow-2xl">
                    <CardContent className="p-0">
                      <div className="flex items-center mb-6">
                        <Target className="w-12 h-12 mr-4" />
                        <h3 className="text-2xl font-bold">Our Goal</h3>
                      </div>
                      <p className="text-lg leading-relaxed">
                        We want to expand our business online and make sales
                        while producing recurring customers. We want our
                        customers to be satisfied to the fullest and push out
                        our brand by being vibrant and radiant in our apparel.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Categories */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Over 100+ Premium Products
              </h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                From fashion and jewelry to cosmetics and personal care, we
                offer everything you need to look and feel your best.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {productCategories.map((category, index) => {
                const IconComponent = category.icon;
                return (
                  <Card
                    key={index}
                    className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-white"
                  >
                    <CardContent className="p-6">
                      <div
                        className={`w-16 h-16 rounded-full bg-gradient-to-r ${category.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                      >
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold mb-4 text-gray-800">
                        {category.title}
                      </h3>
                      <ul className="space-y-2">
                        {category.items.map((item, itemIndex) => (
                          <li
                            key={itemIndex}
                            className="flex items-center text-gray-600"
                          >
                            <span className="w-2 h-2 bg-pink-400 rounded-full mr-3"></span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-pink-50/60 backdrop-blur-sm">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
                What We Stand For
              </h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                Our core values guide everything we do, from product selection
                to customer service.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <Card
                    key={index}
                    className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80"
                  >
                    <CardContent className="p-8">
                      <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold mb-4 text-gray-800">
                        {value.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Quality Promise */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <Card className="bg-gradient-to-br from-pink-500 to-purple-600 text-white p-12 shadow-2xl">
                <CardContent className="p-0">
                  <Award className="w-16 h-16 mx-auto mb-6" />
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Our Quality Promise
                  </h2>
                  <div className="text-lg leading-relaxed space-y-4">
                    <p>
                      Every item in our collection meets the highest standards
                      of quality and craftsmanship. We believe that luxury
                      shouldn't be reserved for the few.
                    </p>
                    <p>
                      Our products feature real materials, authentic finishes,
                      and attention to detail that you'll typically find only in
                      high-end boutiques - but at prices that make sense for
                      your lifestyle.
                    </p>
                  </div>
                  <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <Badge className="bg-white/20 text-white text-lg px-4 py-2">
                      Premium Materials
                    </Badge>
                    <Badge className="bg-white/20 text-white text-lg px-4 py-2">
                      Affordable Prices
                    </Badge>
                    <Badge className="bg-white/20 text-white text-lg px-4 py-2">
                      Long-lasting Quality
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 text-center">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Ready to Transform Your Style?
              </h2>
              <p className="text-xl text-gray-700 mb-8">
                Join thousands of satisfied customers who have discovered the
                perfect blend of quality, style, and affordability.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/collections">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-4 text-lg"
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    Shop Our Collections
                  </Button>
                </Link>
                <Link to="/#contact">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-pink-300 text-pink-600 hover:bg-pink-50 px-8 py-4 text-lg"
                  >
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  Heart,
  Star,
  Instagram,
  Facebook,
  Youtube,
  CheckCircle,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    }, 3000);
  };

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
                Get in Touch
              </h1>
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                We'd love to hear from you! Whether you have a question about
                our products, need styling advice, or want to share feedback,
                we're here to help.
              </p>
              <Badge className="bg-gradient-to-r from-pink-500 to-purple-600 text-white text-lg px-6 py-2">
                <Heart className="w-4 h-4 mr-2" />
                Customer Care Available 24/7
              </Badge>
            </div>
          </div>
        </section>

        {/* Contact Information Cards */}
        <section className="py-16 bg-pink-50/60 backdrop-blur-sm">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <Card className="text-center border-0 shadow-xl hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-pink-50 to-purple-50">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Phone className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-gray-800">
                    Call Us
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Speak directly with our fashion experts
                  </p>
                  <p className="font-semibold text-pink-600 text-lg">
                    +1 (555) 123-ROSE
                  </p>
                  <Button className="mt-4 bg-pink-500 hover:bg-pink-600">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </Button>
                </CardContent>
              </Card>

              <Card className="text-center border-0 shadow-xl hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-purple-50 to-pink-50">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Mail className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-gray-800">
                    Email Us
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Get a response within 2 hours
                  </p>
                  <p className="font-semibold text-purple-600 text-lg">
                    bloom@lillysfashion.com
                  </p>
                  <Button
                    variant="outline"
                    className="mt-4 border-purple-300 text-purple-600 hover:bg-purple-50"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Send Email
                  </Button>
                </CardContent>
              </Card>

              <Card className="text-center border-0 shadow-xl hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-blue-50 to-cyan-50">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <MapPin className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-gray-800">
                    Visit Store
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Experience our collections in person
                  </p>
                  <p className="font-semibold text-blue-600 text-lg">
                    123 Blossom Boulevard
                  </p>
                  <p className="text-gray-600">New York, NY 10001</p>
                  <Button
                    variant="outline"
                    className="mt-4 border-blue-300 text-blue-600 hover:bg-blue-50"
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    Get Directions
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  Send Us a Message
                </h2>
                <p className="text-xl text-gray-700">
                  Fill out the form below and we'll get back to you as soon as
                  possible!
                </p>
              </div>

              <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm">
                <CardContent className="p-8 md:p-12">
                  {isSubmitted ? (
                    <div className="text-center py-12">
                      <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
                      <h3 className="text-2xl font-bold text-green-600 mb-4">
                        Message Sent Successfully!
                      </h3>
                      <p className="text-gray-600 text-lg">
                        Thank you for reaching out! We'll get back to you within
                        24 hours.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Full Name *
                          </label>
                          <Input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            placeholder="Your full name"
                            className="w-full p-4 border-2 border-pink-200 focus:border-pink-500 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Email Address *
                          </label>
                          <Input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            placeholder="your.email@example.com"
                            className="w-full p-4 border-2 border-pink-200 focus:border-pink-500 rounded-lg"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Phone Number
                          </label>
                          <Input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+1 (555) 123-4567"
                            className="w-full p-4 border-2 border-pink-200 focus:border-pink-500 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Subject *
                          </label>
                          <Input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleInputChange}
                            required
                            placeholder="What's this about?"
                            className="w-full p-4 border-2 border-pink-200 focus:border-pink-500 rounded-lg"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Message *
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                          rows={6}
                          placeholder="Tell us how we can help you..."
                          className="w-full p-4 border-2 border-pink-200 focus:border-pink-500 rounded-lg resize-none"
                        />
                      </div>

                      <div className="text-center">
                        <Button
                          type="submit"
                          size="lg"
                          className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-12 py-4 text-lg"
                        >
                          <Send className="w-5 h-5 mr-2" />
                          Send Message
                        </Button>
                      </div>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Business Hours & Social Media */}
        <section className="py-16 bg-pink-50/60 backdrop-blur-sm">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12">
              <Card className="border-0 shadow-xl">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <Clock className="w-8 h-8 text-pink-600 mr-4" />
                    <h3 className="text-2xl font-bold text-gray-800">
                      Business Hours
                    </h3>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="font-medium">Monday - Friday</span>
                      <span className="text-gray-600">9:00 AM - 8:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Saturday</span>
                      <span className="text-gray-600">10:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Sunday</span>
                      <span className="text-gray-600">12:00 PM - 5:00 PM</span>
                    </div>
                    <div className="mt-6 p-4 bg-pink-50 rounded-lg">
                      <p className="text-pink-700 font-medium">
                        <Star className="w-4 h-4 inline mr-2" />
                        Extended hours during holiday seasons!
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-xl">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <MessageCircle className="w-8 h-8 text-purple-600 mr-4" />
                    <h3 className="text-2xl font-bold text-gray-800">
                      Follow Us
                    </h3>
                  </div>
                  <p className="text-gray-600 mb-6">
                    Stay connected for the latest collections, styling tips, and
                    exclusive offers!
                  </p>
                  <div className="flex space-x-4">
                    <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                      <Instagram className="w-5 h-5 mr-2" />
                      Instagram
                    </Button>
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Facebook className="w-5 h-5 mr-2" />
                      Facebook
                    </Button>
                    <Button className="bg-red-500 hover:bg-red-600">
                      <Youtube className="w-5 h-5 mr-2" />
                      YouTube
                    </Button>
                  </div>
                  <div className="mt-6 p-4 bg-purple-50 rounded-lg">
                    <p className="text-purple-700 font-medium">
                      <Heart className="w-4 h-4 inline mr-2" />
                      Follow us for styling inspiration and get 10% off your
                      first order!
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

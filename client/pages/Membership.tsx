import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  Upload,
  TrendingUp,
  Users,
  DollarSign,
  Package,
  Eye,
  Heart,
  Star,
  Crown,
  Zap,
  Shield,
  Gift,
  Target,
  BarChart3,
  Calendar,
  Filter,
  Search,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Linkedin,
  Share2,
  Bell,
  Settings,
  Download,
  RefreshCw,
  Smartphone,
  Plus,
  Minus,
  Check,
  AlertCircle,
  Info,
  Send,
} from "lucide-react";
import { Link } from "react-router-dom";
import ShoppingCart from "@/components/ShoppingCart";
import { useShoppingCart } from "@/hooks/useShoppingCart";
import SignupModal from "@/components/SignupModal";

interface Member {
  id: string;
  name: string;
  email: string;
  tier: "basic" | "premium" | "enterprise";
  joinDate: string;
  totalSales: number;
  totalProducts: number;
  followers: number;
  rating: number;
  avatar: string;
}

interface SalesData {
  id: string;
  productName: string;
  customerName: string;
  amount: number;
  date: string;
  status: "completed" | "pending" | "shipped";
}

interface Customer {
  id: string;
  name: string;
  email: string;
  totalPurchases: number;
  lastPurchase: string;
  favoriteCategories: string[];
  viewedItems: string[];
  purchasedItems: string[];
}

interface Supplier {
  id: string;
  name: string;
  category: string;
  products: {
    outgoing: number;
    pending: number;
    alternate: number;
  };
  rating: number;
  lastContact: string;
  status: "active" | "inactive" | "pending";
}

export default function Membership() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedPeriod, setSelectedPeriod] = useState("month");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [showMessaging, setShowMessaging] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    null,
  );
  const [refreshData, setRefreshData] = useState(0);

  const { cartItems, updateQuantity, removeItem, handleCheckout } =
    useShoppingCart();

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  // Real-time data refresh
  useEffect(() => {
    const interval = setInterval(() => {
      setRefreshData((prev) => prev + 1);
    }, 30000); // Refresh every 30 seconds

    return () => clearInterval(interval);
  }, []);

  // Functions for quick actions
  const handleViewAnalytics = () => {
    setActiveTab("sales");
  };

  const handleSendOffers = () => {
    setShowMessaging(true);
  };

  const handleNotifications = () => {
    alert("Notifications: You have 3 new messages and 2 pending orders!");
  };

  const handleMessageCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
    setShowMessaging(true);
  };

  const sendMessage = (message: string) => {
    console.log(`Sending message to ${selectedCustomer?.name}: ${message}`);
    // In real app, this would call an API
    alert(`Message sent to ${selectedCustomer?.name}: "${message}"`);
    setShowMessaging(false);
  };

  // Dynamic data that updates with sales
  const getCurrentMonthSales = () => {
    const currentMonth = new Date().getMonth();
    return salesData
      .filter((sale) => new Date(sale.date).getMonth() === currentMonth)
      .reduce((sum, sale) => sum + sale.amount, 0);
  };

  const memberData: Member = {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    tier: "premium",
    joinDate: "2024-01-15",
    totalSales:
      salesData.reduce((sum, sale) => sum + sale.amount, 0) +
      refreshData * 127.5, // Simulates new sales
    totalProducts: 87 + Math.floor(refreshData / 2), // Simulates new products
    followers: 1250 + refreshData * 3, // Simulates growing followers
    rating: 4.8,
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b647?ixlib=rb-4.0.3&w=150&h=150&fit=crop&crop=face",
  };

  const salesData: SalesData[] = [
    {
      id: "1",
      productName: "Diamond Ring",
      customerName: "Emily Chen",
      amount: 299.99,
      date: "2024-01-20",
      status: "completed",
    },
    {
      id: "2",
      productName: "Silk Dress",
      customerName: "Maria Garcia",
      amount: 89.99,
      date: "2024-01-19",
      status: "shipped",
    },
    {
      id: "3",
      productName: "Leather Bag",
      customerName: "Jessica Smith",
      amount: 159.99,
      date: "2024-01-18",
      status: "pending",
    },
    {
      id: "4",
      productName: "Pearl Necklace",
      customerName: "Anna Wilson",
      amount: 199.99,
      date: "2024-01-17",
      status: "completed",
    },
    {
      id: "5",
      productName: "Designer Watch",
      customerName: "Lisa Brown",
      amount: 449.99,
      date: "2024-01-16",
      status: "completed",
    },
  ];

  const customers: Customer[] = [
    {
      id: "1",
      name: "Emily Chen",
      email: "emily.chen@email.com",
      totalPurchases: 3,
      lastPurchase: "2024-01-20",
      favoriteCategories: ["Jewelry", "Accessories"],
      viewedItems: ["Diamond Ring", "Pearl Earrings", "Gold Bracelet"],
      purchasedItems: ["Diamond Ring", "Silver Necklace", "Ruby Ring"],
    },
    {
      id: "2",
      name: "Maria Garcia",
      email: "maria.garcia@email.com",
      totalPurchases: 5,
      lastPurchase: "2024-01-19",
      favoriteCategories: ["Clothing", "Beauty"],
      viewedItems: ["Silk Dress", "Summer Blouse", "Evening Gown"],
      purchasedItems: [
        "Silk Dress",
        "Casual Top",
        "Designer Jeans",
        "Sunglasses",
        "Lipstick Set",
      ],
    },
  ];

  const suppliers: Supplier[] = [
    {
      id: "1",
      name: "Luxury Gems Co.",
      category: "Jewelry",
      products: { outgoing: 15, pending: 8, alternate: 3 },
      rating: 4.9,
      lastContact: "2024-01-18",
      status: "active",
    },
    {
      id: "2",
      name: "Fashion Forward Ltd.",
      category: "Clothing",
      products: { outgoing: 22, pending: 12, alternate: 7 },
      rating: 4.7,
      lastContact: "2024-01-17",
      status: "active",
    },
    {
      id: "3",
      name: "Beauty Essentials Inc.",
      category: "Beauty",
      products: { outgoing: 8, pending: 5, alternate: 2 },
      rating: 4.6,
      lastContact: "2024-01-15",
      status: "pending",
    },
  ];

  const membershipTiers = [
    {
      name: "Basic",
      price: "Free",
      features: ["Up to 10 products", "Basic analytics", "Community support"],
      color: "from-gray-500 to-gray-600",
    },
    {
      name: "Premium",
      price: "$29/month",
      features: [
        "Up to 100 products",
        "Advanced analytics",
        "Priority support",
        "Custom branding",
      ],
      color: "from-purple-500 to-pink-500",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "$99/month",
      features: [
        "Unlimited products",
        "Full analytics suite",
        "Dedicated support",
        "API access",
        "Supplier management",
      ],
      color: "from-blue-500 to-indigo-500",
    },
  ];

  const socialPlatforms = [
    {
      name: "Instagram",
      icon: Instagram,
      followers: "12.5K",
      color: "text-pink-600",
    },
    {
      name: "Facebook",
      icon: Facebook,
      followers: "8.3K",
      color: "text-blue-600",
    },
    {
      name: "Twitter",
      icon: Twitter,
      followers: "5.2K",
      color: "text-sky-500",
    },
    {
      name: "YouTube",
      icon: Youtube,
      followers: "2.1K",
      color: "text-red-600",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      followers: "1.8K",
      color: "text-blue-700",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500";
      case "shipped":
        return "bg-blue-500";
      case "pending":
        return "bg-yellow-500";
      case "active":
        return "bg-green-500";
      case "inactive":
        return "bg-gray-500";
      default:
        return "bg-gray-500";
    }
  };

  const filteredSales = salesData.filter(
    (sale) =>
      sale.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sale.customerName.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-pink-50 to-purple-100 relative overflow-hidden">
      {/* Background Image Overlay */}
      <div
        className="fixed inset-0 opacity-5 z-0"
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
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 sm:space-x-12">
              <Link to="/" className="flex items-center space-x-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-sm sm:text-lg">
                    L
                  </span>
                </div>
                <h1 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-purple-800 to-pink-800 bg-clip-text text-transparent">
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
                <Link
                  to="/sell-products"
                  className="text-purple-600 hover:text-purple-700 font-medium transition-colors"
                >
                  Sell Products
                </Link>
                <span className="text-purple-600 font-semibold border-b-2 border-purple-600 pb-1">
                  👑 Membership
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2 sm:space-x-4">
              <Link to="/mobile-app">
                <Button
                  variant="ghost"
                  size="sm"
                  className="hover:bg-purple-100 flex items-center space-x-1 sm:space-x-2"
                  title="Mobile App"
                >
                  <Smartphone className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
                  <span className="hidden sm:inline text-purple-600 font-medium">
                    App
                  </span>
                </Button>
              </Link>

              <Button
                onClick={() =>
                  window.open(
                    "https://lillys-fashion-couture.myshopify.com",
                    "_blank",
                  )
                }
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-2 sm:px-4 py-2 rounded-lg font-semibold shadow-lg text-sm"
              >
                🛒 <span className="hidden sm:inline">Shopify</span>
              </Button>

              <div className="hidden sm:block">
                <ShoppingCart
                  cartItems={cartItems}
                  onUpdateQuantity={updateQuantity}
                  onRemoveItem={removeItem}
                  onCheckout={handleCheckout}
                />
              </div>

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

      {/* Main Content */}
      <section className="pt-24 sm:pt-32 pb-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center mb-6 sm:mb-8">
            <Link to="/">
              <Button variant="ghost" className="mr-4">
                <ArrowLeft className="mr-2 w-4 h-4" />
                <span className="hidden sm:inline">Back to Home</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
          </div>

          {/* Member Profile Header */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/20 mb-8">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between space-y-6 lg:space-y-0">
              <div className="flex items-center space-x-6">
                <img
                  src={memberData.avatar}
                  alt={memberData.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-purple-200 shadow-lg"
                />
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                      {memberData.name}
                    </h1>
                    <Badge
                      className={`bg-gradient-to-r ${memberData.tier === "premium" ? "from-purple-500 to-pink-500" : "from-gray-500 to-gray-600"} text-white`}
                    >
                      <Crown className="w-4 h-4 mr-1" />
                      {memberData.tier.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-gray-600 mb-2">{memberData.email}</p>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="flex items-center text-yellow-600">
                      <Star className="w-4 h-4 mr-1 fill-current" />
                      {memberData.rating}
                    </span>
                    <span className="flex items-center text-blue-600">
                      <Users className="w-4 h-4 mr-1" />
                      {memberData.followers.toLocaleString()} followers
                    </span>
                    <span className="text-gray-500">
                      Joined{" "}
                      {new Date(memberData.joinDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200">
                  <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-green-600">
                    ${memberData.totalSales.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">Total Sales</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200">
                  <Package className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-purple-600">
                    {memberData.totalProducts}
                  </div>
                  <div className="text-sm text-gray-600">Products</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200 col-span-2 lg:col-span-1">
                  <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-blue-600">+23%</div>
                  <div className="text-sm text-gray-600">Growth</div>
                </div>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-2 shadow-lg border border-white/20 mb-8">
            <div className="flex flex-wrap gap-2">
              {[
                { id: "dashboard", label: "Dashboard", icon: BarChart3 },
                { id: "sales", label: "Sales", icon: DollarSign },
                { id: "customers", label: "Customers", icon: Users },
                { id: "suppliers", label: "Suppliers", icon: Package },
                { id: "social", label: "Social", icon: Share2 },
                { id: "plans", label: "Plans", icon: Crown },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <Button
                    key={tab.id}
                    variant={activeTab === tab.id ? "default" : "ghost"}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 min-w-fit ${
                      activeTab === tab.id
                        ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                        : "text-purple-600 hover:bg-purple-50"
                    }`}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden">{tab.label.slice(0, 4)}</span>
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Tab Content */}
          <div className="space-y-8">
            {/* Dashboard Tab */}
            {activeTab === "dashboard" && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Recent Sales Chart */}
                  <Card className="shadow-xl bg-white/90 backdrop-blur-sm border-0">
                    <CardHeader>
                      <CardTitle className="flex items-center text-purple-600">
                        <TrendingUp className="w-5 h-5 mr-2" />
                        Sales Overview
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">
                            This Month
                          </span>
                          <span className="text-2xl font-bold text-green-600">
                            $
                            {(
                              getCurrentMonthSales() +
                              refreshData * 127.5
                            ).toLocaleString("en-US", {
                              minimumFractionDigits: 0,
                              maximumFractionDigits: 0,
                            })}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full"
                            style={{ width: "68%" }}
                          ></div>
                        </div>
                        <div className="grid grid-cols-3 gap-4 pt-4">
                          <div className="text-center">
                            <div className="text-lg font-bold text-blue-600">
                              12
                            </div>
                            <div className="text-xs text-gray-600">Orders</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-purple-600">
                              $270
                            </div>
                            <div className="text-xs text-gray-600">
                              Avg Order
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-pink-600">
                              4.8
                            </div>
                            <div className="text-xs text-gray-600">Rating</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quick Actions */}
                  <Card className="shadow-xl bg-white/90 backdrop-blur-sm border-0">
                    <CardHeader>
                      <CardTitle className="flex items-center text-purple-600">
                        <Zap className="w-5 h-5 mr-2" />
                        Quick Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4">
                        <Link to="/admin/products">
                          <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
                            <Upload className="w-4 h-4 mr-2" />
                            Upload Product
                          </Button>
                        </Link>
                        <Button
                          onClick={handleViewAnalytics}
                          variant="outline"
                          className="w-full border-blue-300 text-blue-600 hover:bg-blue-50"
                        >
                          <BarChart3 className="w-4 h-4 mr-2" />
                          View Analytics
                        </Button>
                        <Button
                          onClick={handleSendOffers}
                          variant="outline"
                          className="w-full border-green-300 text-green-600 hover:bg-green-50"
                        >
                          <Gift className="w-4 h-4 mr-2" />
                          Send Offers
                        </Button>
                        <Button
                          onClick={handleNotifications}
                          variant="outline"
                          className="w-full border-orange-300 text-orange-600 hover:bg-orange-50"
                        >
                          <Bell className="w-4 h-4 mr-2" />
                          Notifications
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Activity */}
                <Card className="shadow-xl bg-white/90 backdrop-blur-sm border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center text-purple-600">
                      <Calendar className="w-5 h-5 mr-2" />
                      Recent Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {salesData.slice(0, 3).map((sale) => (
                        <div
                          key={sale.id}
                          className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                        >
                          <div className="flex items-center space-x-4">
                            <div
                              className={`w-3 h-3 rounded-full ${getStatusColor(sale.status)}`}
                            ></div>
                            <div>
                              <div className="font-medium">
                                {sale.productName}
                              </div>
                              <div className="text-sm text-gray-600">
                                to {sale.customerName}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-green-600">
                              ${sale.amount}
                            </div>
                            <div className="text-sm text-gray-600">
                              {new Date(sale.date).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Sales Tab */}
            {activeTab === "sales" && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <h2 className="text-2xl font-bold text-gray-800">
                    Sales Management
                  </h2>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        placeholder="Search sales..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 w-full sm:w-64"
                      />
                    </div>
                    <Select
                      value={selectedPeriod}
                      onValueChange={setSelectedPeriod}
                    >
                      <SelectTrigger className="w-full sm:w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="week">This Week</SelectItem>
                        <SelectItem value="month">This Month</SelectItem>
                        <SelectItem value="year">This Year</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-green-600 font-medium">
                            Total Sales
                          </p>
                          <p className="text-3xl font-bold text-green-700">
                            $
                            {salesData
                              .reduce((sum, sale) => sum + sale.amount, 0)
                              .toFixed(2)}
                          </p>
                        </div>
                        <DollarSign className="w-12 h-12 text-green-600" />
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-blue-600 font-medium">
                            Total Orders
                          </p>
                          <p className="text-3xl font-bold text-blue-700">
                            {salesData.length}
                          </p>
                        </div>
                        <Package className="w-12 h-12 text-blue-600" />
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-purple-600 font-medium">
                            Avg Order
                          </p>
                          <p className="text-3xl font-bold text-purple-700">
                            $
                            {(
                              salesData.reduce(
                                (sum, sale) => sum + sale.amount,
                                0,
                              ) / salesData.length
                            ).toFixed(2)}
                          </p>
                        </div>
                        <TrendingUp className="w-12 h-12 text-purple-600" />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="shadow-xl bg-white/90 backdrop-blur-sm border-0">
                  <CardHeader>
                    <CardTitle>Sales History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <div className="space-y-4">
                        {filteredSales.map((sale) => (
                          <div
                            key={sale.id}
                            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                          >
                            <div className="flex items-center space-x-4">
                              <Badge
                                className={`${getStatusColor(sale.status)} text-white`}
                              >
                                {sale.status}
                              </Badge>
                              <div>
                                <div className="font-medium">
                                  {sale.productName}
                                </div>
                                <div className="text-sm text-gray-600">
                                  Customer: {sale.customerName}
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-bold text-green-600">
                                ${sale.amount}
                              </div>
                              <div className="text-sm text-gray-600">
                                {new Date(sale.date).toLocaleDateString()}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Customers Tab */}
            {activeTab === "customers" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-800">
                    Customer Base
                  </h2>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search customers..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 w-64"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {filteredCustomers.map((customer) => (
                    <Card
                      key={customer.id}
                      className="shadow-xl bg-white/90 backdrop-blur-sm border-0"
                    >
                      <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                          <div>
                            <div className="text-lg font-bold">
                              {customer.name}
                            </div>
                            <div className="text-sm text-gray-600">
                              {customer.email}
                            </div>
                          </div>
                          <Badge className="bg-blue-100 text-blue-600">
                            {customer.totalPurchases} purchases
                          </Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <div className="text-sm font-medium text-gray-700 mb-2">
                              Favorite Categories
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {customer.favoriteCategories.map((category) => (
                                <Badge
                                  key={category}
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {category}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div>
                            <div className="text-sm font-medium text-gray-700 mb-2">
                              Recently Viewed
                            </div>
                            <div className="text-sm text-gray-600">
                              {customer.viewedItems.slice(0, 3).join(", ")}
                            </div>
                          </div>

                          <div>
                            <div className="text-sm font-medium text-gray-700 mb-2">
                              Purchase History
                            </div>
                            <div className="text-sm text-gray-600">
                              {customer.purchasedItems.slice(0, 3).join(", ")}
                            </div>
                          </div>

                          <div className="flex space-x-2 pt-4">
                            <Button
                              onClick={() => handleMessageCustomer(customer)}
                              size="sm"
                              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white"
                            >
                              <Bell className="w-4 h-4 mr-2" />
                              Message
                            </Button>
                            <Button
                              size="sm"
                              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                            >
                              <Gift className="w-4 h-4 mr-2" />
                              Send Offer
                            </Button>
                            <Button size="sm" variant="outline">
                              <Eye className="w-4 h-4 mr-2" />
                              View Profile
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Suppliers Tab */}
            {activeTab === "suppliers" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-800">
                    Supplier Management
                  </h2>
                  <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Supplier
                  </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {suppliers.map((supplier) => (
                    <Card
                      key={supplier.id}
                      className="shadow-xl bg-white/90 backdrop-blur-sm border-0"
                    >
                      <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                          <div>
                            <div className="text-lg font-bold">
                              {supplier.name}
                            </div>
                            <div className="text-sm text-gray-600">
                              {supplier.category}
                            </div>
                          </div>
                          <Badge
                            className={`${getStatusColor(supplier.status)} text-white`}
                          >
                            {supplier.status}
                          </Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">
                              Rating
                            </span>
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                              <span className="font-medium">
                                {supplier.rating}
                              </span>
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-4 text-center">
                            <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                              <div className="text-lg font-bold text-green-600">
                                {supplier.products.outgoing}
                              </div>
                              <div className="text-xs text-gray-600">
                                Outgoing
                              </div>
                            </div>
                            <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                              <div className="text-lg font-bold text-yellow-600">
                                {supplier.products.pending}
                              </div>
                              <div className="text-xs text-gray-600">
                                Pending
                              </div>
                            </div>
                            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                              <div className="text-lg font-bold text-blue-600">
                                {supplier.products.alternate}
                              </div>
                              <div className="text-xs text-gray-600">
                                Alternate
                              </div>
                            </div>
                          </div>

                          <div className="text-sm text-gray-600">
                            Last contact:{" "}
                            {new Date(
                              supplier.lastContact,
                            ).toLocaleDateString()}
                          </div>

                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
                            >
                              <Settings className="w-4 h-4 mr-2" />
                              Manage
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="flex-1"
                            >
                              <RefreshCw className="w-4 h-4 mr-2" />
                              Sync
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Social Tab */}
            {activeTab === "social" && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    Social Media Hub
                  </h2>
                  <p className="text-gray-600">
                    Connect with your audience and grow your following
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {socialPlatforms.map((platform) => {
                    const Icon = platform.icon;
                    return (
                      <Card
                        key={platform.name}
                        className="shadow-xl bg-white/90 backdrop-blur-sm border-0 hover:shadow-2xl transition-shadow"
                      >
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-3">
                              <Icon className={`w-8 h-8 ${platform.color}`} />
                              <div>
                                <div className="font-bold text-gray-800">
                                  {platform.name}
                                </div>
                                <div className="text-sm text-gray-600">
                                  {platform.followers} followers
                                </div>
                              </div>
                            </div>
                            <Button
                              size="sm"
                              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                            >
                              Follow
                            </Button>
                          </div>

                          <div className="space-y-3">
                            <div className="bg-gray-50 p-3 rounded-lg">
                              <div className="text-sm font-medium text-gray-700">
                                Engagement Rate
                              </div>
                              <div className="text-2xl font-bold text-green-600">
                                4.2%
                              </div>
                            </div>

                            <Button variant="outline" className="w-full">
                              <Share2 className="w-4 h-4 mr-2" />
                              Share Products
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>

                <Card className="shadow-xl bg-white/90 backdrop-blur-sm border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2 text-purple-600" />
                      Social Media Analytics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                        <Eye className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-blue-600">
                          24.5K
                        </div>
                        <div className="text-sm text-gray-600">Total Reach</div>
                      </div>
                      <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
                        <Heart className="w-8 h-8 text-green-600 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-green-600">
                          1.8K
                        </div>
                        <div className="text-sm text-gray-600">Likes</div>
                      </div>
                      <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl">
                        <Share2 className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-purple-600">
                          524
                        </div>
                        <div className="text-sm text-gray-600">Shares</div>
                      </div>
                      <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl">
                        <Users className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-orange-600">
                          +12%
                        </div>
                        <div className="text-sm text-gray-600">Growth</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Plans Tab */}
            {activeTab === "plans" && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    Membership Plans
                  </h2>
                  <p className="text-gray-600">
                    Choose the perfect plan for your business needs
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {membershipTiers.map((tier) => (
                    <Card
                      key={tier.name}
                      className={`shadow-xl bg-white/90 backdrop-blur-sm border-0 relative ${tier.popular ? "ring-2 ring-purple-500" : ""}`}
                    >
                      {tier.popular && (
                        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                          <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-1">
                            Most Popular
                          </Badge>
                        </div>
                      )}
                      <CardHeader className="text-center">
                        <CardTitle className="text-2xl font-bold">
                          {tier.name}
                        </CardTitle>
                        <div
                          className={`text-3xl font-bold bg-gradient-to-r ${tier.color} bg-clip-text text-transparent`}
                        >
                          {tier.price}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {tier.features.map((feature, index) => (
                            <div
                              key={index}
                              className="flex items-center space-x-3"
                            >
                              <Check className="w-5 h-5 text-green-600" />
                              <span className="text-gray-700">{feature}</span>
                            </div>
                          ))}

                          <Button
                            className={`w-full mt-6 ${
                              tier.name === memberData.tier
                                ? "bg-gray-400 cursor-not-allowed"
                                : `bg-gradient-to-r ${tier.color} hover:opacity-90`
                            } text-white`}
                            disabled={
                              tier.name.toLowerCase() === memberData.tier
                            }
                          >
                            {tier.name.toLowerCase() === memberData.tier
                              ? "Current Plan"
                              : "Upgrade Now"}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Card className="shadow-xl bg-white/90 backdrop-blur-sm border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Info className="w-5 h-5 mr-2 text-blue-600" />
                      Plan Comparison
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3">Feature</th>
                            <th className="text-center py-3">Basic</th>
                            <th className="text-center py-3">Premium</th>
                            <th className="text-center py-3">Enterprise</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b">
                            <td className="py-3">Product Uploads</td>
                            <td className="text-center py-3">10</td>
                            <td className="text-center py-3">100</td>
                            <td className="text-center py-3">Unlimited</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-3">Analytics</td>
                            <td className="text-center py-3">Basic</td>
                            <td className="text-center py-3">Advanced</td>
                            <td className="text-center py-3">Full Suite</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-3">Support</td>
                            <td className="text-center py-3">Community</td>
                            <td className="text-center py-3">Priority</td>
                            <td className="text-center py-3">Dedicated</td>
                          </tr>
                          <tr>
                            <td className="py-3">API Access</td>
                            <td className="text-center py-3">❌</td>
                            <td className="text-center py-3">���</td>
                            <td className="text-center py-3">✅</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Messaging Modal */}
      {showMessaging && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowMessaging(false)}
          />
          <Card className="relative w-full max-w-lg mx-4 shadow-2xl border-0 max-h-[80vh] overflow-y-auto">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-t-lg">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl font-bold">
                  {selectedCustomer
                    ? `Message ${selectedCustomer.name}`
                    : "Send Offers to Customers"}
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowMessaging(false)}
                  className="text-white hover:bg-white/20"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
              {selectedCustomer && (
                <p className="text-blue-100 text-sm">
                  {selectedCustomer.email} • {selectedCustomer.totalPurchases}{" "}
                  purchases
                </p>
              )}
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              {selectedCustomer && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <h4 className="font-semibold text-blue-800 mb-2">
                    Customer Interests
                  </h4>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {selectedCustomer.favoriteCategories.map((category) => (
                      <Badge
                        key={category}
                        variant="outline"
                        className="text-xs"
                      >
                        {category}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-sm text-blue-700">
                    Recently viewed:{" "}
                    {selectedCustomer.viewedItems.slice(0, 2).join(", ")}
                  </p>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <Label htmlFor="messageSubject">Subject</Label>
                  <Input
                    id="messageSubject"
                    placeholder={
                      selectedCustomer
                        ? "Personal message..."
                        : "Special offer subject..."
                    }
                    className="border-blue-200 focus:border-blue-400"
                  />
                </div>

                <div>
                  <Label htmlFor="messageContent">Message</Label>
                  <Textarea
                    id="messageContent"
                    placeholder={
                      selectedCustomer
                        ? `Hi ${selectedCustomer.name}, I wanted to reach out because...`
                        : "Describe your offer or promotion..."
                    }
                    className="border-blue-200 focus:border-blue-400 min-h-[120px]"
                    rows={5}
                  />
                </div>

                {!selectedCustomer && (
                  <div>
                    <Label htmlFor="targetCustomers">Target Customers</Label>
                    <Select>
                      <SelectTrigger className="border-blue-200 focus:border-blue-400">
                        <SelectValue placeholder="Select customer group" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Customers</SelectItem>
                        <SelectItem value="frequent">
                          Frequent Buyers
                        </SelectItem>
                        <SelectItem value="jewelry">Jewelry Lovers</SelectItem>
                        <SelectItem value="clothing">
                          Clothing Enthusiasts
                        </SelectItem>
                        <SelectItem value="inactive">
                          Inactive Customers
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <Button
                    onClick={() => setShowMessaging(false)}
                    variant="outline"
                    className="border-blue-300 text-blue-600 hover:bg-blue-50"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() =>
                      sendMessage(
                        document.getElementById("messageContent")?.value || "",
                      )
                    }
                    className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowMobileMenu(false)}
          />
          <div className="fixed inset-y-0 right-0 max-w-sm w-full bg-white shadow-2xl overflow-y-auto">
            <div className="p-6 min-h-full">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold">Menu</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowMobileMenu(false)}
                >
                  <X className="w-6 h-6" />
                </Button>
              </div>
              <nav className="space-y-6">
                <Link
                  to="/"
                  className="block text-lg font-medium text-gray-800 hover:text-purple-600 transition-colors"
                  onClick={() => setShowMobileMenu(false)}
                >
                  Home
                </Link>
                <Link
                  to="/collections"
                  className="block text-lg font-medium text-gray-800 hover:text-purple-600 transition-colors"
                  onClick={() => setShowMobileMenu(false)}
                >
                  Collections
                </Link>
                <Link
                  to="/about"
                  className="block text-lg font-medium text-gray-800 hover:text-purple-600 transition-colors"
                  onClick={() => setShowMobileMenu(false)}
                >
                  About
                </Link>
                <Link
                  to="/contact"
                  className="block text-lg font-medium text-gray-800 hover:text-purple-600 transition-colors"
                  onClick={() => setShowMobileMenu(false)}
                >
                  Contact
                </Link>
                <span className="block text-lg font-medium text-purple-600 hover:text-purple-700 transition-colors border-b-2 border-purple-600 pb-1">
                  👑 Membership (Active)
                </span>
                <Link
                  to="/mobile-app"
                  className="block text-lg font-medium text-purple-600 hover:text-purple-700 transition-colors"
                  onClick={() => setShowMobileMenu(false)}
                >
                  📱 Mobile App
                </Link>
                <Button
                  onClick={() => {
                    setShowMobileMenu(false);
                    setShowSignupModal(true);
                  }}
                  variant="outline"
                  className="w-full border-purple-300 text-purple-600 hover:bg-purple-50 text-lg font-medium"
                >
                  ✨ Sign Up & Start Earning
                </Button>
                <div className="space-y-3 py-4 border border-purple-200 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50">
                  <h3 className="font-bold text-purple-800 text-center mb-3">
                    🚀 Quick Actions
                  </h3>
                  <Link
                    to="/sell-products"
                    className="block text-lg font-medium bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-4 rounded-xl text-center shadow-lg mx-2"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    💼 Start Selling
                  </Link>
                  <Link
                    to="/admin/products"
                    className="block text-lg font-medium bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-4 rounded-xl text-center shadow-lg mx-2"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    📦 Upload Products
                  </Link>
                </div>
                <div className="border-t pt-6">
                  <h3 className="font-semibold text-gray-800 mb-4">
                    Shop Categories
                  </h3>
                  <div className="space-y-3">
                    <Link
                      to="/shop/jewelry"
                      className="block text-gray-600 hover:text-purple-600 transition-colors"
                      onClick={() => setShowMobileMenu(false)}
                    >
                      💍 Jewelry
                    </Link>
                    <Link
                      to="/shop/clothing"
                      className="block text-gray-600 hover:text-purple-600 transition-colors"
                      onClick={() => setShowMobileMenu(false)}
                    >
                      👗 Clothing
                    </Link>
                    <Link
                      to="/shop/beauty"
                      className="block text-gray-600 hover:text-purple-600 transition-colors"
                      onClick={() => setShowMobileMenu(false)}
                    >
                      💄 Beauty
                    </Link>
                    <Link
                      to="/shop/shoes-accessories"
                      className="block text-gray-600 hover:text-purple-600 transition-colors"
                      onClick={() => setShowMobileMenu(false)}
                    >
                      👜 Accessories
                    </Link>
                  </div>
                </div>
                <div className="border-t pt-6">
                  <Button
                    onClick={() => {
                      setShowMobileMenu(false);
                      window.open(
                        "https://lillys-fashion-couture.myshopify.com",
                        "_blank",
                      );
                    }}
                    className="w-full bg-green-600 hover:bg-green-700 text-white mb-4"
                  >
                    🛒 Shopify Store
                  </Button>
                  <Link
                    to="/admin/products"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    <Button
                      variant="outline"
                      className="w-full border-purple-300 text-purple-600 hover:bg-purple-50"
                    >
                      ⬆️ Upload Products
                    </Button>
                  </Link>
                </div>
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* Signup Modal */}
      {showSignupModal && (
        <SignupModal
          isOpen={showSignupModal}
          onClose={() => setShowSignupModal(false)}
        />
      )}
    </div>
  );
}

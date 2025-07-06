import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowLeft,
  Upload,
  TrendingUp,
  Users,
  DollarSign,
  Crown,
  Zap,
  BarChart3,
  Gift,
  Bell,
  Menu,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import ShoppingCart from "@/components/ShoppingCart";
import { useShoppingCart } from "@/hooks/useShoppingCart";

export default function MembershipWorking() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");

  const { cartItems, updateQuantity, removeItem, handleCheckout } =
    useShoppingCart();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const memberData = {
    name: "Sarah Johnson",
    email: "sarah@example.com",
    tier: "premium",
    totalSales: 15420.5,
    totalProducts: 87,
    followers: 1250,
    rating: 4.8,
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b647?ixlib=rb-4.0.3&w=150&h=150&fit=crop&crop=face",
  };

  const salesData = [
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
  ];

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "sales", label: "Sales", icon: TrendingUp },
    { id: "customers", label: "Customers", icon: Users },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-pink-50 to-purple-100 relative overflow-hidden">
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
                <span className="text-purple-600 font-semibold border-b-2 border-purple-600 pb-1">
                  👑 Membership
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2 sm:space-x-4">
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
                    <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                      <Crown className="w-4 h-4 mr-1" />
                      {memberData.tier.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-gray-600 mb-2">{memberData.email}</p>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="flex items-center text-blue-600">
                      <Users className="w-4 h-4 mr-1" />
                      {memberData.followers.toLocaleString()} followers
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-green-600">
                    ${memberData.totalSales.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">Total Sales</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    {memberData.totalProducts}
                  </div>
                  <div className="text-sm text-gray-600">Products</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-600">90%</div>
                  <div className="text-sm text-gray-600">Your Share</div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20">
            <div className="p-6 border-b border-gray-200">
              <div className="flex flex-wrap gap-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <Button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      variant={activeTab === tab.id ? "default" : "ghost"}
                      className={`${
                        activeTab === tab.id
                          ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                          : "text-gray-600 hover:text-purple-600"
                      }`}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      <span className="hidden sm:inline">{tab.label}</span>
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Tab Content */}
            <div className="p-6 space-y-8">
              {/* Dashboard Tab */}
              {activeTab === "dashboard" && (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Sales Overview */}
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
                              $3,240
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-3">
                            <div
                              className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full"
                              style={{ width: "68%" }}
                            />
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
                            variant="outline"
                            className="w-full border-blue-300 text-blue-600 hover:bg-blue-50"
                          >
                            <BarChart3 className="w-4 h-4 mr-2" />
                            Analytics
                          </Button>
                          <Button
                            variant="outline"
                            className="w-full border-green-300 text-green-600 hover:bg-green-50"
                          >
                            <Gift className="w-4 h-4 mr-2" />
                            Send Offers
                          </Button>
                          <Button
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
                </div>
              )}

              {/* Sales Tab */}
              {activeTab === "sales" && (
                <div className="text-center py-12">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    Sales Analytics
                  </h2>
                  <p className="text-gray-600">
                    Total Sales: $
                    {salesData.reduce((sum, sale) => sum + sale.amount, 0)}
                  </p>
                </div>
              )}

              {/* Customers Tab */}
              {activeTab === "customers" && (
                <div className="text-center py-12">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    Customer Management
                  </h2>
                  <p className="text-gray-600">
                    Customer database and management tools will be displayed
                    here.
                  </p>
                </div>
              )}
            </div>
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
                <span className="block text-lg font-medium text-purple-600 border-b-2 border-purple-600 pb-1">
                  👑 Membership (Active)
                </span>
              </nav>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

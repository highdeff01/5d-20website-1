import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Filter,
  Grid3X3,
  List,
  Heart,
  Star,
  Users,
  Package,
  TrendingUp,
  Eye,
  ArrowLeft,
  User,
  Crown,
  Settings,
  Plus,
  BookOpen,
  RefreshCw,
  Folder,
  ShoppingCart,
  CreditCard,
  Check,
  Zap,
  Bot,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useUserAuth } from "../hooks/useUserAuth";
import UserDataService from "../services/UserDataService";
import { CATEGORY_STRUCTURE } from "../data/productDatabase";
import EnhancedShoppingCartService from "../services/EnhancedShoppingCartService";
import FavoritesService from "../services/FavoritesService";
import ProductPopout from "../components/ProductPopout";
import { aiLikesViewsTracker } from "../services/AILikesViewsTracker";
import { AIClickLogger } from "../services/AIClickLogger";
import { CollectionItemCounter } from "../services/CollectionItemCounter";
import { AdvancedEngagementCalculator } from "../services/AdvancedEngagementCalculator";
import CollectionEngagementDisplay from "../components/CollectionEngagementDisplay";
import { LivePageValidationAI } from "../services/LivePageValidationAI";
import LiveValidationStatus from "../components/LiveValidationStatus";
import AIAutoFixService from "../services/AIAutoFixService";
import AIAutoFixNotifications from "../components/AIAutoFixNotifications";
import AICollaborationStatus from "../components/AICollaborationStatus";
import MobilePreviewControls from "../components/MobilePreviewControls";
import RealAIAutoFixAlerts from "../components/RealAIAutoFixAlerts";

interface Collection {
  id: string;
  name: string;
  description: string;
  products: any[];
  isPublic: boolean;
  tags: string[];
  category: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  views: number;
  likes: number;
  thumbnailUrl?: string;
}

const Collections: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to enhanced collections page
    navigate("/enhanced-collections", { replace: true });
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-pink-50 to-purple-100">
      <div className="text-center">
        <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
        <p className="text-gray-600">Redirecting to Enhanced Collections...</p>
      </div>
    </div>
  );
};
  const [activeTab, setActiveTab] = useState<
    "my" | "default" | "all" | "guest"
  >("default");
  const [collections, setCollections] = useState<Collection[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showProductPopout, setShowProductPopout] = useState(false);

  // Step 1: Basic page structure and navigation
  useEffect(() => {
    console.log("🚀 Collections: Starting initialization...");
    setLoading(false);
  }, []);

  const handleProductView = (product: any) => {
    setSelectedProduct(product);
    setShowProductPopout(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-purple-600" />
          <p className="text-lg font-medium text-gray-700">
            Loading Collections...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100">
      {/* Step 1: Header Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-6">
            <Link
              to="/"
              className="flex items-center space-x-2 text-white hover:text-purple-200 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
            {isSignedIn && (
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5" />
                <span className="font-medium">{user?.name}</span>
                {user?.isAdmin && (
                  <Badge className="bg-purple-800 text-purple-100">
                    <Crown className="w-3 h-3 mr-1" />
                    Admin
                  </Badge>
                )}
              </div>
            )}
          </div>

          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Product Collections
            </h1>
            <p className="text-xl text-purple-100 max-w-2xl mx-auto mb-8">
              Discover curated collections of fashion, beauty, and lifestyle
              products
            </p>
          </div>

          {/* Step 2: Navigation Tabs */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-1 max-w-2xl mx-auto">
            <nav className="grid grid-cols-4 gap-1">
              <button
                onClick={() => setActiveTab("default")}
                className={`py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                  activeTab === "default"
                    ? "bg-white text-purple-600 shadow-lg"
                    : "text-white hover:bg-white/10"
                }`}
              >
                <Package className="w-4 h-4 mx-auto mb-1" />
                Featured
              </button>

              {isSignedIn && (
                <button
                  onClick={() => setActiveTab("my")}
                  className={`py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                    activeTab === "my"
                      ? "bg-white text-purple-600 shadow-lg"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  <User className="w-4 h-4 mx-auto mb-1" />
                  My Collections
                </button>
              )}

              <button
                onClick={() => setActiveTab("all")}
                className={`py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                  activeTab === "all"
                    ? "bg-white text-purple-600 shadow-lg"
                    : "text-white hover:bg-white/10"
                }`}
              >
                <Folder className="w-4 h-4 mx-auto mb-1" />
                All Collections
              </button>

              <button
                onClick={() => setActiveTab("guest")}
                className={`py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                  activeTab === "guest"
                    ? "bg-white text-purple-600 shadow-lg"
                    : "text-white hover:bg-white/10"
                }`}
              >
                <Users className="w-4 h-4 mx-auto mb-1" />
                Community
              </button>
            </nav>
          </div>
        </div>
      </section>

      {/* Step 3: Search and Filters */}
      <section className="container mx-auto px-6 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search collections..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>

              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded ${
                    viewMode === "grid"
                      ? "bg-white shadow-sm text-purple-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded ${
                    viewMode === "list"
                      ? "bg-white shadow-sm text-purple-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Step 4: Collections Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Sample Collection Cards */}
          <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400"
                alt="Summer Fashion Collection"
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-4 right-4">
                <Badge className="bg-white/90 text-purple-600 backdrop-blur-sm">
                  <Star className="w-3 h-3 mr-1" />
                  Featured
                </Badge>
              </div>
            </div>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-2">
                Summer Fashion Collection
              </h3>
              <p className="text-gray-600 mb-4">
                Curated selection of trendy summer outfits and accessories
              </p>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span className="flex items-center">
                    <Eye className="w-4 h-4 mr-1" />
                    1.2k views
                  </span>
                  <span className="flex items-center">
                    <Heart className="w-4 h-4 mr-1" />
                    89 likes
                  </span>
                </div>
                <span className="text-sm text-purple-600 font-medium">
                  12 products
                </span>
              </div>
              <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                View Collection
                <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
              </Button>
            </CardContent>
          </Card>

          {/* Add more sample collections */}
          <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400"
                alt="Beauty Essentials"
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-2">Beauty Essentials</h3>
              <p className="text-gray-600 mb-4">
                Must-have beauty products for your daily routine
              </p>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span className="flex items-center">
                    <Eye className="w-4 h-4 mr-1" />
                    856 views
                  </span>
                  <span className="flex items-center">
                    <Heart className="w-4 h-4 mr-1" />
                    64 likes
                  </span>
                </div>
                <span className="text-sm text-purple-600 font-medium">
                  8 products
                </span>
              </div>
              <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                View Collection
                <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
              </Button>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400"
                alt="Home & Living"
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-2">Home & Living</h3>
              <p className="text-gray-600 mb-4">
                Transform your space with these curated home essentials
              </p>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span className="flex items-center">
                    <Eye className="w-4 h-4 mr-1" />
                    642 views
                  </span>
                  <span className="flex items-center">
                    <Heart className="w-4 h-4 mr-1" />
                    43 likes
                  </span>
                </div>
                <span className="text-sm text-purple-600 font-medium">
                  15 products
                </span>
              </div>
              <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                View Collection
                <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Step 5: Create Collection CTA */}
        {isSignedIn && (
          <div className="mt-12 text-center">
            <Card className="max-w-2xl mx-auto bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
              <CardContent className="p-8">
                <Plus className="w-12 h-12 mx-auto mb-4 text-purple-200" />
                <h3 className="text-2xl font-bold mb-4">
                  Create Your Own Collection
                </h3>
                <p className="text-purple-100 mb-6">
                  Curate your favorite products and share them with the
                  community
                </p>
                <Button className="bg-white text-purple-600 hover:bg-gray-100">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Collection
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </section>

      {/* Product Popout */}
      {showProductPopout && selectedProduct && (
        <ProductPopout
          product={selectedProduct}
          isOpen={showProductPopout}
          onClose={() => setShowProductPopout(false)}
        />
      )}

      {/* Step 6: AI Control Center - KEPT AS REQUESTED */}
      <RealAIAutoFixAlerts />
    </div>
  );
};

export default Collections;
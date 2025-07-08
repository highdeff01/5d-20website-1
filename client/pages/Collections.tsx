import React, { useState, useEffect } from "react";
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
} from "lucide-react";
import { Link } from "react-router-dom";
import { useUserAuth } from "../hooks/useUserAuth";

interface Collection {
  id: string;
  name: string;
  description: string;
  image: string;
  itemCount: number;
  creator: {
    id: string;
    name: string;
    avatar: string;
    verified: boolean;
  };
  category: string;
  tags: string[];
  isPublic: boolean;
  likes: number;
  views: number;
  createdAt: string;
  updatedAt: string;
}

const Collections: React.FC = () => {
  const { user, allUsers, allProducts } = useUserAuth();
  const [collections, setCollections] = useState<Collection[]>([]);
  const [guestUploads, setGuestUploads] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeTab, setActiveTab] = useState<"all" | "members" | "guests">(
    "all",
  );
  const [sortBy, setSortBy] = useState("newest");
  const [loading, setLoading] = useState(true);

  const categories = [
    "all",
    "jewelry",
    "clothing",
    "beauty",
    "accessories",
    "home",
    "vintage",
  ];

  useEffect(() => {
    loadCollections();
    loadGuestUploads();
  }, []);

  const loadGuestUploads = () => {
    try {
      const savedGuestUploads = localStorage.getItem("guestUploads");
      if (savedGuestUploads) {
        setGuestUploads(JSON.parse(savedGuestUploads));
      }
    } catch {
      setGuestUploads([]);
    }
  };

  const loadCollections = async () => {
    try {
      // Create collections from actual user products
      const userCollections: Collection[] = [];

      // Group products by user to create collections
      const userProductMap = new Map();
      allProducts.forEach((product) => {
        if (!userProductMap.has(product.sellerId)) {
          userProductMap.set(product.sellerId, []);
        }
        userProductMap.get(product.sellerId).push(product);
      });

      // Create collections from user products
      userProductMap.forEach((products, sellerId) => {
        const seller = allUsers.find((u) => u.id === sellerId);
        if (seller && products.length > 0) {
          userCollections.push({
            id: `user_collection_${sellerId}`,
            name: `${seller.name}'s Collection`,
            description: `Personal collection by ${seller.name} • ${products.length} items`,
            image:
              products[0].images?.[0] ||
              "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
            itemCount: products.length,
            creator: {
              id: seller.id,
              name: seller.name,
              avatar:
                seller.avatar ||
                "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
              verified: seller.verified || false,
            },
            category: products[0].category?.toLowerCase() || "general",
            tags: [...new Set(products.flatMap((p) => p.tags || []))],
            isPublic: true,
            likes: Math.floor(Math.random() * 20),
            views: Math.floor(Math.random() * 100),
            createdAt: seller.joinDate || new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          });
        }
      });

      console.log("User collections created:", userCollections.length);

      // Only show demo collections if no user collections exist and user is not signed in
      const demoCollections: Collection[] =
        userCollections.length === 0 && !user
          ? [
              {
                id: "col_1",
                name: "Vintage Elegance",
                description:
                  "Curated collection of timeless vintage pieces for the sophisticated woman",
                image:
                  "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=300&fit=crop",
                itemCount: 24,
                creator: {
                  id: "demo",
                  name: "Sarah Johnson",
                  avatar:
                    "https://images.unsplash.com/photo-1494790108755-2616b2e43c6c?w=100&h=100&fit=crop&crop=face",
                  verified: true,
                },
                category: "vintage",
                tags: ["vintage", "elegant", "timeless", "classic"],
                isPublic: true,
                likes: 156,
                views: 2340,
                createdAt: "2024-01-15",
                updatedAt: "2024-01-20",
              },
              {
                id: "col_2",
                name: "Modern Minimalist",
                description:
                  "Clean lines and modern aesthetics for the contemporary lifestyle",
                image:
                  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
                itemCount: 18,
                creator: {
                  id: "user_2",
                  name: "Emma Davis",
                  avatar:
                    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
                  verified: false,
                },
                category: "clothing",
                tags: ["minimalist", "modern", "clean", "contemporary"],
                isPublic: true,
                likes: 89,
                views: 1567,
                createdAt: "2024-01-18",
                updatedAt: "2024-01-22",
              },
              {
                id: "col_3",
                name: "Luxury Jewelry",
                description:
                  "Exquisite jewelry pieces for special occasions and everyday elegance",
                image:
                  "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=300&fit=crop",
                itemCount: 32,
                creator: {
                  id: "user_3",
                  name: "Olivia Martinez",
                  avatar:
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face",
                  verified: true,
                },
                category: "jewelry",
                tags: ["luxury", "jewelry", "elegant", "precious"],
                isPublic: true,
                likes: 234,
                views: 3892,
                createdAt: "2024-01-10",
                updatedAt: "2024-01-25",
              },
              {
                id: "col_4",
                name: "Boho Chic",
                description:
                  "Free-spirited bohemian style with artisanal touches and natural elements",
                image:
                  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&h=300&fit=crop",
                itemCount: 27,
                creator: {
                  id: "user_4",
                  name: "Maya Patel",
                  avatar:
                    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=face",
                  verified: true,
                },
                category: "accessories",
                tags: ["boho", "chic", "artisanal", "natural", "free-spirit"],
                isPublic: true,
                likes: 178,
                views: 2156,
                createdAt: "2024-01-12",
                updatedAt: "2024-01-24",
              },
              {
                id: "col_5",
                name: "Beauty Essentials",
                description:
                  "Must-have beauty products for a complete skincare and makeup routine",
                image:
                  "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop",
                itemCount: 41,
                creator: {
                  id: "user_5",
                  name: "Sofia Chen",
                  avatar:
                    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
                  verified: false,
                },
                category: "beauty",
                tags: ["beauty", "skincare", "makeup", "essentials"],
                isPublic: true,
                likes: 312,
                views: 4567,
                createdAt: "2024-01-08",
                updatedAt: "2024-01-23",
              },
              {
                id: "col_6",
                name: "Home Comfort",
                description:
                  "Cozy home essentials and decor for creating your perfect sanctuary",
                image:
                  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
                itemCount: 19,
                creator: {
                  id: "user_6",
                  name: "Isabella Brown",
                  avatar:
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
                  verified: true,
                },
                category: "home",
                tags: ["home", "comfort", "cozy", "decor", "sanctuary"],
                isPublic: true,
                likes: 145,
                views: 1876,
                createdAt: "2024-01-16",
                updatedAt: "2024-01-21",
              },
            ]
          : [];

      // Combine user collections with minimal demo collections
      const allCollections = [...userCollections, ...demoCollections];
      console.log("Total collections loaded:", allCollections.length);

      setCollections(allCollections);
    } catch (error) {
      console.error("Failed to load collections:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCollections = collections.filter((collection) => {
    const matchesSearch = collection.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || collection.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedCollections = [...filteredCollections].sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return (
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        );
      case "popular":
        return b.likes - a.likes;
      case "views":
        return b.views - a.views;
      case "items":
        return b.itemCount - a.itemCount;
      default:
        return 0;
    }
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-pink-50 to-purple-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading collections...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-pink-50 to-purple-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link to="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Collections
                </h1>
                <p className="text-sm text-gray-600">
                  Discover curated collections from our community
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="text-purple-700">
                {sortedCollections.length} Collections
              </Badge>
              {user && (
                <Link to="/dashboard">
                  <Button variant="outline" size="sm">
                    <User className="w-4 h-4 mr-2" />
                    My Collections
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Search and Filters */}
      <section className="container mx-auto px-6 py-8">
        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex">
              <button
                onClick={() => setActiveTab("all")}
                className={`py-4 px-6 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === "all"
                    ? "border-purple-500 text-purple-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                All Collections (
                {collections.filter((c) => c.creator.id !== "demo").length +
                  guestUploads.filter((u) => u.status === "active").length}
                )
              </button>
              <button
                onClick={() => setActiveTab("members")}
                className={`py-4 px-6 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === "members"
                    ? "border-purple-500 text-purple-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                Member Collections (
                {collections.filter((c) => c.creator.id !== "demo").length})
              </button>
              <button
                onClick={() => setActiveTab("guests")}
                className={`py-4 px-6 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === "guests"
                    ? "border-purple-500 text-purple-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                Guest Quick Sales (
                {guestUploads.filter((u) => u.status === "active").length})
              </button>
            </nav>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search collections..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort and View */}
            <div className="flex space-x-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="newest">Newest</option>
                <option value="popular">Most Liked</option>
                <option value="views">Most Viewed</option>
                <option value="items">Most Items</option>
              </select>
              <div className="flex bg-gray-100 rounded-md">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="rounded-r-none"
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="rounded-l-none"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
        {/* Collections Grid/List */}
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              : "space-y-4"
          }
        >
          {sortedCollections.map((collection) => (
            <Card
              key={collection.id}
              className={`group hover:shadow-lg transition-all duration-300 cursor-pointer ${
                viewMode === "list" ? "flex flex-row" : ""
              }`}
              onClick={() =>
                (window.location.href = `/collections/${collection.id}`)
              }
            >
              <div
                className={`relative overflow-hidden ${
                  viewMode === "list" ? "w-48 h-32" : "h-48"
                }`}
              >
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur rounded-full px-2 py-1 text-xs font-medium">
                  {collection.itemCount} items
                </div>
                {collection.creator.verified && (
                  <div className="absolute top-2 left-2 bg-blue-500 text-white rounded-full p-1">
                    <Star className="w-3 h-3" />
                  </div>
                )}
              </div>

              <CardContent className={`p-4 flex-1`}>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-lg text-gray-900 group-hover:text-purple-600 transition-colors">
                    {collection.name}
                  </h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>

                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {collection.description}
                </p>

                {/* Creator */}
                <div className="flex items-center space-x-2 mb-3">
                  <img
                    src={collection.creator.avatar}
                    alt={collection.creator.name}
                    className="w-6 h-6 rounded-full"
                  />
                  <span className="text-sm text-gray-700">
                    {collection.creator.name}
                  </span>
                  {collection.creator.verified && (
                    <Badge variant="secondary" className="text-xs">
                      Verified
                    </Badge>
                  )}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {collection.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {collection.tags.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{collection.tags.length - 3}
                    </Badge>
                  )}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Heart className="w-4 h-4" />
                      <span>{collection.likes}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Eye className="w-4 h-4" />
                      <span>{collection.views}</span>
                    </div>
                  </div>
                  <div className="text-xs text-gray-400">
                    Updated{" "}
                    {new Date(collection.updatedAt).toLocaleDateString()}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        {sortedCollections.length === 0 && (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No collections found
            </h3>
            <p className="text-gray-500 mb-6">
              Try adjusting your search or filters
            </p>
            <Button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Guest Uploads Section */}
        {(activeTab === "all" || activeTab === "guests") && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">
                🚀 Quick Sales - Guest Uploads
              </h2>
              <Link to="/guest-upload">
                <Button className="bg-gradient-to-r from-green-600 to-emerald-600 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Quick Upload
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {guestUploads
                .filter((upload) => upload.status === "active")
                .map((upload) => (
                  <Card
                    key={upload.id}
                    className="group hover:shadow-lg transition-all duration-300 cursor-pointer"
                  >
                    <div className="relative">
                      <img
                        src={upload.images[0]}
                        alt={upload.productName}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                        Quick Sale
                      </div>
                      <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                        Guest Seller
                      </div>
                    </div>

                    <CardContent className="p-4">
                      <h3 className="font-semibold text-lg mb-2 group-hover:text-purple-600 transition-colors">
                        {upload.productName}
                      </h3>
                      <p className="text-2xl font-bold text-green-600 mb-2">
                        ${upload.price}
                      </p>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {upload.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-xs">
                          {upload.category}
                        </Badge>
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <Eye className="w-3 h-3" />
                          <span>{upload.views}</span>
                        </div>
                      </div>
                      <Button className="w-full mt-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
                        Buy Now - 1 Click
                      </Button>
                    </CardContent>
                  </Card>
                ))}
            </div>

            {guestUploads.filter((u) => u.status === "active").length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  No guest uploads yet
                </h3>
                <p className="text-gray-500 mb-6">
                  Be the first to upload an item for quick sale!
                </p>
                <Link to="/guest-upload">
                  <Button className="bg-gradient-to-r from-green-600 to-emerald-600 text-white">
                    Upload Your First Item
                  </Button>
                </Link>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Create Collection CTA */}
      {user && (
        <section className="container mx-auto px-6 pb-12">
          <Card className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">
                Create Your Own Collection
              </h2>
              <p className="text-purple-100 mb-6">
                Showcase your favorite items and share your style with the
                community
              </p>
              <Button variant="secondary" size="lg">
                <Package className="w-4 h-4 mr-2" />
                Create Collection
              </Button>
            </CardContent>
          </Card>
        </section>
      )}
    </div>
  );
};

export default Collections;

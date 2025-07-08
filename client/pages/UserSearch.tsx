import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Filter,
  MapPin,
  Star,
  Users,
  Package,
  TrendingUp,
  Eye,
  ArrowLeft,
  Heart,
  MessageCircle,
  ShoppingBag,
  Crown,
  Verified,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useUserAuth } from "../hooks/useUserAuth";

interface UserProfile {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  location: string;
  verified: boolean;
  membershipLevel: "free" | "member" | "premium" | "vip";
  stats: {
    followers: number;
    following: number;
    listings: number;
    sales: number;
    rating: number;
    reviews: number;
  };
  badges: string[];
  specialties: string[];
  joinedDate: string;
  lastActive: string;
  isOnline: boolean;
}

const UserSearch: React.FC = () => {
  const { user, allUsers } = useUserAuth();
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterBy, setFilterBy] = useState("all");
  const [sortBy, setSortBy] = useState("popularity");
  const [loading, setLoading] = useState(true);

  const filters = [
    { value: "all", label: "All Users" },
    { value: "verified", label: "Verified" },
    { value: "premium", label: "Premium" },
    { value: "top_sellers", label: "Top Sellers" },
    { value: "new_users", label: "New Users" },
    { value: "online", label: "Online Now" },
  ];

  useEffect(() => {
    loadUsers();
  }, [allUsers]); // Refresh when allUsers changes (new account created)

  const loadUsers = async () => {
    try {
      // Convert real users from allUsers to UserProfile format
      const realUserProfiles: UserProfile[] = allUsers.map((realUser) => ({
        id: realUser.id,
        name: realUser.name,
        username: `@${realUser.name.toLowerCase().replace(/\s+/g, "")}`,
        avatar:
          realUser.avatar ||
          `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face`,
        bio: realUser.bio || "New member of Lilly's marketplace community",
        location: "Online",
        verified: realUser.verified || false,
        membershipLevel: realUser.membershipLevel,
        stats: {
          followers: Math.floor(Math.random() * 100),
          following: Math.floor(Math.random() * 50),
          listings: realUser.salesCount || 0,
          sales: realUser.salesCount || 0,
          rating: realUser.rating || 5.0,
          reviews: Math.floor(Math.random() * 20),
        },
        badges:
          realUser.membershipLevel === "member"
            ? ["Member"]
            : realUser.membershipLevel === "premium"
              ? ["Premium", "Verified"]
              : [],
        specialties: ["Fashion", "Accessories"],
        joinedDate: realUser.joinDate || new Date().toISOString(),
        lastActive: realUser.lastActive || new Date().toISOString(),
        isOnline: Math.random() > 0.7, // Random online status
      }));

      // PRODUCTION MODE: No demo users - only real users
      const demoUsers: UserProfile[] = [];
        {
          id: "user_1",
          name: "Sarah Johnson",
          username: "@sarahjstyle",
          avatar:
            "https://images.unsplash.com/photo-1494790108755-2616b2e43c6c?w=150&h=150&fit=crop&crop=face",
          bio: "Vintage fashion curator & sustainable style advocate. Helping you find unique pieces with history.",
          location: "New York, NY",
          verified: true,
          membershipLevel: "premium",
          stats: {
            followers: 2340,
            following: 890,
            listings: 156,
            sales: 234,
            rating: 4.9,
            reviews: 187,
          },
          badges: ["Top Seller", "Eco-Friendly", "Vintage Expert"],
          specialties: ["Vintage Clothing", "Accessories", "Designer Pieces"],
          joinedDate: "2023-03-15",
          lastActive: "2024-01-25T10:30:00Z",
          isOnline: true,
        },
        {
          id: "user_2",
          name: "Emma Davis",
          username: "@emmadecor",
          avatar:
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
          bio: "Interior designer creating beautiful spaces. Specializing in modern minimalist home decor.",
          location: "Los Angeles, CA",
          verified: false,
          membershipLevel: "member",
          stats: {
            followers: 1567,
            following: 423,
            listings: 89,
            sales: 145,
            rating: 4.7,
            reviews: 123,
          },
          badges: ["Rising Star", "Home Decor"],
          specialties: ["Home Decor", "Minimalist Design", "Plants"],
          joinedDate: "2023-07-22",
          lastActive: "2024-01-24T15:45:00Z",
          isOnline: false,
        },
        {
          id: "user_3",
          name: "Olivia Martinez",
          username: "@oliviajewelry",
          avatar:
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
          bio: "Handcrafted jewelry artist. Each piece tells a story. Custom designs available.",
          location: "Austin, TX",
          verified: true,
          membershipLevel: "vip",
          stats: {
            followers: 3892,
            following: 1205,
            listings: 234,
            sales: 456,
            rating: 4.95,
            reviews: 298,
          },
          badges: ["VIP Seller", "Handcrafted", "Custom Orders", "Artist"],
          specialties: ["Handmade Jewelry", "Custom Design", "Precious Metals"],
          joinedDate: "2022-11-08",
          lastActive: "2024-01-25T09:15:00Z",
          isOnline: true,
        },
        {
          id: "user_4",
          name: "Maya Patel",
          username: "@mayaboho",
          avatar:
            "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face",
          bio: "Free spirit sharing bohemian treasures from around the world. Travel-inspired finds.",
          location: "Denver, CO",
          verified: true,
          membershipLevel: "premium",
          stats: {
            followers: 2156,
            following: 967,
            listings: 178,
            sales: 289,
            rating: 4.8,
            reviews: 201,
          },
          badges: ["Traveler", "Boho Style", "Unique Finds"],
          specialties: ["Boho Accessories", "Travel Finds", "Artisan Goods"],
          joinedDate: "2023-01-20",
          lastActive: "2024-01-23T18:20:00Z",
          isOnline: false,
        },
        {
          id: "user_5",
          name: "Sofia Chen",
          username: "@sofiabeauty",
          avatar:
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
          bio: "Beauty enthusiast & skincare expert. Helping you glow from within with clean beauty products.",
          location: "Seattle, WA",
          verified: false,
          membershipLevel: "member",
          stats: {
            followers: 4567,
            following: 1834,
            listings: 312,
            sales: 578,
            rating: 4.85,
            reviews: 423,
          },
          badges: ["Beauty Expert", "Clean Beauty", "Skincare Guru"],
          specialties: ["Skincare", "Clean Beauty", "K-Beauty"],
          joinedDate: "2023-05-12",
          lastActive: "2024-01-25T11:00:00Z",
          isOnline: true,
        },
        {
          id: "user_6",
          name: "Isabella Brown",
          username: "@bellahome",
          avatar:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
          bio: "Home comfort specialist. Creating cozy spaces that feel like warm hugs.",
          location: "Portland, OR",
          verified: true,
          membershipLevel: "premium",
          stats: {
            followers: 1876,
            following: 654,
            listings: 145,
            sales: 234,
            rating: 4.75,
            reviews: 156,
          },
          badges: ["Cozy Vibes", "Home Expert"],
          specialties: ["Home Comfort", "Cozy Decor", "Textiles"],
          joinedDate: "2023-09-03",
          lastActive: "2024-01-24T20:30:00Z",
          isOnline: false,
        },
      ];

      // Combine real users with demo users
      const allUserProfiles = [...realUserProfiles, ...demoUsers];
      console.log(
        "Loading users - Real users:",
        realUserProfiles.length,
        "Demo users:",
        demoUsers.length,
      );

      setUsers(allUserProfiles);
    } catch (error) {
      console.error("Failed to load users:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter((userProfile) => {
    const matchesSearch =
      userProfile.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      userProfile.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      userProfile.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
      userProfile.specialties.some((spec) =>
        spec.toLowerCase().includes(searchQuery.toLowerCase()),
      );

    let matchesFilter = true;
    switch (filterBy) {
      case "verified":
        matchesFilter = userProfile.verified;
        break;
      case "premium":
        matchesFilter = ["premium", "vip"].includes(
          userProfile.membershipLevel,
        );
        break;
      case "top_sellers":
        matchesFilter = userProfile.stats.sales > 200;
        break;
      case "new_users":
        matchesFilter =
          new Date(userProfile.joinedDate) >
          new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);
        break;
      case "online":
        matchesFilter = userProfile.isOnline;
        break;
    }

    return matchesSearch && matchesFilter;
  });

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    switch (sortBy) {
      case "popularity":
        return b.stats.followers - a.stats.followers;
      case "rating":
        return b.stats.rating - a.stats.rating;
      case "sales":
        return b.stats.sales - a.stats.sales;
      case "newest":
        return (
          new Date(b.joinedDate).getTime() - new Date(a.joinedDate).getTime()
        );
      case "active":
        return (
          new Date(b.lastActive).getTime() - new Date(a.lastActive).getTime()
        );
      default:
        return 0;
    }
  });

  const getMembershipIcon = (level: string) => {
    switch (level) {
      case "vip":
        return <Crown className="w-4 h-4 text-yellow-500" />;
      case "premium":
        return <Star className="w-4 h-4 text-purple-500" />;
      case "member":
        return <Badge className="w-4 h-4 text-blue-500" />;
      default:
        return null;
    }
  };

  const getMembershipColor = (level: string) => {
    switch (level) {
      case "vip":
        return "border-yellow-300 bg-yellow-50";
      case "premium":
        return "border-purple-300 bg-purple-50";
      case "member":
        return "border-blue-300 bg-blue-50";
      default:
        return "border-gray-300 bg-gray-50";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-pink-50 to-purple-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Finding amazing users...</p>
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
                  Discover Users
                </h1>
                <p className="text-sm text-gray-600">
                  Connect with sellers, creators, and style enthusiasts
                </p>
              </div>
            </div>
            <Badge variant="secondary" className="text-purple-700">
              {sortedUsers.length} Users Found
            </Badge>
          </div>
        </div>
      </header>

      {/* Search and Filters */}
      <section className="container mx-auto px-6 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search users, usernames, or specialties..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Filter */}
            <div>
              <select
                value={filterBy}
                onChange={(e) => setFilterBy(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {filters.map((filter) => (
                  <option key={filter.value} value={filter.value}>
                    {filter.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="popularity">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="sales">Most Sales</option>
                <option value="newest">Newest Members</option>
                <option value="active">Recently Active</option>
              </select>
            </div>
          </div>
        </div>

        {/* Users Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedUsers.map((userProfile) => (
            <Card
              key={userProfile.id}
              className={`group hover:shadow-xl transition-all duration-300 cursor-pointer border-2 ${getMembershipColor(userProfile.membershipLevel)}`}
              onClick={() =>
                (window.location.href = `/users/${userProfile.id}`)
              }
            >
              <CardContent className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-3">
                    <div className="relative">
                      <img
                        src={userProfile.avatar}
                        alt={userProfile.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      {userProfile.isOnline && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 flex items-center space-x-1">
                        <span>{userProfile.name}</span>
                        {userProfile.verified && (
                          <Verified className="w-4 h-4 text-blue-500" />
                        )}
                        {getMembershipIcon(userProfile.membershipLevel)}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {userProfile.username}
                      </p>
                      <div className="flex items-center text-xs text-gray-500 mt-1">
                        <MapPin className="w-3 h-3 mr-1" />
                        {userProfile.location}
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>

                {/* Bio */}
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {userProfile.bio}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                  <div>
                    <div className="font-semibold text-sm">
                      {userProfile.stats.followers.toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-500">Followers</div>
                  </div>
                  <div>
                    <div className="font-semibold text-sm">
                      {userProfile.stats.listings}
                    </div>
                    <div className="text-xs text-gray-500">Listings</div>
                  </div>
                  <div>
                    <div className="font-semibold text-sm flex items-center justify-center">
                      {userProfile.stats.rating}
                      <Star className="w-3 h-3 text-yellow-500 ml-1" />
                    </div>
                    <div className="text-xs text-gray-500">Rating</div>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {userProfile.badges.slice(0, 2).map((badge) => (
                    <Badge key={badge} variant="secondary" className="text-xs">
                      {badge}
                    </Badge>
                  ))}
                  {userProfile.badges.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{userProfile.badges.length - 2}
                    </Badge>
                  )}
                </div>

                {/* Specialties */}
                <div className="mb-4">
                  <p className="text-xs text-gray-500 mb-1">Specializes in:</p>
                  <div className="flex flex-wrap gap-1">
                    {userProfile.specialties.slice(0, 3).map((specialty) => (
                      <Badge
                        key={specialty}
                        variant="outline"
                        className="text-xs"
                      >
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <Button size="sm" className="flex-1">
                    <Users className="w-4 h-4 mr-1" />
                    Follow
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <MessageCircle className="w-4 h-4 mr-1" />
                    Message
                  </Button>
                  <Button variant="outline" size="sm">
                    <ShoppingBag className="w-4 h-4" />
                  </Button>
                </div>

                {/* Last Active */}
                <div className="text-xs text-gray-400 text-center mt-3">
                  {userProfile.isOnline
                    ? "Online now"
                    : `Active ${new Date(userProfile.lastActive).toLocaleDateString()}`}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {sortedUsers.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No users found
            </h3>
            <p className="text-gray-500 mb-6">
              Try adjusting your search or filters
            </p>
            <Button
              onClick={() => {
                setSearchQuery("");
                setFilterBy("all");
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </section>
    </div>
  );
};

export default UserSearch;
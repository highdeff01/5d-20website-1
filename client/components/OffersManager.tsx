import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Eye,
  Send,
  DollarSign,
  Package,
  Star,
  Users,
  Gift,
  Target,
  Search,
  Filter,
  Clock,
  CheckCircle,
  X,
  MessageSquare,
  Calendar,
  RefreshCw,
  TrendingUp,
  AlertCircle,
  Crown,
  Heart,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

interface Offer {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  buyerName: string;
  sellerName: string;
  offerAmount: number;
  originalPrice: number;
  message: string;
  status: "pending" | "accepted" | "declined" | "countered" | "expired";
  timestamp: string;
  expiresAt: string;
  buyerType: "member" | "regular";
  counterOffer?: number;
  responses: number;
}

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  seller: string;
  totalOffers: number;
  activeOffers: number;
  highestOffer: number;
  views: number;
  likes: number;
}

export default function OffersManager() {
  const [selectedTab, setSelectedTab] = useState<
    "received" | "sent" | "products"
  >("received");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [counterOfferAmount, setCounterOfferAmount] = useState("");

  // Mock data for received offers
  const receivedOffers: Offer[] = [
    {
      id: "1",
      productId: "vintage-diamond-ring",
      productName: "Vintage Diamond Ring",
      productImage:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&w=400&h=400&fit=crop",
      buyerName: "Emily Johnson",
      sellerName: "You",
      offerAmount: 450,
      originalPrice: 599,
      message:
        "Beautiful piece! Would you consider this offer for my anniversary?",
      status: "pending",
      timestamp: "2024-01-20T10:30:00Z",
      expiresAt: "2024-01-23T10:30:00Z",
      buyerType: "member",
      responses: 0,
    },
    {
      id: "2",
      productId: "luxury-handbag",
      productName: "Designer Luxury Handbag",
      productImage:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&w=400&h=400&fit=crop",
      buyerName: "Sarah Miller",
      sellerName: "You",
      offerAmount: 180,
      originalPrice: 249,
      message: "Love this bag! Can we work out a deal?",
      status: "countered",
      timestamp: "2024-01-19T14:20:00Z",
      expiresAt: "2024-01-22T14:20:00Z",
      buyerType: "regular",
      counterOffer: 220,
      responses: 2,
    },
    {
      id: "3",
      productId: "silk-scarf",
      productName: "Premium Silk Scarf",
      productImage:
        "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?ixlib=rb-4.0.3&w=400&h=400&fit=crop",
      buyerName: "Michael Davis",
      sellerName: "You",
      offerAmount: 65,
      originalPrice: 85,
      message: "Perfect gift for my wife!",
      status: "accepted",
      timestamp: "2024-01-18T09:15:00Z",
      expiresAt: "2024-01-21T09:15:00Z",
      buyerType: "member",
      responses: 1,
    },
  ];

  // Mock data for sent offers
  const sentOffers: Offer[] = [
    {
      id: "4",
      productId: "evening-dress",
      productName: "Black Evening Dress",
      productImage:
        "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&w=400&h=400&fit=crop",
      buyerName: "You",
      sellerName: "Lisa Brown",
      offerAmount: 135,
      originalPrice: 159,
      message: "Perfect for an upcoming event!",
      status: "pending",
      timestamp: "2024-01-19T16:45:00Z",
      expiresAt: "2024-01-22T16:45:00Z",
      buyerType: "member",
      responses: 0,
    },
  ];

  // Mock data for products with offers
  const productsWithOffers: Product[] = [
    {
      id: "vintage-diamond-ring",
      name: "Vintage Diamond Ring",
      price: 599,
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&w=400&h=400&fit=crop",
      category: "Jewelry",
      seller: "You",
      totalOffers: 3,
      activeOffers: 2,
      highestOffer: 450,
      views: 156,
      likes: 23,
    },
    {
      id: "luxury-handbag",
      name: "Designer Luxury Handbag",
      price: 249,
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&w=400&h=400&fit=crop",
      category: "Accessories",
      seller: "You",
      totalOffers: 5,
      activeOffers: 1,
      highestOffer: 220,
      views: 89,
      likes: 15,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "accepted":
        return "bg-green-500";
      case "declined":
        return "bg-red-500";
      case "countered":
        return "bg-blue-500";
      case "expired":
        return "bg-gray-500";
      default:
        return "bg-yellow-500";
    }
  };

  const formatTimeRemaining = (expiresAt: string) => {
    const expiry = new Date(expiresAt);
    const now = new Date();
    const diffInHours = Math.floor(
      (expiry.getTime() - now.getTime()) / (1000 * 60 * 60),
    );

    if (diffInHours <= 0) return "Expired";
    if (diffInHours < 24) return `${diffInHours}h remaining`;
    const days = Math.floor(diffInHours / 24);
    return `${days}d remaining`;
  };

  const calculateOfferPercentage = (offer: number, price: number) => {
    return ((offer / price) * 100).toFixed(1);
  };

  const handleAcceptOffer = (offer: Offer) => {
    alert(`Offer of $${offer.offerAmount} accepted!`);
  };

  const handleDeclineOffer = (offer: Offer) => {
    alert(`Offer of $${offer.offerAmount} declined.`);
  };

  const handleCounterOffer = (offer: Offer) => {
    setSelectedOffer(offer);
    setShowOfferModal(true);
  };

  const handleSendCounterOffer = () => {
    if (selectedOffer && counterOfferAmount) {
      alert(
        `Counter offer of $${counterOfferAmount} sent to ${selectedOffer.buyerName}!`,
      );
      setShowOfferModal(false);
      setCounterOfferAmount("");
      setSelectedOffer(null);
    }
  };

  const filteredOffers = (offers: Offer[]) => {
    return offers.filter((offer) => {
      const matchesSearch =
        offer.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        offer.buyerName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || offer.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center">
            <Target className="w-6 h-6 mr-2 text-purple-600" />
            Offers Manager
          </h2>
          <p className="text-gray-600">
            Manage all your product offers in one place
          </p>
        </div>
        <Link to="/send-offers">
          <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <Send className="w-4 h-4 mr-2" />
            Send New Offer
          </Button>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap border-b border-gray-200">
        <button
          onClick={() => setSelectedTab("received")}
          className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${
            selectedTab === "received"
              ? "border-purple-600 text-purple-600"
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Received Offers ({receivedOffers.length})
        </button>
        <button
          onClick={() => setSelectedTab("sent")}
          className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${
            selectedTab === "sent"
              ? "border-purple-600 text-purple-600"
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Sent Offers ({sentOffers.length})
        </button>
        <button
          onClick={() => setSelectedTab("products")}
          className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${
            selectedTab === "products"
              ? "border-purple-600 text-purple-600"
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Products with Offers ({productsWithOffers.length})
        </button>
      </div>

      {/* Filters */}
      {(selectedTab === "received" || selectedTab === "sent") && (
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search offers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="accepted">Accepted</SelectItem>
              <SelectItem value="declined">Declined</SelectItem>
              <SelectItem value="countered">Countered</SelectItem>
              <SelectItem value="expired">Expired</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      {/* Content */}
      {selectedTab === "received" && (
        <div className="space-y-4">
          {filteredOffers(receivedOffers).map((offer) => (
            <Card
              key={offer.id}
              className="shadow-lg border-0 bg-white/90 backdrop-blur-sm"
            >
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <img
                    src={offer.productImage}
                    alt={offer.productName}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-lg text-gray-800">
                          {offer.productName}
                        </h3>
                        <p className="text-sm text-gray-600">
                          Offer from{" "}
                          <Link
                            to={`/users/${offer.buyerName
                              .toLowerCase()
                              .replace(" ", "-")}`}
                            className="text-purple-600 hover:underline"
                          >
                            {offer.buyerName}
                          </Link>
                          <Badge
                            variant={
                              offer.buyerType === "member"
                                ? "default"
                                : "secondary"
                            }
                            className="ml-2 text-xs"
                          >
                            {offer.buyerType === "member" ? (
                              <Crown className="w-3 h-3 mr-1" />
                            ) : null}
                            {offer.buyerType}
                          </Badge>
                        </p>
                      </div>
                      <Badge
                        className={`${getStatusColor(offer.status)} text-white`}
                      >
                        {offer.status}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <div className="text-lg font-bold text-green-600">
                          ${offer.offerAmount}
                        </div>
                        <div className="text-xs text-gray-600">
                          Offer Amount
                        </div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-lg font-bold text-gray-600">
                          ${offer.originalPrice}
                        </div>
                        <div className="text-xs text-gray-600">
                          Listed Price
                        </div>
                      </div>
                      <div className="text-center p-3 bg-purple-50 rounded-lg">
                        <div className="text-lg font-bold text-purple-600">
                          {calculateOfferPercentage(
                            offer.offerAmount,
                            offer.originalPrice,
                          )}
                          %
                        </div>
                        <div className="text-xs text-gray-600">
                          Of List Price
                        </div>
                      </div>
                    </div>

                    <div className="text-sm text-gray-600 mb-3">
                      <div className="flex justify-between">
                        <span>Expires:</span>
                        <span className="font-medium">
                          {formatTimeRemaining(offer.expiresAt)}
                        </span>
                      </div>
                    </div>

                    {offer.message && (
                      <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
                        "{offer.message}"
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2">
                      <Link to={`/products/${offer.productId}`}>
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4 mr-2" />
                          View Product
                        </Button>
                      </Link>
                      {offer.status === "pending" && (
                        <>
                          <Button
                            size="sm"
                            className="bg-green-600 hover:bg-green-700 text-white"
                            onClick={() => handleAcceptOffer(offer)}
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Accept
                          </Button>
                          <Button
                            size="sm"
                            className="bg-blue-600 hover:bg-blue-700 text-white"
                            onClick={() => handleCounterOffer(offer)}
                          >
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Counter
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-red-300 text-red-600"
                            onClick={() => handleDeclineOffer(offer)}
                          >
                            <X className="w-4 h-4 mr-2" />
                            Decline
                          </Button>
                        </>
                      )}
                      <Button size="sm" variant="outline">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Message
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {selectedTab === "sent" && (
        <div className="space-y-4">
          {filteredOffers(sentOffers).map((offer) => (
            <Card
              key={offer.id}
              className="shadow-lg border-0 bg-white/90 backdrop-blur-sm"
            >
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <img
                    src={offer.productImage}
                    alt={offer.productName}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-lg text-gray-800">
                          {offer.productName}
                        </h3>
                        <p className="text-sm text-gray-600">
                          Offer to{" "}
                          <Link
                            to={`/users/${offer.sellerName
                              .toLowerCase()
                              .replace(" ", "-")}`}
                            className="text-purple-600 hover:underline"
                          >
                            {offer.sellerName}
                          </Link>
                        </p>
                      </div>
                      <Badge
                        className={`${getStatusColor(offer.status)} text-white`}
                      >
                        {offer.status}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="text-center p-3 bg-purple-50 rounded-lg">
                        <div className="text-lg font-bold text-purple-600">
                          ${offer.offerAmount}
                        </div>
                        <div className="text-xs text-gray-600">Your Offer</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-lg font-bold text-gray-600">
                          {formatTimeRemaining(offer.expiresAt)}
                        </div>
                        <div className="text-xs text-gray-600">Time Left</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Link to={`/products/${offer.productId}`}>
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4 mr-2" />
                          View Product
                        </Button>
                      </Link>
                      {offer.status === "pending" && (
                        <Button size="sm" variant="outline">
                          <X className="w-4 h-4 mr-2" />
                          Withdraw
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {selectedTab === "products" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {productsWithOffers.map((product) => (
            <Card
              key={product.id}
              className="shadow-lg border-0 bg-white/90 backdrop-blur-sm"
            >
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg text-gray-800 mb-2">
                      {product.name}
                    </h3>
                    <div className="text-xl font-bold text-purple-600 mb-3">
                      ${product.price}
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Offers:</span>
                        <span className="font-medium">
                          {product.totalOffers}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Active:</span>
                        <span className="font-medium text-green-600">
                          {product.activeOffers}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Highest Offer:</span>
                        <span className="font-medium text-blue-600">
                          ${product.highestOffer}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Views:</span>
                        <span className="font-medium">{product.views}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Link to={`/products/${product.id}`}>
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4 mr-2" />
                          View Product
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        className="bg-purple-600 hover:bg-purple-700 text-white"
                        onClick={() => setSelectedTab("received")}
                      >
                        <Target className="w-4 h-4 mr-2" />
                        View Offers
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Counter Offer Modal */}
      {showOfferModal && selectedOffer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowOfferModal(false)}
          />
          <div className="relative bg-white rounded-2xl p-6 m-4 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-purple-600">
                Send Counter Offer
              </h3>
              <Button variant="ghost" onClick={() => setShowOfferModal(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-lg">
                  {selectedOffer.productName}
                </h4>
                <p className="text-gray-600">
                  Their offer: ${selectedOffer.offerAmount}
                </p>
                <p className="text-sm text-gray-500">
                  Listed at ${selectedOffer.originalPrice}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Counter Offer Amount *
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type="number"
                    value={counterOfferAmount}
                    onChange={(e) => setCounterOfferAmount(e.target.value)}
                    placeholder="Enter counter offer"
                    className="pl-10"
                    min={selectedOffer.offerAmount}
                    max={selectedOffer.originalPrice}
                  />
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  Suggested range: ${selectedOffer.offerAmount} - $
                  {selectedOffer.originalPrice}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message (Optional)
                </label>
                <Textarea
                  placeholder="Add a message with your counter offer..."
                  rows={3}
                />
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <Button
                variant="outline"
                onClick={() => setShowOfferModal(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSendCounterOffer}
                disabled={!counterOfferAmount}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
              >
                <Send className="w-4 h-4 mr-2" />
                Send Counter
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

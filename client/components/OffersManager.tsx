import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  XCircle,
  MessageSquare,
  Bot,
  AlertCircle,
  Eye,
  ArrowUpDown,
  Target,
  Zap,
  Users,
  Package,
} from "lucide-react";
import { useUserAuth } from "../hooks/useUserAuth";
import OffersService, { Offer, OfferStats } from "../services/OffersService";

const OffersManager: React.FC = () => {
  const { user } = useUserAuth();
  const [activeTab, setActiveTab] = useState("received");
  const [offers, setOffers] = useState<{
    received: Offer[];
    sent: Offer[];
  }>({ received: [], sent: [] });
  const [stats, setStats] = useState<OfferStats | null>(null);
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [counterOfferPrice, setCounterOfferPrice] = useState("");
  const [counterOfferMessage, setCounterOfferMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const offersService = OffersService.getInstance();

  useEffect(() => {
    if (user) {
      loadOffers();
      loadStats();
    }
  }, [user]);

  const loadOffers = async () => {
    if (!user) return;

    try {
      const [received, sent] = await Promise.all([
        offersService.getUserOffers(user.id, "received"),
        offersService.getUserOffers(user.id, "sent"),
      ]);

      setOffers({ received, sent });
    } catch (error) {
      console.error("Failed to load offers:", error);
    }
  };

  const loadStats = async () => {
    if (!user) return;

    try {
      const userStats = await offersService.getUserOfferStats(user.id);
      setStats(userStats);
    } catch (error) {
      console.error("Failed to load stats:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptOffer = async (offerId: string) => {
    if (!user) return;

    try {
      await offersService.acceptOffer(offerId, user.id);
      await loadOffers();
      setSelectedOffer(null);
      alert("Offer accepted successfully!");
    } catch (error) {
      console.error("Failed to accept offer:", error);
      alert("Failed to accept offer. Please try again.");
    }
  };

  const handleDeclineOffer = async (offerId: string, reason?: string) => {
    if (!user) return;

    try {
      await offersService.declineOffer(offerId, user.id, reason);
      await loadOffers();
      setSelectedOffer(null);
      alert("Offer declined.");
    } catch (error) {
      console.error("Failed to decline offer:", error);
      alert("Failed to decline offer. Please try again.");
    }
  };

  const handleCounterOffer = async (originalOfferId: string) => {
    if (!user || !counterOfferPrice) return;

    try {
      const price = parseFloat(counterOfferPrice);
      await offersService.createCounterOffer(
        originalOfferId,
        user.id,
        price,
        counterOfferMessage || "Counter offer",
      );
      await loadOffers();
      setSelectedOffer(null);
      setCounterOfferPrice("");
      setCounterOfferMessage("");
      alert("Counter offer sent!");
    } catch (error) {
      console.error("Failed to create counter offer:", error);
      alert("Failed to create counter offer. Please try again.");
    }
  };

  const getStatusIcon = (status: Offer["status"]) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case "accepted":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "declined":
        return <XCircle className="h-4 w-4 text-red-500" />;
      case "counter_offered":
        return <ArrowUpDown className="h-4 w-4 text-blue-500" />;
      case "ai_analyzing":
        return <Bot className="h-4 w-4 text-purple-500 animate-pulse" />;
      case "processing":
        return <Zap className="h-4 w-4 text-orange-500" />;
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "expired":
        return <AlertCircle className="h-4 w-4 text-gray-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: Offer["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "accepted":
        return "bg-green-100 text-green-800";
      case "declined":
        return "bg-red-100 text-red-800";
      case "counter_offered":
        return "bg-blue-100 text-blue-800";
      case "ai_analyzing":
        return "bg-purple-100 text-purple-800";
      case "processing":
        return "bg-orange-100 text-orange-800";
      case "completed":
        return "bg-green-100 text-green-900";
      case "expired":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getAIVerdict = (analysis: any) => {
    if (!analysis?.recommendation) return null;

    const { action, confidence, reasoning } = analysis.recommendation;
    const color =
      action === "accept"
        ? "text-green-600"
        : action === "counter"
          ? "text-blue-600"
          : action === "decline"
            ? "text-red-600"
            : "text-yellow-600";

    return (
      <div className={`text-sm ${color} flex items-center space-x-1`}>
        <Bot className="h-3 w-3" />
        <span>
          AI: {action.toUpperCase()} ({confidence}%)
        </span>
      </div>
    );
  };

  const formatDiscount = (originalPrice: number, offeredPrice: number) => {
    const discount = ((originalPrice - offeredPrice) / originalPrice) * 100;
    return discount > 0
      ? `-${Math.round(discount)}%`
      : `+${Math.round(Math.abs(discount))}%`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading offers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Package className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="text-sm text-gray-600">Total Offers</p>
                  <p className="text-2xl font-bold">{stats.totalOffers}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-yellow-500" />
                <div>
                  <p className="text-sm text-gray-600">Active</p>
                  <p className="text-2xl font-bold">{stats.activeOffers}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <DollarSign className="h-5 w-5 text-green-500" />
                <div>
                  <p className="text-sm text-gray-600">Total Savings</p>
                  <p className="text-2xl font-bold">
                    ${stats.totalSavings.toFixed(2)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Target className="h-5 w-5 text-purple-500" />
                <div>
                  <p className="text-sm text-gray-600">Success Rate</p>
                  <p className="text-2xl font-bold">
                    {(stats.acceptanceRate * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Main Offers Interface */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MessageSquare className="h-5 w-5" />
            <span>Live Offers</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="received">
                Received ({offers.received.length})
              </TabsTrigger>
              <TabsTrigger value="sent">
                Sent ({offers.sent.length})
              </TabsTrigger>
            </TabsList>

            {/* Received Offers */}
            <TabsContent value="received" className="space-y-4">
              {offers.received.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No offers received yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {offers.received.map((offer) => (
                    <Card
                      key={offer.id}
                      className="cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => setSelectedOffer(offer)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-4">
                            <img
                              src={offer.productImage}
                              alt={offer.productName}
                              className="w-16 h-16 rounded-lg object-cover"
                            />
                            <div className="flex-1">
                              <h4 className="font-semibold text-lg">
                                {offer.productName}
                              </h4>
                              <p className="text-sm text-gray-600">
                                from {offer.fromUserName}
                              </p>
                              <div className="flex items-center space-x-4 mt-2">
                                <div className="flex items-center space-x-2">
                                  <span className="text-lg font-bold text-green-600">
                                    ${offer.offeredPrice}
                                  </span>
                                  <span className="text-sm text-gray-500 line-through">
                                    ${offer.originalPrice}
                                  </span>
                                  <Badge variant="outline" className="text-xs">
                                    {formatDiscount(
                                      offer.originalPrice,
                                      offer.offeredPrice,
                                    )}
                                  </Badge>
                                </div>
                              </div>
                              {offer.message && (
                                <p className="text-sm text-gray-600 mt-2 italic">
                                  "{offer.message}"
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-col items-end space-y-2">
                            <div className="flex items-center space-x-2">
                              {getStatusIcon(offer.status)}
                              <Badge className={getStatusColor(offer.status)}>
                                {offer.status.replace("_", " ")}
                              </Badge>
                            </div>

                            {offer.aiAnalysis && getAIVerdict(offer.aiAnalysis)}

                            <p className="text-xs text-gray-500">
                              {new Date(offer.createdAt).toLocaleDateString()}
                            </p>

                            {offer.status === "pending" && (
                              <div className="flex space-x-2 mt-2">
                                <Button
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleAcceptOffer(offer.id);
                                  }}
                                  className="bg-green-600 hover:bg-green-700"
                                >
                                  Accept
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedOffer(offer);
                                  }}
                                >
                                  Details
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Sent Offers */}
            <TabsContent value="sent" className="space-y-4">
              {offers.sent.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No offers sent yet</p>
                  <p className="text-sm">
                    Start making offers to buy items you want!
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {offers.sent.map((offer) => (
                    <Card
                      key={offer.id}
                      className="cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => setSelectedOffer(offer)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-4">
                            <img
                              src={offer.productImage}
                              alt={offer.productName}
                              className="w-16 h-16 rounded-lg object-cover"
                            />
                            <div className="flex-1">
                              <h4 className="font-semibold text-lg">
                                {offer.productName}
                              </h4>
                              <p className="text-sm text-gray-600">
                                to {offer.toUserName}
                              </p>
                              <div className="flex items-center space-x-4 mt-2">
                                <div className="flex items-center space-x-2">
                                  <span className="text-lg font-bold text-blue-600">
                                    ${offer.offeredPrice}
                                  </span>
                                  <span className="text-sm text-gray-500 line-through">
                                    ${offer.originalPrice}
                                  </span>
                                  <Badge variant="outline" className="text-xs">
                                    {formatDiscount(
                                      offer.originalPrice,
                                      offer.offeredPrice,
                                    )}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-col items-end space-y-2">
                            <div className="flex items-center space-x-2">
                              {getStatusIcon(offer.status)}
                              <Badge className={getStatusColor(offer.status)}>
                                {offer.status.replace("_", " ")}
                              </Badge>
                            </div>

                            <p className="text-xs text-gray-500">
                              {new Date(offer.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Offer Details Modal */}
      {selectedOffer && (
        <Card className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Offer Details</CardTitle>
                <Button variant="ghost" onClick={() => setSelectedOffer(null)}>
                  ✕
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Product Info */}
              <div className="flex items-start space-x-4">
                <img
                  src={selectedOffer.productImage}
                  alt={selectedOffer.productName}
                  className="w-24 h-24 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">
                    {selectedOffer.productName}
                  </h3>
                  <p className="text-gray-600">
                    {selectedOffer.type === "buy_offer"
                      ? "Buy offer"
                      : selectedOffer.type}{" "}
                    from {selectedOffer.fromUserName} to{" "}
                    {selectedOffer.toUserName}
                  </p>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="text-2xl font-bold text-green-600">
                      ${selectedOffer.offeredPrice}
                    </span>
                    <span className="text-lg text-gray-500 line-through">
                      ${selectedOffer.originalPrice}
                    </span>
                    <Badge variant="outline">
                      {formatDiscount(
                        selectedOffer.originalPrice,
                        selectedOffer.offeredPrice,
                      )}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Message */}
              {selectedOffer.message && (
                <div>
                  <Label className="text-sm font-semibold">Message</Label>
                  <p className="text-gray-600 bg-gray-50 p-3 rounded-lg mt-1">
                    "{selectedOffer.message}"
                  </p>
                </div>
              )}

              {/* AI Analysis */}
              {selectedOffer.aiAnalysis && (
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-semibold flex items-center space-x-2 mb-3">
                    <Bot className="h-4 w-4" />
                    <span>AI Analysis</span>
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Price Score:</span>
                      <span className="font-semibold">
                        {selectedOffer.aiAnalysis.priceScore}/100
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Market Verdict:</span>
                      <Badge variant="outline">
                        {selectedOffer.aiAnalysis.marketComparison?.verdict}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>AI Recommendation:</span>
                      <span className="font-semibold capitalize">
                        {selectedOffer.aiAnalysis.recommendation?.action}(
                        {selectedOffer.aiAnalysis.recommendation?.confidence}%)
                      </span>
                    </div>
                    <p className="text-gray-600 mt-2">
                      {selectedOffer.aiAnalysis.recommendation?.reasoning}
                    </p>
                  </div>
                </div>
              )}

              {/* Timeline */}
              <div>
                <Label className="text-sm font-semibold">Timeline</Label>
                <div className="space-y-2 mt-2">
                  {selectedOffer.timeline.map((event) => (
                    <div
                      key={event.id}
                      className="flex items-start space-x-3 text-sm"
                    >
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                      <div className="flex-1">
                        <p className="font-medium">{event.description}</p>
                        <p className="text-gray-500 text-xs">
                          {new Date(event.timestamp).toLocaleString()}
                          {event.automated && " (Automated)"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              {selectedOffer.status === "pending" &&
                selectedOffer.toUserId === user?.id && (
                  <div className="space-y-4">
                    <div className="flex space-x-2">
                      <Button
                        onClick={() => handleAcceptOffer(selectedOffer.id)}
                        className="flex-1 bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Accept Offer
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => handleDeclineOffer(selectedOffer.id)}
                        className="flex-1"
                      >
                        <XCircle className="h-4 w-4 mr-2" />
                        Decline
                      </Button>
                    </div>

                    {/* Counter Offer Form */}
                    <div className="border-t pt-4">
                      <Label className="text-sm font-semibold">
                        Or make a counter offer
                      </Label>
                      <div className="space-y-3 mt-2">
                        <div>
                          <Label htmlFor="counterPrice">Counter Price</Label>
                          <Input
                            id="counterPrice"
                            type="number"
                            step="0.01"
                            placeholder="Enter counter price"
                            value={counterOfferPrice}
                            onChange={(e) =>
                              setCounterOfferPrice(e.target.value)
                            }
                          />
                        </div>
                        <div>
                          <Label htmlFor="counterMessage">
                            Message (optional)
                          </Label>
                          <Textarea
                            id="counterMessage"
                            placeholder="Add a message with your counter offer..."
                            value={counterOfferMessage}
                            onChange={(e) =>
                              setCounterOfferMessage(e.target.value)
                            }
                            rows={3}
                          />
                        </div>
                        <Button
                          onClick={() => handleCounterOffer(selectedOffer.id)}
                          disabled={!counterOfferPrice}
                          className="w-full"
                        >
                          <ArrowUpDown className="h-4 w-4 mr-2" />
                          Send Counter Offer
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
            </CardContent>
          </div>
        </Card>
      )}
    </div>
  );
};

export default OffersManager;

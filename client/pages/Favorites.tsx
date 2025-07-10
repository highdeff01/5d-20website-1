import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";
import {
  Heart,
  ShoppingCart,
  Eye,
  Trash2,
  Star,
  ArrowLeft,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useUserAuth } from "@/hooks/useUserAuth";
import { useShoppingCart } from "@/hooks/useShoppingCart";
import SocialFeaturesService from "@/services/SocialFeaturesService";
import ProductPopout from "@/components/ProductPopout";

interface FavoriteProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  sellerId: string;
  sellerName: string;
  rating?: number;
  favorites: number;
  views: number;
  badge?: string;
}

function Favorites() {
  const { currentUser, isSignedIn, allProducts, favoriteProduct } =
    useUserAuth();
  const { addToCart } = useShoppingCart();
  const navigate = useNavigate();

  const [favoriteProducts, setFavoriteProducts] = useState<FavoriteProduct[]>(
    [],
  );
  const [guestFavorites, setGuestFavorites] = useState<string[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showProductPopout, setShowProductPopout] = useState(false);

  useEffect(() => {
    loadFavorites();
  }, [currentUser, allProducts]);

  const loadFavorites = () => {
    if (isSignedIn && currentUser) {
      // Load user favorites from both systems
      const userFavIds = currentUser.favoriteProducts || [];
      const socialFavs = SocialFeaturesService.getUserFavorites(currentUser.id);
      const allFavIds = [...userFavIds, ...socialFavs.map((f) => f.productId)];
      const uniqueFavIds = [...new Set(allFavIds)];

      const favProducts = allProducts.filter((product) =>
        uniqueFavIds.includes(product.id),
      );
      setFavoriteProducts(favProducts as FavoriteProduct[]);
    } else {
      // Load guest favorites from localStorage
      const guestFavs = JSON.parse(
        localStorage.getItem("guestFavorites") || "[]",
      );
      setGuestFavorites(guestFavs);

      const favProducts = allProducts.filter((product) =>
        guestFavs.includes(product.id),
      );
      setFavoriteProducts(favProducts as FavoriteProduct[]);
    }
  };

  const handleRemoveFavorite = (productId: string) => {
    if (isSignedIn && currentUser) {
      // Remove from both systems
      favoriteProduct(productId);
      SocialFeaturesService.toggleProductFavorite(
        currentUser.id,
        productId,
        "",
      );
    } else {
      // Remove from guest favorites
      const updatedGuestFavs = guestFavorites.filter((id) => id !== productId);
      setGuestFavorites(updatedGuestFavs);
      localStorage.setItem("guestFavorites", JSON.stringify(updatedGuestFavs));
    }
    loadFavorites();
  };

  const handleAddToCart = (product: FavoriteProduct) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    });
  };

  const handleQuickView = (product: FavoriteProduct) => {
    setSelectedProduct(product);
    setShowProductPopout(true);
  };

  const renderStars = (rating: number = 5) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3 h-3 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-pink-50 to-purple-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate(-1)}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-800 flex items-center">
                  <Heart className="w-6 h-6 mr-2 text-red-500" />
                  My Favorites
                </h1>
                <p className="text-gray-600">
                  {favoriteProducts.length}{" "}
                  {favoriteProducts.length === 1 ? "item" : "items"} saved
                </p>
              </div>
            </div>

            {!isSignedIn && (
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-2">
                  Save your favorites permanently
                </p>
                <Link to="/auth">
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-purple-600 to-pink-600"
                  >
                    Sign Up / Sign In
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {favoriteProducts.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-semibold text-gray-600 mb-2">
              No favorites yet
            </h2>
            <p className="text-gray-500 mb-6">
              Start adding products to your favorites to see them here
            </p>
            <Link to="/">
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600">
                Browse Products
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favoriteProducts.map((product) => (
              <Card
                key={product.id}
                className="group overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <CardContent className="p-0">
                  <div className="relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.badge && (
                      <Badge className="absolute top-2 left-2 text-xs bg-black text-white">
                        ✨ {product.badge}
                      </Badge>
                    )}
                    <div className="absolute top-2 right-2 flex space-x-1">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="h-8 w-8 p-0 bg-white/90 hover:bg-white"
                        onClick={() => handleRemoveFavorite(product.id)}
                      >
                        <Trash2 className="w-3 h-3 text-red-500" />
                      </Button>
                    </div>
                    <div className="absolute bottom-2 right-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="h-8 w-8 p-0 bg-white/90 hover:bg-white"
                        onClick={() => handleQuickView(product)}
                      >
                        <Eye className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="font-semibold text-sm mb-2 line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-xs text-gray-600 mb-2">
                      {product.category}
                    </p>

                    <div className="flex items-center mb-2">
                      {renderStars(product.rating)}
                      <span className="text-xs text-gray-500 ml-1">
                        ({product.views} views)
                      </span>
                    </div>

                    <div className="flex justify-between items-center mb-3">
                      <span className="font-bold text-purple-600">
                        ${product.price}
                      </span>
                      <div className="flex items-center text-xs text-gray-500">
                        <Heart className="w-3 h-3 mr-1" />
                        {product.favorites}
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                        onClick={() => handleAddToCart(product)}
                      >
                        <ShoppingCart className="w-3 h-3 mr-1" />
                        Add to Cart
                      </Button>
                    </div>

                    {product.sellerName && (
                      <p className="text-xs text-gray-500 mt-2">
                        by {product.sellerName}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Product Popout */}
      {showProductPopout && selectedProduct && (
        <ProductPopout
          product={selectedProduct}
          isOpen={showProductPopout}
          onClose={() => setShowProductPopout(false)}
          onAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
}

export default Favorites;

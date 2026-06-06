import { useState } from "react";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/contexts/CartContext";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { Heart, Share2, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

export default function ProductDetail() {
  const [location] = useLocation();
  const handle = location.split("/").pop();
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const { data: product, isLoading } = trpc.commerce.products.byHandle.useQuery(
    { handle: handle || "" },
    { enabled: Boolean(handle) }
  );

  const { addItem, loading: cartLoading } = useCart();

  // Set default variant on load
  useState(() => {
    if (product?.variants[0]) {
      setSelectedVariantId(product.variants[0].id);
    }
  });

  const selectedVariant = product?.variants.find(
    (v) => v.id === selectedVariantId
  );

  const handleAddToCart = async () => {
    if (!selectedVariantId) {
      toast.error("Please select a variant");
      return;
    }
    try {
      await addItem(selectedVariantId, quantity);
      toast.success("Added to cart!");
      setQuantity(1);
    } catch (error) {
      toast.error("Failed to add to cart");
    }
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast.success(
      isWishlisted ? "Removed from wishlist" : "Added to wishlist"
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white pb-20 md:pb-0">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Skeleton className="w-full h-96" />
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-32 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white pb-20 md:pb-0">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Product not found</h1>
            <Button asChild>
              <a href="/shop">Back to Shop</a>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-20 md:pb-0">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-8 text-sm text-muted-foreground">
          <a href="/shop" className="hover:text-foreground">
            Shop
          </a>
          {" / "}
          <span>{product.title}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {product.images.length > 0 ? (
              <>
                <div className="bg-gray-100 rounded-lg overflow-hidden h-96 md:h-[500px]">
                  <img
                    src={product.images[0].url}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                {product.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {product.images.map((image, index) => (
                      <button
                        key={index}
                        className="bg-gray-100 rounded-lg overflow-hidden h-24 hover:ring-2 ring-primary transition-all"
                      >
                        <img
                          src={image.url}
                          alt={`${product.title} ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="bg-gray-100 rounded-lg h-96 md:h-[500px] flex items-center justify-center">
                <span className="text-muted-foreground">No image available</span>
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Title and Price */}
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold mb-2">
                    {product.title}
                  </h1>
                  {product.productType && (
                    <p className="text-muted-foreground">{product.productType}</p>
                  )}
                </div>
                <button
                  onClick={handleWishlist}
                  className={`p-3 rounded-full transition-colors ${
                    isWishlisted
                      ? "bg-red-100 text-red-600"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
                </button>
              </div>

              <div className="flex items-center gap-4 mb-4">
                <span className="text-3xl font-bold text-primary">
                  {product.priceRange.min.currencyCode}{" "}
                  {product.priceRange.min.amount}
                </span>
                {product.priceRange.max.amount !==
                  product.priceRange.min.amount && (
                  <span className="text-xl text-muted-foreground line-through">
                    {product.priceRange.max.currencyCode}{" "}
                    {product.priceRange.max.amount}
                  </span>
                )}
              </div>

              {selectedVariant && !selectedVariant.availableForSale && (
                <Badge variant="destructive">Out of Stock</Badge>
              )}
            </div>

            <Separator />

            {/* Description */}
            {product.description && (
              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}

            {/* Product Options */}
            {product.options.length > 0 && (
              <div className="space-y-4">
                {product.options.map((option) => (
                  <div key={option.name}>
                    <h3 className="font-semibold mb-3">{option.name}</h3>
                    <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                      {option.values.map((value) => (
                        <button
                          key={value}
                          onClick={() => {
                            const variant = product.variants.find((v) =>
                              v.selectedOptions.some(
                                (o) => o.name === option.name && o.value === value
                              )
                            );
                            if (variant) {
                              setSelectedVariantId(variant.id);
                            }
                          }}
                          className={`px-4 py-2 rounded-lg border-2 transition-all font-medium text-sm ${
                            selectedVariant?.selectedOptions.some(
                              (o) => o.name === option.name && o.value === value
                            )
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-border hover:border-primary"
                          }`}
                        >
                          {value}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <Separator />

            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="font-semibold">Quantity</span>
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-secondary transition-colors"
                  >
                    −
                  </button>
                  <span className="px-6 py-2 border-l border-r border-border">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-secondary transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <Button
                onClick={handleAddToCart}
                disabled={
                  !selectedVariant?.availableForSale || cartLoading
                }
                size="lg"
                className="w-full"
              >
                {cartLoading ? "Adding..." : "Add to Cart"}
              </Button>

              <Button variant="outline" size="lg" className="w-full">
                <Share2 size={18} className="mr-2" />
                Share
              </Button>
            </div>

            <Separator />

            {/* Trust Badges */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Truck size={20} className="text-primary" />
                <div>
                  <p className="font-semibold text-sm">Free Shipping</p>
                  <p className="text-xs text-muted-foreground">
                    On orders over ₹500
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw size={20} className="text-primary" />
                <div>
                  <p className="font-semibold text-sm">Easy Returns</p>
                  <p className="text-xs text-muted-foreground">
                    30-day return policy
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck size={20} className="text-primary" />
                <div>
                  <p className="font-semibold text-sm">Secure Checkout</p>
                  <p className="text-xs text-muted-foreground">
                    100% secure payment
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {product.tags.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">You Might Also Like</h2>
            <p className="text-muted-foreground">
              More products coming soon...
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

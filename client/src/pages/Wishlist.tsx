import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Wishlist() {
  // TODO: Implement wishlist functionality with database persistence
  const wishlistItems: any[] = [];

  return (
    <div className="min-h-screen bg-white pb-20 md:pb-0">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">My Wishlist</h1>

        {wishlistItems.length === 0 ? (
          <Card className="p-12 text-center">
            <Heart size={48} className="mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-2xl font-bold mb-4">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-8">
              Add items to your wishlist to save them for later
            </p>
            <Button asChild>
              <Link href="/shop">
                <a className="flex items-center gap-2">
                  Start Shopping <ArrowRight size={18} />
                </a>
              </Link>
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Wishlist items will be rendered here */}
          </div>
        )}
      </div>
    </div>
  );
}

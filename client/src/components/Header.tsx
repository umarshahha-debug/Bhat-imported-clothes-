import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Search,
  Heart,
  ShoppingCart,
  Menu,
  User,
  LogOut,
  Home,
  Package,
} from "lucide-react";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";

export function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount, openCart } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement search functionality
    console.log("Search:", searchQuery);
  };

  const handleLogout = async () => {
    await logout();
  };

  return (
    <>
      {/* Desktop Header */}
      <header className="sticky top-0 z-40 w-full bg-white border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-4">
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4 mb-4">
            {/* Logo */}
            <Link href="/">
              <a className="flex items-center gap-2 font-bold text-xl hover:opacity-80 transition-opacity">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-amber-800 rounded-lg flex items-center justify-center text-white font-bold">
                  B
                </div>
                <span className="hidden sm:inline">Bhat</span>
              </a>
            </Link>

            {/* Search Bar */}
            <form
              onSubmit={handleSearch}
              className="hidden md:flex flex-1 max-w-md items-center"
            >
              <div className="relative w-full">
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pr-10"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Search size={18} />
                </button>
              </div>
            </form>

            {/* Right Actions */}
            <div className="flex items-center gap-2 md:gap-4">
              {/* Wishlist */}
              <Link href="/wishlist">
                <a className="p-2 hover:bg-secondary rounded-lg transition-colors hidden sm:inline-flex">
                  <Heart size={20} />
                </a>
              </Link>

              {/* Cart */}
              <button
                onClick={openCart}
                className="p-2 hover:bg-secondary rounded-lg transition-colors relative"
              >
                <ShoppingCart size={20} />
                {itemCount > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {itemCount > 9 ? "9+" : itemCount}
                  </span>
                )}
              </button>

              {/* Account Menu */}
              {isAuthenticated && user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon">
                      <User size={18} />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <div className="px-2 py-1.5 text-sm font-medium">
                      {user.name || user.email}
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/account">
                        <a className="flex items-center gap-2 cursor-pointer">
                          <User size={16} />
                          My Account
                        </a>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/orders">
                        <a className="flex items-center gap-2 cursor-pointer">
                          <Package size={16} />
                          My Orders
                        </a>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut size={16} className="mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button asChild size="sm" variant="default">
                  <a href={getLoginUrl()}>Sign In</a>
                </Button>
              )}

              {/* Mobile Menu */}
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" className="md:hidden">
                    <Menu size={20} />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-64">
                  <nav className="flex flex-col gap-4 mt-8">
                    <Link href="/">
                      <a
                        className="flex items-center gap-2 px-4 py-2 hover:bg-secondary rounded-lg transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Home size={18} />
                        Home
                      </a>
                    </Link>
                    <Link href="/shop">
                      <a
                        className="flex items-center gap-2 px-4 py-2 hover:bg-secondary rounded-lg transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <ShoppingCart size={18} />
                        Shop
                      </a>
                    </Link>
                    <Link href="/wishlist">
                      <a
                        className="flex items-center gap-2 px-4 py-2 hover:bg-secondary rounded-lg transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Heart size={18} />
                        Wishlist
                      </a>
                    </Link>
                    {isAuthenticated && (
                      <>
                        <Link href="/account">
                          <a
                            className="flex items-center gap-2 px-4 py-2 hover:bg-secondary rounded-lg transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <User size={18} />
                            Account
                          </a>
                        </Link>
                        <Button
                          onClick={() => {
                            handleLogout();
                            setMobileMenuOpen(false);
                          }}
                          variant="outline"
                          className="w-full justify-start"
                        >
                          <LogOut size={18} className="mr-2" />
                          Logout
                        </Button>
                      </>
                    )}
                    {!isAuthenticated && (
                      <Button asChild className="w-full">
                        <a href={getLoginUrl()}>Sign In</a>
                      </Button>
                    )}
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="md:hidden">
            <div className="relative w-full">
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-10"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Search size={18} />
              </button>
            </div>
          </form>

          {/* Navigation Menu */}
          <nav className="hidden md:flex gap-8 mt-4 border-t border-border pt-4">
            <Link href="/shop?category=men">
              <a className="text-sm font-medium hover:text-primary transition-colors">
                Men
              </a>
            </Link>
            <Link href="/shop?category=women">
              <a className="text-sm font-medium hover:text-primary transition-colors">
                Women
              </a>
            </Link>
            <Link href="/shop?category=kids">
              <a className="text-sm font-medium hover:text-primary transition-colors">
                Kids
              </a>
            </Link>
            <Link href="/shop?category=accessories">
              <a className="text-sm font-medium hover:text-primary transition-colors">
                Accessories
              </a>
            </Link>
            <Link href="/shop?category=footwear">
              <a className="text-sm font-medium hover:text-primary transition-colors">
                Footwear
              </a>
            </Link>
            <Link href="/shop?category=beauty">
              <a className="text-sm font-medium hover:text-primary transition-colors">
                Beauty
              </a>
            </Link>
          </nav>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t border-border z-40 flex justify-around">
        <Link href="/">
          <a className="flex-1 flex flex-col items-center justify-center py-3 hover:bg-secondary transition-colors">
            <Home size={20} />
            <span className="text-xs mt-1">Home</span>
          </a>
        </Link>
        <Link href="/shop">
          <a className="flex-1 flex flex-col items-center justify-center py-3 hover:bg-secondary transition-colors">
            <ShoppingCart size={20} />
            <span className="text-xs mt-1">Shop</span>
          </a>
        </Link>
        <Link href="/wishlist">
          <a className="flex-1 flex flex-col items-center justify-center py-3 hover:bg-secondary transition-colors">
            <Heart size={20} />
            <span className="text-xs mt-1">Wishlist</span>
          </a>
        </Link>
        <button
          onClick={openCart}
          className="flex-1 flex flex-col items-center justify-center py-3 hover:bg-secondary transition-colors relative"
        >
          <ShoppingCart size={20} />
          {itemCount > 0 && (
            <span className="absolute top-1 right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {itemCount > 9 ? "9+" : itemCount}
            </span>
          )}
          <span className="text-xs mt-1">Cart</span>
        </button>
        <Link href={isAuthenticated ? "/account" : getLoginUrl()}>
          <a className="flex-1 flex flex-col items-center justify-center py-3 hover:bg-secondary transition-colors">
            <User size={20} />
            <span className="text-xs mt-1">Account</span>
          </a>
        </Link>
      </nav>
    </>
  );
}

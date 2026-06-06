import { useState, useMemo } from "react";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { Link, useLocation } from "wouter";
import { Heart, Filter, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Shop() {
  const [location] = useLocation();
  const [sortBy, setSortBy] = useState("newest");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 100000 });
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const { data: products = [], isLoading } = trpc.commerce.products.list.useQuery();

  // Extract unique product types for filtering
  const productTypes = useMemo(() => {
    const types = new Set<string>();
    products.forEach((p) => {
      if (p.productType) types.add(p.productType);
      p.tags.forEach((tag) => types.add(tag));
    });
    return Array.from(types);
  }, [products]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products.filter((p) => {
      const price = parseFloat(p.priceRange.min.amount);
      const inPriceRange = price >= priceRange.min && price <= priceRange.max;
      const matchesFilters =
        selectedFilters.length === 0 ||
        selectedFilters.some(
          (f) => p.productType === f || p.tags.includes(f)
        );
      return inPriceRange && matchesFilters;
    });

    // Sort
    switch (sortBy) {
      case "price-low":
        filtered.sort(
          (a, b) =>
            parseFloat(a.priceRange.min.amount) -
            parseFloat(b.priceRange.min.amount)
        );
        break;
      case "price-high":
        filtered.sort(
          (a, b) =>
            parseFloat(b.priceRange.min.amount) -
            parseFloat(a.priceRange.min.amount)
        );
        break;
      case "name":
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "newest":
      default:
        break;
    }

    return filtered;
  }, [products, sortBy, priceRange, selectedFilters]);

  const toggleFilter = (filter: string) => {
    setSelectedFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    );
  };

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Price Range */}
      <div>
        <h3 className="font-semibold mb-4">Price Range</h3>
        <div className="space-y-3">
          <div>
            <label className="text-sm text-muted-foreground">Min Price</label>
            <Input
              type="number"
              value={priceRange.min}
              onChange={(e) =>
                setPriceRange((prev) => ({
                  ...prev,
                  min: parseInt(e.target.value) || 0,
                }))
              }
              className="mt-1"
            />
          </div>
          <div>
            <label className="text-sm text-muted-foreground">Max Price</label>
            <Input
              type="number"
              value={priceRange.max}
              onChange={(e) =>
                setPriceRange((prev) => ({
                  ...prev,
                  max: parseInt(e.target.value) || 100000,
                }))
              }
              className="mt-1"
            />
          </div>
        </div>
      </div>

      {/* Product Type Filters */}
      {productTypes.length > 0 && (
        <div>
          <h3 className="font-semibold mb-4">Category</h3>
          <div className="space-y-2">
            {productTypes.map((type) => (
              <label key={type} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedFilters.includes(type)}
                  onChange={() => toggleFilter(type)}
                  className="rounded"
                />
                <span className="text-sm">{type}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-white pb-20 md:pb-0">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Page Title */}
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Shop</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar Filters - Desktop */}
          <div className="hidden md:block">
            <div className="sticky top-24 space-y-6">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Filter size={20} />
                Filters
              </h2>
              <FilterPanel />
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-3">
            {/* Top Bar */}
            <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
              <div className="text-sm text-muted-foreground">
                Showing {filteredProducts.length} products
              </div>

              <div className="flex items-center gap-4 flex-wrap">
                {/* Mobile Filter Button */}
                <Sheet open={showFilters} onOpenChange={setShowFilters}>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm" className="md:hidden">
                      <Filter size={16} className="mr-2" />
                      Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-64">
                    <div className="mt-8">
                      <FilterPanel />
                    </div>
                  </SheetContent>
                </Sheet>

                {/* Sort Dropdown */}
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="name">Name (A-Z)</SelectItem>
                    <SelectItem value="price-low">Price (Low to High)</SelectItem>
                    <SelectItem value="price-high">Price (High to Low)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Active Filters */}
            {selectedFilters.length > 0 && (
              <div className="mb-6 flex flex-wrap gap-2">
                {selectedFilters.map((filter) => (
                  <div
                    key={filter}
                    className="bg-secondary px-3 py-1 rounded-full flex items-center gap-2 text-sm"
                  >
                    {filter}
                    <button
                      onClick={() => toggleFilter(filter)}
                      className="hover:text-destructive transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Products Grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <Skeleton className="w-full h-64" />
                    <div className="p-4 space-y-3">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  </Card>
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <Link key={product.id} href={`/product/${product.handle}`}>
                    <a>
                      <Card className="overflow-hidden hover:shadow-lg transition-shadow group h-full flex flex-col">
                        <div className="relative overflow-hidden bg-gray-200 h-64">
                          {product.images[0] && (
                            <img
                              src={product.images[0].url}
                              alt={product.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          )}
                          <button className="absolute top-3 right-3 bg-white/90 hover:bg-white p-2 rounded-full transition-colors">
                            <Heart size={18} />
                          </button>
                        </div>
                        <div className="p-4 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="font-semibold text-sm md:text-base line-clamp-2 mb-2">
                              {product.title}
                            </h3>
                            {product.productType && (
                              <p className="text-xs text-muted-foreground mb-2">
                                {product.productType}
                              </p>
                            )}
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-lg font-bold text-primary">
                              {product.priceRange.min.currencyCode}{" "}
                              {product.priceRange.min.amount}
                            </span>
                            {product.priceRange.max.amount !==
                              product.priceRange.min.amount && (
                              <span className="text-sm text-muted-foreground line-through">
                                {product.priceRange.max.currencyCode}{" "}
                                {product.priceRange.max.amount}
                              </span>
                            )}
                          </div>
                        </div>
                      </Card>
                    </a>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground mb-4">
                  No products found matching your filters
                </p>
                <Button
                  onClick={() => {
                    setSelectedFilters([]);
                    setPriceRange({ min: 0, max: 100000 });
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

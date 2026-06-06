import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

const categories = [
  { name: "Men", icon: "👔", color: "from-blue-500 to-blue-600" },
  { name: "Women", icon: "👗", color: "from-pink-500 to-pink-600" },
  { name: "Kids", icon: "👶", color: "from-purple-500 to-purple-600" },
  { name: "Accessories", icon: "👜", color: "from-amber-500 to-amber-600" },
  { name: "Footwear", icon: "👟", color: "from-green-500 to-green-600" },
  { name: "Beauty", icon: "💄", color: "from-rose-500 to-rose-600" },
];

const deals = [
  {
    title: "Up to 70% Off",
    subtitle: "Dresses",
    color: "from-red-500 to-red-600",
  },
  {
    title: "Min 50% Off",
    subtitle: "Shirts & T-shirts",
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "Min 20% Off",
    subtitle: "Denims",
    color: "from-indigo-500 to-indigo-600",
  },
  {
    title: "Up to 50% Off",
    subtitle: "Handbags",
    color: "from-purple-500 to-purple-600",
  },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { data: products = [], isLoading } = trpc.commerce.products.list.useQuery();

  const slides = [
    {
      title: "Premium Imported Collection",
      subtitle: "Discover luxury fashion from around the world",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663736404199/kutDmEFA3FF2q2bPd6qgU7/bhat_hero_banner.png",
      cta: "Shop Now",
    },
    {
      title: "Seasonal Sale",
      subtitle: "Up to 70% off on selected items",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663736404199/kutDmEFA3FF2q2bPd6qgU7/bhat_hero_banner.png",
      cta: "View Deals",
    },
    {
      title: "New Arrivals",
      subtitle: "Latest trends in imported fashion",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663736404199/kutDmEFA3FF2q2bPd6qgU7/bhat_hero_banner.png",
      cta: "Explore",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="min-h-screen bg-white pb-20 md:pb-0">
      <Header />

      {/* Hero Carousel */}
      <section className="relative w-full h-96 md:h-[500px] overflow-hidden bg-gray-200">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-white">
              <h1 className="text-3xl md:text-5xl font-bold mb-4 text-center px-4">
                {slide.title}
              </h1>
              <p className="text-lg md:text-xl mb-8 text-center px-4">
                {slide.subtitle}
              </p>
              <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                {slide.cta}
              </Button>
            </div>
          </div>
        ))}

        {/* Carousel Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-2 rounded-full transition-colors"
        >
          <ChevronLeft size={24} className="text-black" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-2 rounded-full transition-colors"
        >
          <ChevronRight size={24} className="text-black" />
        </button>

        {/* Carousel Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide
                  ? "bg-white w-8"
                  : "bg-white/50 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Top Categories */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">Top Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Link key={category.name} href={`/shop?category=${category.name.toLowerCase()}`}>
              <a>
                <Card className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer group">
                  <div
                    className={`w-16 h-16 mx-auto mb-4 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center text-4xl group-hover:scale-110 transition-transform`}
                  >
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-sm md:text-base">
                    {category.name}
                  </h3>
                </Card>
              </a>
            </Link>
          ))}
        </div>
      </section>

      {/* Deals Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">Deals Too Good To Miss</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {deals.map((deal, index) => (
            <Link key={index} href="/shop">
              <a>
                <Card
                  className={`p-8 text-white bg-gradient-to-br ${deal.color} hover:shadow-lg transition-shadow cursor-pointer group overflow-hidden relative`}
                >
                  <div className="relative z-10">
                    <p className="text-sm font-medium opacity-90 mb-2">
                      {deal.subtitle}
                    </p>
                    <h3 className="text-2xl md:text-3xl font-bold mb-4">
                      {deal.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm font-semibold group-hover:translate-x-2 transition-transform">
                      Shop Now <ArrowRight size={16} />
                    </div>
                  </div>
                </Card>
              </a>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">Featured Products</h2>
          <Link href="/shop">
            <a className="text-primary hover:underline flex items-center gap-2">
              View All <ArrowRight size={18} />
            </a>
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="w-full h-64" />
                <div className="p-4 space-y-3">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 4).map((product) => (
              <Link key={product.id} href={`/product/${product.handle}`}>
                <a>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
                    <div className="relative overflow-hidden bg-gray-200 h-64">
                      {product.images[0] && (
                        <img
                          src={product.images[0].url}
                          alt={product.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-sm md:text-base line-clamp-2 mb-2">
                        {product.title}
                      </h3>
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
        )}
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-amber-600 to-amber-800 text-white py-12 md:py-16 mt-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Download Our App
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Get exclusive access to deals and personalized recommendations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              App Store
            </Button>
            <Button size="lg" variant="secondary">
              Google Play
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart, Search, Filter, Music, Star, Award } from 'lucide-react';
import { toast } from 'sonner';

const categories = [
  { value: 'all', label: 'All Flutes' },
  { value: 'beginner', label: 'Beginner Flutes' },
  { value: 'professional', label: 'Professional Bansuri' },
  { value: 'concert', label: 'Concert Bansuri' },
  { value: 'u-shaped', label: 'U-Shaped Flutes' }
];

// Demo flutes data
const demoFlutes = [
  {
    id: '1',
    name: 'Beginner Bamboo Bansuri',
    category: 'beginner',
    scale: 'C Natural',
    material: 'Assam Bamboo',
    length: '18 inches',
    price: 1500,
    images: ['https://images.unsplash.com/photo-1558584673-ea7d4bf70b4e?w=400&q=80'],
    in_stock: true,
    featured: true,
    description: 'Perfect for beginners starting their musical journey. Made from premium Assam bamboo with excellent tonal quality.'
  },
  {
    id: '2',
    name: 'Professional G Bass Bansuri',
    category: 'professional',
    scale: 'G Sharp Bass',
    material: 'Premium Manipur Bamboo',
    length: '26 inches',
    price: 4500,
    images: ['https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&q=80'],
    in_stock: true,
    featured: true,
    description: 'Handcrafted professional grade bansuri with rich bass tones and excellent projection.'
  },
  {
    id: '3',
    name: 'Concert A Scale Bansuri',
    category: 'concert',
    scale: 'A Natural',
    material: 'Aged Assam Bamboo',
    length: '24 inches',
    price: 8500,
    images: ['https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&q=80'],
    in_stock: true,
    featured: false,
    description: 'Concert-grade bansuri used by performing artists. Exceptional tonal clarity and sustain.'
  },
  {
    id: '4',
    name: 'U-Shaped Ergonomic Bansuri',
    category: 'u-shaped',
    scale: 'E Natural',
    material: 'Special Bamboo Blend',
    length: '22 inches',
    price: 12000,
    images: ['https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&q=80'],
    in_stock: true,
    featured: true,
    is_patented: false,
    description: 'U-shaped design for ergonomic playing. Reduces strain while enhancing sound quality.'
  },
  {
    id: '5',
    name: 'Student Practice Flute',
    category: 'beginner',
    scale: 'G Natural',
    material: 'Indian Bamboo',
    length: '20 inches',
    price: 800,
    images: ['https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80'],
    in_stock: true,
    description: 'Affordable practice flute for students. Great for daily riyaz and building fundamentals.'
  },
  {
    id: '6',
    name: 'Professional D Scale Bansuri',
    category: 'professional',
    scale: 'D Natural',
    material: 'Premium Bamboo',
    length: '28 inches',
    price: 5500,
    images: ['https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&q=80'],
    in_stock: false,
    description: 'Deep, meditative tones perfect for alap and slow compositions. Preferred by Dhrupad practitioners.'
  }
];

export default function Shop() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 15000]);
  const [showFilters, setShowFilters] = useState(false);
  const queryClient = useQueryClient();

  // Check URL params for category filter
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    if (cat) setCategory(cat);
  }, []);

  const { data: flutes = demoFlutes, isLoading } = useQuery({
    queryKey: ['flutes'],
    queryFn: async () => {
      const data = await base44.entities.Flute.list();
      return data.length > 0 ? data : demoFlutes;
    }
  });

  const addToCartMutation = useMutation({
    mutationFn: async (flute) => {
      return base44.entities.CartItem.create({
        flute_id: flute.id,
        flute_name: flute.name,
        flute_image: flute.images?.[0] || '',
        scale: flute.scale,
        price: flute.price,
        quantity: 1
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cartItems'] });
      toast.success('Added to cart!');
    }
  });

  const filteredFlutes = flutes.filter(flute => {
    const matchesSearch = flute.name.toLowerCase().includes(search.toLowerCase()) ||
      flute.scale?.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'all' || flute.category === category;
    const matchesPrice = flute.price >= priceRange[0] && flute.price <= priceRange[1];
    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-secondary font-medium tracking-widest uppercase text-sm mb-3">
              Handcrafted Instruments
            </p>
            <h1 className="text-4xl md:text-5xl font-serif mb-4">
              Shop <span className="text-secondary">Bansuri</span>
            </h1>
            <p className="text-primary-foreground/70 max-w-2xl mx-auto">
              Discover our collection of handcrafted bamboo flutes, from beginner-friendly
              instruments to concert-grade professional bansuri.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Search & Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search flutes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>

        {/* Price Filter */}
        <motion.div
          initial={false}
          animate={{ height: showFilters ? 'auto' : 0, opacity: showFilters ? 1 : 0 }}
          className="overflow-hidden md:overflow-visible md:h-auto md:opacity-100 mb-8"
        >
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium">Price Range</h3>
              <span className="text-sm text-muted-foreground">
                ₹{priceRange[0].toLocaleString()} - ₹{priceRange[1].toLocaleString()}
              </span>
            </div>
            <Slider
              value={priceRange}
              onValueChange={setPriceRange}
              min={0}
              max={15000}
              step={500}
              className="w-full"
            />
          </Card>
        </motion.div>

        {/* Results count */}
        <p className="text-muted-foreground mb-6">
          Showing {filteredFlutes.length} flutes
        </p>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFlutes.map((flute, index) => (
            <motion.div
              key={flute.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="group overflow-hidden h-full flex flex-col hover:shadow-xl transition-shadow">
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <img
                    src={flute.images?.[0] || 'https://images.unsplash.com/photo-1558584673-ea7d4bf70b4e?w=400&q=80'}
                    alt={flute.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {flute.is_patented && (
                    <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">
                      <Award className="w-3 h-3 mr-1" />
                      Premium
                    </Badge>
                  )}
                  {flute.featured && !flute.is_patented && (
                    <Badge className="absolute top-4 left-4 bg-secondary text-secondary-foreground">
                      <Star className="w-3 h-3 mr-1" />
                      Featured
                    </Badge>
                  )}
                  {!flute.in_stock && (
                    <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                      <Badge variant="secondary">Out of Stock</Badge>
                    </div>
                  )}
                </div>
                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="flex-1">
                    <Badge variant="outline" className="mb-2 capitalize">
                      {flute.category?.replace('-', ' ')}
                    </Badge>
                    <h3 className="font-serif text-lg text-foreground mb-2">{flute.name}</h3>
                    <div className="space-y-1 text-sm text-muted-foreground mb-4">
                      <p><span className="font-medium">Scale:</span> {flute.scale}</p>
                      <p><span className="font-medium">Material:</span> {flute.material}</p>
                      <p><span className="font-medium">Length:</span> {flute.length}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <p className="text-2xl font-serif font-bold text-foreground">
                      ₹{flute.price?.toLocaleString()}
                    </p>
                    <Button
                      size="sm"
                      className="bg-accent hover:bg-accent/90"
                      disabled={!flute.in_stock}
                      onClick={() => addToCartMutation.mutate(flute)}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredFlutes.length === 0 && (
          <div className="text-center py-16">
            <Music className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-serif text-foreground mb-2">No flutes found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
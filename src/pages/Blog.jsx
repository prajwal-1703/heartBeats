import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Clock, User, ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

// Demo blog posts
const demoPosts = [
  {
    id: '1',
    title: 'The History of Dhrupad: India\'s Oldest Classical Music',
    slug: 'history-of-dhrupad',
    excerpt: 'Explore the origins of Dhrupad music, from its roots in Vedic chanting to its golden age in the Mughal courts.',
    category: 'dhrupad-history',
    cover_image: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=600&q=80',
    author: 'Pandit Raghunath Ji',
    read_time: 8,
    published: true,
    created_date: '2024-01-15'
  },
  {
    id: '2',
    title: 'Understanding Raga Yaman: A Beginner\'s Guide',
    slug: 'understanding-raga-yaman',
    excerpt: 'Learn the structure, mood, and performance time of Raga Yaman, one of the most beloved ragas in Hindustani music.',
    category: 'ragas',
    cover_image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80',
    author: 'Pandit Raghunath Ji',
    read_time: 6,
    published: true,
    created_date: '2024-01-20'
  },
  {
    id: '3',
    title: 'Mastering Meend: The Art of Gliding Between Notes',
    slug: 'mastering-meend-technique',
    excerpt: 'Meend is the soul of Indian classical music. Learn techniques to develop smooth, expressive glides on the bansuri.',
    category: 'techniques',
    cover_image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&q=80',
    author: 'Pandit Raghunath Ji',
    read_time: 10,
    published: true,
    created_date: '2024-02-01'
  },
  {
    id: '4',
    title: 'Naad Yoga: The Spiritual Path Through Sound',
    slug: 'naad-yoga-spiritual-path',
    excerpt: 'Discover how the practice of Naad Yoga transforms music into meditation and connects us with cosmic consciousness.',
    category: 'philosophy',
    cover_image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
    author: 'Pandit Raghunath Ji',
    read_time: 7,
    published: true,
    created_date: '2024-02-10'
  },
  {
    id: '5',
    title: 'Choosing Your First Bansuri: A Complete Guide',
    slug: 'choosing-first-bansuri',
    excerpt: 'Everything you need to know about selecting the right bansuri for your skill level, hand size, and musical goals.',
    category: 'instruments',
    cover_image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80',
    author: 'Heartbeats Academy',
    read_time: 5,
    published: true,
    created_date: '2024-02-15'
  },
  {
    id: '6',
    title: 'Breath Control for Flautists: Pranayama Techniques',
    slug: 'breath-control-pranayama',
    excerpt: 'Learn pranayama exercises specifically designed to enhance your breath control and endurance for flute playing.',
    category: 'techniques',
    cover_image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600&q=80',
    author: 'Pandit Raghunath Ji',
    read_time: 8,
    published: true,
    created_date: '2024-02-20'
  }
];

const categories = [
  { value: 'all', label: 'All Posts' },
  { value: 'dhrupad-history', label: 'Dhrupad History' },
  { value: 'ragas', label: 'Ragas' },
  { value: 'techniques', label: 'Techniques' },
  { value: 'philosophy', label: 'Philosophy' },
  { value: 'instruments', label: 'Instruments' }
];

const categoryColors = {
  'dhrupad-history': 'bg-purple-500/10 text-purple-700 border-purple-500/20',
  'ragas': 'bg-blue-500/10 text-blue-700 border-blue-500/20',
  'techniques': 'bg-green-500/10 text-green-700 border-green-500/20',
  'philosophy': 'bg-accent/10 text-accent border-accent/20',
  'instruments': 'bg-secondary/20 text-secondary-foreground border-secondary/30',
  'performances': 'bg-red-500/10 text-red-700 border-red-500/20'
};

export default function Blog() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const { data: posts = demoPosts } = useQuery({
    queryKey: ['blogPosts'],
    queryFn: async () => {
      const data = await base44.entities.BlogPost.filter({ published: true });
      return data.length > 0 ? data : demoPosts;
    }
  });

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt?.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'all' || post.category === category;
    return matchesSearch && matchesCategory;
  });

  const featuredPost = filteredPosts[0];
  const otherPosts = filteredPosts.slice(1);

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
              Knowledge Center
            </p>
            <h1 className="text-4xl md:text-5xl font-serif mb-4">
              <span className="text-secondary">Blog</span> & Articles
            </h1>
            <p className="text-primary-foreground/70 max-w-2xl mx-auto">
              Explore the depths of Hindustani classical music through our articles
              on history, theory, technique, and philosophy.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Tabs value={category} onValueChange={setCategory}>
            <TabsList className="bg-muted flex-wrap h-auto">
              {categories.map((cat) => (
                <TabsTrigger key={cat.value} value={cat.value} className="text-xs">
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Featured Post */}
        {featuredPost && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <Card className="overflow-hidden group">
              <div className="grid lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto overflow-hidden">
                  <img
                    src={featuredPost.cover_image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">
                    Featured
                  </Badge>
                </div>
                <CardContent className="p-8 flex flex-col justify-center">
                  <Badge className={`w-fit mb-4 capitalize ${categoryColors[featuredPost.category]}`}>
                    {featuredPost.category?.replace('-', ' ')}
                  </Badge>
                  <h2 className="text-2xl md:text-3xl font-serif text-foreground mb-4">
                    {featuredPost.title}
                  </h2>
                  <p className="text-muted-foreground mb-6">{featuredPost.excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {featuredPost.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {featuredPost.read_time} min read
                    </span>
                  </div>
                  <Link to={createPageUrl('BlogPost') + `?id=${featuredPost.id}`}>
                    <Button className="w-fit bg-accent hover:bg-accent/90 rounded-full">
                      Read Article
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </CardContent>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Other Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="overflow-hidden h-full group hover:shadow-lg transition-shadow">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.cover_image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-6">
                  <Badge className={`mb-3 capitalize ${categoryColors[post.category]}`}>
                    {post.category?.replace('-', ' ')}
                  </Badge>
                  <h3 className="font-serif text-lg text-foreground mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.read_time} min
                    </span>
                    <Link
                      to={createPageUrl('BlogPost') + `?id=${post.id}`}
                      className="text-accent hover:underline flex items-center gap-1"
                    >
                      Read more
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-16">
            <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-serif text-foreground mb-2">No articles found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
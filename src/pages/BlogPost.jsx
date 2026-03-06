import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Clock, User, ArrowLeft, Share2, Facebook, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import ReactMarkdown from 'react-markdown';

// Demo blog post content
const demoPosts = {
  '1': {
    title: 'The History of Dhrupad: India\'s Oldest Classical Music',
    category: 'dhrupad-history',
    cover_image: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=1200&q=80',
    author: 'Pandit Raghunath Ji',
    read_time: 8,
    created_date: '2024-01-15',
    content: `
## Origins of Dhrupad

Dhrupad is the oldest surviving classical music tradition of North India, with roots that can be traced back over 2000 years to the ancient Samaveda. The word "Dhrupad" comes from "dhruva" (fixed or immovable) and "pada" (verse), referring to the structured and meditative nature of this sacred music form.

## From Temple to Court

Originally performed as devotional music in Hindu temples, Dhrupad evolved significantly during the Mughal period (16th-17th centuries). Under the patronage of emperors like Akbar, it flourished in the royal courts while retaining its spiritual essence.

### The Golden Age

The reign of Emperor Akbar is considered the golden age of Dhrupad. Legendary musicians like Tansen and his guru Swami Haridas elevated this art form to unprecedented heights. The story of Tansen's ability to light lamps with Raga Deepak and bring rain with Raga Megh remains legendary.

## Structure and Form

Dhrupad follows a specific structure:

1. **Alap**: A slow, meditative exploration of the raga without rhythm
2. **Jod**: Introduction of pulse without fixed taal
3. **Jhala**: Fast-paced rhythmic section
4. **Bandish**: The composed portion set to a taal

## The Four Gharanas

Four main schools or "gharanas" of Dhrupad emerged:

- **Dagar Gharana** - Known for deep, meditative alap
- **Darbhanga Gharana** - Emphasis on elaborate compositions
- **Bettiah Gharana** - Unique ornamentation style
- **Talwandi Gharana** - Focus on layakari (rhythm)

## Dhrupad Today

While Dhrupad faced decline in the 20th century due to changing patronage patterns, dedicated practitioners have worked tirelessly to preserve this ancient tradition. Today, Dhrupad is experiencing a revival, with growing interest both in India and internationally.

At Heartbeats Academy, we are committed to passing on this musical tradition to the next generation, maintaining the authentic learning that has sustained this art for millennia.

## Conclusion

Dhrupad is not merely a musical form—it is a spiritual practice, a meditation, and a path to self-realization through sound. As Swami Haridas said, "Those who practice Dhrupad with devotion find themselves at the feet of the Divine."
    `
  },
  '2': {
    title: 'Understanding Raga Yaman: A Beginner\'s Guide',
    category: 'ragas',
    cover_image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=80',
    author: 'Pandit Raghunath Ji',
    read_time: 6,
    created_date: '2024-01-20',
    content: `
## Introduction to Raga Yaman

Raga Yaman is often the first raga taught to students of Hindustani classical music. Its serene, romantic quality and well-defined structure make it an ideal starting point for understanding the concept of ragas.

## The Notes (Swaras)

Yaman uses all seven notes with the following important features:

- **Aroha** (Ascending): Ni Re Ga Ma# Pa Dha Ni Sā
- **Avaroha** (Descending): Sā Ni Dha Pa Ma# Ga Re Sa

Note the use of **Tivra Ma** (augmented fourth) instead of Shuddha Ma.

## Vadi and Samvadi

- **Vadi** (King note): Ga
- **Samvadi** (Queen note): Ni

These are the most important notes of the raga and receive special emphasis during performance.

## Time of Performance

Yaman is traditionally performed during the early night hours, roughly between 6 PM and 9 PM. It evokes feelings of devotion, romance, and serene contemplation.

## Characteristic Phrases

Some typical phrases in Yaman include:

- Ni Re Ga Ma# Pa
- Ga Ma# Pa Dha Ni
- Ni Dha Pa Ma# Ga Re Sa

## Practice Tips

1. Start by practicing the aroha and avaroha slowly
2. Focus on the Ga and Ni (vadi-samvadi)
3. Practice common phrases repeatedly
4. Listen to master performances regularly
5. Try to capture the "mood" of evening devotion

## Conclusion

Yaman's beauty lies in its simplicity and depth. As you progress, you'll discover infinite possibilities within its framework.
    `
  }
};

const categoryColors = {
  'dhrupad-history': 'bg-purple-500/10 text-purple-700 border-purple-500/20',
  'ragas': 'bg-blue-500/10 text-blue-700 border-blue-500/20',
  'techniques': 'bg-green-500/10 text-green-700 border-green-500/20',
  'philosophy': 'bg-accent/10 text-accent border-accent/20',
  'instruments': 'bg-secondary/20 text-secondary-foreground border-secondary/30'
};

export default function BlogPost() {
  const [post, setPost] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (id && demoPosts[id]) {
      setPost(demoPosts[id]);
    } else {
      setPost(demoPosts['1']); // Default to first post
    }
  }, []);

  if (!post) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-accent border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Image */}
      <div className="relative h-[50vh] overflow-hidden">
        <img
          src={post.cover_image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      <article className="max-w-3xl mx-auto px-4 -mt-32 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="shadow-xl">
            <CardContent className="p-8 md:p-12">
              {/* Back button */}
              <Link to={createPageUrl('Blog')}>
                <Button variant="ghost" size="sm" className="mb-6 -ml-2">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Blog
                </Button>
              </Link>

              {/* Category */}
              <Badge className={`mb-4 capitalize ${categoryColors[post.category]}`}>
                {post.category?.replace('-', ' ')}
              </Badge>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl font-serif text-foreground mb-6">
                {post.title}
              </h1>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8">
                <span className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {post.author}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {post.read_time} min read
                </span>
                <span>
                  {new Date(post.created_date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>

              <Separator className="mb-8" />

              {/* Content */}
              <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-li:text-muted-foreground">
                <ReactMarkdown>{post.content}</ReactMarkdown>
              </div>

              <Separator className="my-8" />

              {/* Share */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Share this article:</span>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Facebook className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Twitter className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </article>

      {/* Spacer */}
      <div className="h-24" />
    </div>
  );
}
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Play, Image as ImageIcon, Video } from 'lucide-react';

const photos = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&q=80',
    caption: 'Guru teaching students',
    category: 'teaching'
  },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=800&q=80',
    caption: 'Concert performance',
    category: 'performance'
  },
  {
    id: '3',
    url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
    caption: 'Student practice session',
    category: 'teaching'
  },
  {
    id: '4',
    url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',
    caption: 'Flute making workshop',
    category: 'workshop'
  },
  {
    id: '5',
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    caption: 'Morning meditation session',
    category: 'teaching'
  },
  {
    id: '6',
    url: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=800&q=80',
    caption: 'Pranayama practice',
    category: 'teaching'
  },
  {
    id: '7',
    url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80',
    caption: 'Group class',
    category: 'teaching'
  },
  {
    id: '8',
    url: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&q=80',
    caption: 'Annual concert',
    category: 'performance'
  }
];

const videos = [
  {
    id: '1',
    thumbnail: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&q=80',
    title: 'Raga Yaman - Full Performance',
    duration: '25:30',
    category: 'performance'
  },
  {
    id: '2',
    thumbnail: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=600&q=80',
    title: 'Beginner Lesson: First Notes',
    duration: '15:45',
    category: 'tutorial'
  },
  {
    id: '3',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80',
    title: 'Student Recital 2024',
    duration: '45:00',
    category: 'student'
  },
  {
    id: '4',
    thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80',
    title: 'Meend Technique Explained',
    duration: '18:20',
    category: 'tutorial'
  }
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState('photos');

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
              Visual Journey
            </p>
            <h1 className="text-4xl md:text-5xl font-serif mb-4">
              <span className="text-secondary">Gallery</span>
            </h1>
            <p className="text-primary-foreground/70 max-w-2xl mx-auto">
              Explore moments from our concerts, classes, workshops, and the beautiful 
              journey of our students.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList className="bg-muted">
            <TabsTrigger value="photos" className="flex items-center gap-2">
              <ImageIcon className="w-4 h-4" />
              Photos
            </TabsTrigger>
            <TabsTrigger value="videos" className="flex items-center gap-2">
              <Video className="w-4 h-4" />
              Videos
            </TabsTrigger>
          </TabsList>

          <TabsContent value="photos" className="mt-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {photos.map((photo, index) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="cursor-pointer group"
                  onClick={() => setSelectedImage(photo)}
                >
                  <Card className="overflow-hidden">
                    <div className="relative aspect-square">
                      <img
                        src={photo.url}
                        alt={photo.caption}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/50 transition-colors flex items-center justify-center">
                        <span className="text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium text-center px-4">
                          {photo.caption}
                        </span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="videos" className="mt-8">
            <div className="grid md:grid-cols-2 gap-6">
              {videos.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden group cursor-pointer">
                    <div className="relative aspect-video">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-primary/30 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Play className="w-8 h-8 text-accent-foreground ml-1" />
                        </div>
                      </div>
                      <span className="absolute bottom-4 right-4 bg-primary/80 text-primary-foreground text-xs px-2 py-1 rounded">
                        {video.duration}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-serif text-lg text-foreground">{video.title}</h3>
                      <p className="text-sm text-muted-foreground capitalize">{video.category}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Image Lightbox */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 bg-transparent border-none">
          {selectedImage && (
            <div className="relative">
              <img
                src={selectedImage.url}
                alt={selectedImage.caption}
                className="w-full rounded-xl"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/80 to-transparent p-6 rounded-b-xl">
                <p className="text-primary-foreground font-medium">{selectedImage.caption}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
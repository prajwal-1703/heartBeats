import React from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Clock, Wifi, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const courses = [
  {
    title: "Beginner Flute Course",
    level: "beginner",
    duration: "3 Months",
    mode: ["online", "offline"],
    price: "₹8,000",
    features: ["Basics of Bansuri", "Breath Training", "Swara Practice", "Basic Ragas"],
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80"
  },
  {
    title: "Intermediate Course",
    level: "intermediate",
    duration: "6 Months",
    mode: ["online", "offline"],
    price: "₹15,000",
    features: ["Advanced Ragas", "Meend Techniques", "Alap Development", "Taan Practice"],
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&q=80"
  },
  {
    title: "Advanced Training",
    level: "advanced",
    duration: "12 Months",
    mode: ["offline"],
    price: "₹30,000",
    features: ["Dhrupad Compositions", "Performance Training", "Improvisation", "Stage Presence"],
    image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&q=80"
  },
  {
    title: "Vocal + Flute Integration",
    level: "master",
    duration: "6 Months",
    mode: ["offline"],
    price: "₹25,000",
    features: ["Dhrupad Vocal", "Voice-Flute Sync", "Layakari", "Bandish Practice"],
    image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&q=80"
  }
];

const levelColors = {
  beginner: "bg-green-500/10 text-green-700 border-green-500/20",
  intermediate: "bg-blue-500/10 text-blue-700 border-blue-500/20",
  advanced: "bg-purple-500/10 text-purple-700 border-purple-500/20",
  master: "bg-accent/10 text-accent border-accent/20"
};

export default function CoursesPreview() {
  return (
    <section className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-accent font-medium tracking-widest uppercase text-sm mb-3">
            Begin Your Journey
          </p>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">
            Our <span className="text-gradient-gold">Courses</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Structured learning paths for every level, from complete beginners to 
            advanced practitioners seeking mastery.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-card rounded-2xl overflow-hidden border border-border hover:border-secondary/50 transition-all duration-300 hover:shadow-xl h-full flex flex-col">
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                  <Badge className={`absolute top-4 left-4 ${levelColors[course.level]} capitalize`}>
                    {course.level}
                  </Badge>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-lg font-serif text-foreground mb-3">{course.title}</h3>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {course.duration}
                    </div>
                    {course.mode.includes('online') && (
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Wifi className="w-3 h-3" />
                        Online
                      </div>
                    )}
                    {course.mode.includes('offline') && (
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3" />
                        Offline
                      </div>
                    )}
                  </div>

                  <ul className="space-y-2 mb-6 flex-1">
                    {course.features.slice(0, 3).map((feature, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <p className="text-xl font-serif font-bold text-foreground">{course.price}</p>
                    <Link to={createPageUrl('Courses')}>
                      <Button size="sm" variant="ghost" className="text-accent hover:text-accent/80">
                        Learn More
                        <ArrowRight className="ml-1 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link to={createPageUrl('Courses')}>
            <Button className="bg-primary hover:bg-primary/90 rounded-full px-8">
              View All Courses
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
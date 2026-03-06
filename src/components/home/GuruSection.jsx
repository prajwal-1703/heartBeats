import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Award, Users, Calendar } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function GuruSection() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-card to-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&q=80"
                alt="Guru teaching flute"
                className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/5]"
              />
              <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground p-6 rounded-xl shadow-lg">
                <p className="text-3xl font-serif font-bold">25+</p>
                <p className="text-sm">Years of Teaching</p>
              </div>
            </div>
            {/* Decorative background */}
            <div className="absolute top-8 left-8 w-full h-full border-2 border-secondary/30 rounded-2xl -z-0" />
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-accent font-medium tracking-widest uppercase text-sm mb-3">
              Meet the Guru
            </p>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">
              Pandit Raghunath Ji
            </h2>
            
            <div className="flex items-start gap-3 mb-6">
              <Quote className="w-8 h-8 text-secondary flex-shrink-0" />
              <p className="text-lg text-muted-foreground italic leading-relaxed">
                "Music is not something we create; it flows through us. The flute is merely 
                a channel through which the divine breath becomes audible."
              </p>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-8">
              A disciple of the legendary Dhrupad masters, Pandit Raghunath Ji has dedicated 
              his life to preserving and propagating the sacred art of Hindustani classical 
              flute. Trained in the authentic Guru-Shishya tradition, he brings over two 
              decades of performance and teaching experience.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 bg-muted rounded-xl">
                <Award className="w-6 h-6 text-accent mx-auto mb-2" />
                <p className="text-2xl font-serif font-bold text-foreground">15+</p>
                <p className="text-xs text-muted-foreground">Awards</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-xl">
                <Users className="w-6 h-6 text-accent mx-auto mb-2" />
                <p className="text-2xl font-serif font-bold text-foreground">500+</p>
                <p className="text-xs text-muted-foreground">Students</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-xl">
                <Calendar className="w-6 h-6 text-accent mx-auto mb-2" />
                <p className="text-2xl font-serif font-bold text-foreground">200+</p>
                <p className="text-xs text-muted-foreground">Concerts</p>
              </div>
            </div>

            <Button className="bg-primary hover:bg-primary/90 rounded-full px-8">
              Watch Guru's Message
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Music } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function CTASection() {
  return (
    <section className="py-24 px-4 bg-primary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-secondary rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      {/* Floating swaras */}
      {['सा', 'रे', 'ग', 'म', 'प'].map((swara, i) => (
        <motion.span
          key={i}
          className="absolute text-secondary/10 text-6xl font-serif"
          style={{
            top: `${20 + i * 15}%`,
            left: `${5 + i * 20}%`,
          }}
          animate={{
            y: [-10, 10, -10],
            rotate: [-5, 5, -5],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
          }}
        >
          {swara}
        </motion.span>
      ))}

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-secondary font-medium tracking-widest uppercase text-sm mb-4">
            Begin Your Musical Journey
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary-foreground mb-6">
            Join the <span className="text-secondary">Gurukul</span>
          </h2>
          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Whether you're a complete beginner or an advanced practitioner, 
            your journey to mastering the divine bansuri begins here.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={createPageUrl('Courses')}>
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 rounded-full group"
              >
                Enroll Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to={createPageUrl('BookTrial')}>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8 py-6 rounded-full"
              >
                <Play className="mr-2 w-5 h-5" />
                Book Trial Class
              </Button>
            </Link>
            <Link to={createPageUrl('Shop')}>
              <Button
                size="lg"
                variant="ghost"
                className="text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8 py-6 rounded-full"
              >
                <Music className="mr-2 w-5 h-5" />
                Buy Flute
              </Button>
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center gap-8 mt-12 pt-8 border-t border-primary-foreground/20">
            <div className="text-center">
              <p className="text-3xl font-serif font-bold text-secondary">500+</p>
              <p className="text-primary-foreground/60 text-sm">Students Trained</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-serif font-bold text-secondary">25+</p>
              <p className="text-primary-foreground/60 text-sm">Years Experience</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-serif font-bold text-secondary">10+</p>
              <p className="text-primary-foreground/60 text-sm">Countries</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-serif font-bold text-secondary">100%</p>
              <p className="text-primary-foreground/60 text-sm">Authentic Teaching</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
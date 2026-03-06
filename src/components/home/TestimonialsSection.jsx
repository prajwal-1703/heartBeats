import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Ananya Sharma",
    location: "Mumbai, India",
    course: "Beginner Course",
    message: "Heartbeats Academy transformed my understanding of music. The teacher's patience and deep knowledge made every lesson a great experience. I went from knowing nothing to performing my first song in just 6 months.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80"
  },
  {
    name: "Michael Chen",
    location: "San Francisco, USA",
    course: "Online Advanced",
    message: "Living in the US, I never thought I could learn authentic Hindustani flute. The online classes are so well structured, and the personal attention from Guruji is remarkable. The U-shaped flute changed everything for me.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80"
  },
  {
    name: "Priya Venkatesh",
    location: "Chennai, India",
    course: "Intermediate Course",
    message: "The depth of knowledge and the traditional teaching method is unparalleled. I feel connected to centuries of musical wisdom. This is not just music lessons - it's a transformation of consciousness.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80"
  },
  {
    name: "David Miller",
    location: "London, UK",
    course: "Beginner Course",
    message: "As someone with no musical background, I was nervous. But the structured approach and Guru's encouragement made learning feel natural. Now I practice daily - it's become my meditation.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80"
  }
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 px-4 bg-muted pattern-mandala">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-accent font-medium tracking-widest uppercase text-sm mb-3">
            Student Voices
          </p>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground">
            What Our <span className="text-gradient-gold">Students Say</span>
          </h2>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="bg-card rounded-3xl p-8 md:p-12 shadow-xl"
            >
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="relative flex-shrink-0">
                  <img
                    src={testimonials[current].image}
                    alt={testimonials[current].name}
                    className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-secondary"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-accent text-accent-foreground p-2 rounded-full">
                    <Quote className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <div className="flex justify-center md:justify-start gap-1 mb-4">
                    {[...Array(testimonials[current].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>

                  <p className="text-lg md:text-xl text-foreground italic leading-relaxed mb-6">
                    "{testimonials[current].message}"
                  </p>

                  <div>
                    <p className="font-serif text-xl text-foreground">{testimonials[current].name}</p>
                    <p className="text-muted-foreground text-sm">
                      {testimonials[current].location} • {testimonials[current].course}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              size="icon"
              variant="outline"
              onClick={prev}
              className="rounded-full border-border hover:bg-secondary/20"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-accent w-6' : 'bg-border hover:bg-secondary'
                    }`}
                />
              ))}
            </div>

            <Button
              size="icon"
              variant="outline"
              onClick={next}
              className="rounded-full border-border hover:bg-secondary/20"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
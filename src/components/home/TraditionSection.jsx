import React from 'react';
import { motion } from 'framer-motion';

const traditions = [
  {
    title: "Naad Yoga",
    subtitle: "The Yoga of Sound",
    description: "Experience meditation through sound vibrations. Naad Yoga connects the practitioner to cosmic consciousness through the sacred resonance of the flute.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80"
  },
  {
    title: "Raga",
    subtitle: "Melodic Framework",
    description: "Each Raga is a musical entity with its own personality, time, and mood. Learn to invoke specific emotions and connect with nature's rhythms.",
    image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=600&q=80"
  },
  {
    title: "Meend",
    subtitle: "The Art of Gliding",
    description: "Master the signature technique of Indian classical music - the graceful glide between notes that gives the bansuri its soul-stirring quality.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600&q=80"
  },
  {
    title: "Breath Control",
    subtitle: "Prana & Music",
    description: "The flute is an extension of breath. Learn pranayama techniques that transform your breath into divine music and enhance your life force.",
    image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600&q=80"
  }
];

export default function TraditionSection() {
  return (
    <section className="py-24 px-4 bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-secondary font-medium tracking-widest uppercase text-sm mb-3">
            The Sacred Art
          </p>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">
            Hindustani Flute <span className="text-secondary">Tradition</span>
          </h2>
          <p className="text-primary-foreground/70 text-lg max-w-3xl mx-auto">
            The bansuri holds a divine place in Indian classical music, associated with 
            Lord Krishna and the spiritual traditions of India.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {traditions.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl"
            >
              <div className="absolute inset-0">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-transparent" />
              </div>
              <div className="relative p-8 pt-48">
                <p className="text-secondary text-sm font-medium mb-1">{item.subtitle}</p>
                <h3 className="text-2xl font-serif mb-3">{item.title}</h3>
                <p className="text-primary-foreground/80 leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
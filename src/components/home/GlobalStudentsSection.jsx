import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Users } from 'lucide-react';

const locations = [
  { city: "Mumbai", country: "India", students: 120, position: { top: "40%", left: "65%" } },
  { city: "Delhi", country: "India", students: 85, position: { top: "35%", left: "63%" } },
  { city: "Pune", country: "India", students: 200, position: { top: "45%", left: "62%" } },
  { city: "San Francisco", country: "USA", students: 45, position: { top: "38%", left: "15%" } },
  { city: "London", country: "UK", students: 38, position: { top: "30%", left: "45%" } },
  { city: "Toronto", country: "Canada", students: 28, position: { top: "32%", left: "22%" } },
  { city: "Sydney", country: "Australia", students: 22, position: { top: "70%", left: "85%" } },
  { city: "Singapore", country: "Singapore", students: 35, position: { top: "55%", left: "75%" } },
  { city: "Dubai", country: "UAE", students: 42, position: { top: "42%", left: "57%" } },
  { city: "Berlin", country: "Germany", students: 18, position: { top: "32%", left: "50%" } },
];

export default function GlobalStudentsSection() {
  const totalStudents = locations.reduce((sum, loc) => sum + loc.students, 0);
  const countries = [...new Set(locations.map(l => l.country))].length;

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-background to-card overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-accent font-medium tracking-widest uppercase text-sm mb-3">
            Worldwide Community
          </p>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">
            Our <span className="text-gradient-gold">Global Students</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            The sacred sound of the bansuri transcends borders. Join our growing 
            community of students learning from around the world.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="flex justify-center gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
              <Users className="w-8 h-8 text-accent" />
            </div>
            <p className="text-4xl font-serif font-bold text-foreground">{totalStudents}+</p>
            <p className="text-muted-foreground">Students</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center"
          >
            <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-3">
              <Globe className="w-8 h-8 text-primary" />
            </div>
            <p className="text-4xl font-serif font-bold text-foreground">{countries}+</p>
            <p className="text-muted-foreground">Countries</p>
          </motion.div>
        </div>

        {/* World Map */}
        <motion.div
          className="relative aspect-[2/1] bg-muted rounded-3xl overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {/* Simple world map background */}
          <div className="absolute inset-0 opacity-20">
            <svg viewBox="0 0 1000 500" className="w-full h-full">
              <path
                d="M 150 200 Q 200 150 300 180 Q 350 200 400 180 Q 450 160 500 180 Q 550 200 600 180 Q 700 150 750 200 Q 800 250 850 200"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-foreground"
              />
              <ellipse cx="500" cy="250" rx="400" ry="150" fill="none" stroke="currentColor" strokeWidth="1" className="text-border" />
            </svg>
          </div>

          {/* Location pins */}
          {locations.map((location, index) => (
            <motion.div
              key={location.city}
              className="absolute group"
              style={{ top: location.position.top, left: location.position.left }}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Pulse effect */}
              <motion.div
                className="absolute -inset-4 rounded-full bg-accent/20"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
              />
              
              {/* Pin */}
              <div className="relative w-4 h-4 bg-accent rounded-full cursor-pointer hover:scale-150 transition-transform shadow-lg">
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  <div className="bg-card shadow-xl rounded-lg p-3 whitespace-nowrap border border-border">
                    <p className="font-semibold text-foreground">{location.city}</p>
                    <p className="text-xs text-muted-foreground">{location.country}</p>
                    <p className="text-xs text-accent font-medium mt-1">{location.students} students</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Decorative lines connecting locations */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
            <motion.path
              d="M 150 200 Q 300 150 450 220 Q 550 200 650 180"
              fill="none"
              stroke="hsl(var(--secondary))"
              strokeWidth="1"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2 }}
            />
          </svg>
        </motion.div>

        {/* Location list for mobile */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
          {locations.slice(0, 5).map((location, index) => (
            <motion.div
              key={location.city}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-4 bg-card rounded-xl border border-border"
            >
              <p className="font-medium text-foreground">{location.city}</p>
              <p className="text-xs text-muted-foreground">{location.students} students</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
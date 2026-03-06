import React from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Quote, Award, Users, Calendar, Music, Heart, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const timeline = [
  { year: '1998', event: 'Neel Sir begins teaching' },
  { year: '2005', event: 'Heartbeats Academy founded in Pune' },
  { year: '2010', event: 'First batch of international online students' },
  { year: '2018', event: 'Initiated instrument repair workshop' },
  { year: '2020', event: 'Global expansion with students in 10+ countries' },
  { year: '2024', event: '500+ students trained worldwide' }
];

const values = [
  {
    icon: Heart,
    title: 'Authenticity',
    description: 'Preserving the pure Dhrupad tradition as passed down through generations of masters.'
  },
  {
    icon: Users,
    title: 'Guru-Shishya Bond',
    description: 'Personal connection between teacher and student, the cornerstone of Indian classical learning.'
  },
  {
    icon: Star,
    title: 'Excellence',
    description: 'Striving for the highest standards in both teaching methodology and musical performance.'
  },
  {
    icon: Music,
    title: 'Spiritual Growth',
    description: 'Music as a path to self-discovery and connection with the divine.'
  }
];

export default function About() {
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
              Our Story
            </p>
            <h1 className="text-4xl md:text-5xl font-serif mb-4">
              About <span className="text-secondary">Heartbeats Academy</span>
            </h1>
            <p className="text-primary-foreground/70 max-w-2xl mx-auto">
              A sanctuary for those seeking to experience the sacred art of
              Hindustani classical flute through the ancient Dhrupad tradition.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=800&q=80"
                alt="Dhrupad tradition"
                className="rounded-2xl shadow-xl"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-6">
                Our <span className="text-gradient-gold">Mission</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                As the Indian Cricket team takes a giant leap towards the finals, we're reminded that music and sports often share a common thread - the pursuit of perfection.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                At Heartbeats, our flute lessons in Pune and expert musical instrument repair services help individuals find their rhythm, just like the team's synchronized efforts on the field. Let us celebrate this achievement by tuning in to our own inner beat, and perhaps, take a lesson or two from the team's dedication.
              </p>
              <div className="flex items-start gap-4">
                <Quote className="w-8 h-8 text-secondary flex-shrink-0" />
                <p className="text-lg italic text-foreground">
                  "Music is not something we create; it flows through us. The flute is merely
                  a channel through which the divine breath becomes audible."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Guru Section */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <p className="text-accent font-medium tracking-widest uppercase text-sm mb-3">
                The Master
              </p>
              <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-6">
                Neel Sir
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Neel Sir established Heartbeats Music and Art Academy & Studio with a vision to share the joy of music.
                With a dedicated team including Niwant Sir, we offer a wide range of classes including guitar, singing, drums, and piano.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our teachers are incredibly supportive, friendly, and truly dedicated. We believe in making learning feel easy, fun, and accessible to everyone trying to find their inner beat.
              </p>

              <div className="grid grid-cols-3 gap-6">
                <div className="text-center p-4 bg-background rounded-xl">
                  <Award className="w-6 h-6 text-accent mx-auto mb-2" />
                  <p className="text-2xl font-serif font-bold text-foreground">15+</p>
                  <p className="text-xs text-muted-foreground">Awards</p>
                </div>
                <div className="text-center p-4 bg-background rounded-xl">
                  <Users className="w-6 h-6 text-accent mx-auto mb-2" />
                  <p className="text-2xl font-serif font-bold text-foreground">500+</p>
                  <p className="text-xs text-muted-foreground">Students</p>
                </div>
                <div className="text-center p-4 bg-background rounded-xl">
                  <Calendar className="w-6 h-6 text-accent mx-auto mb-2" />
                  <p className="text-2xl font-serif font-bold text-foreground">200+</p>
                  <p className="text-xs text-muted-foreground">Concerts</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&q=80"
                  alt="Neel Sir"
                  className="rounded-2xl shadow-xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground p-6 rounded-xl shadow-lg">
                  <p className="text-3xl font-serif font-bold">25+</p>
                  <p className="text-sm">Years of Teaching</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
              Our <span className="text-gradient-gold">Values</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide our teaching and shape our community.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                      <value.icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="font-serif text-lg text-foreground mb-2">{value.title}</h3>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-4">
              Our <span className="text-secondary">Journey</span>
            </h2>
          </motion.div>

          <div className="space-y-8">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-6"
              >
                <div className="w-20 text-right flex-shrink-0">
                  <span className="text-2xl font-serif text-secondary font-bold">{item.year}</span>
                </div>
                <div className="w-4 h-4 rounded-full bg-secondary flex-shrink-0" />
                <div className="flex-1 bg-primary-foreground/10 rounded-xl p-4">
                  <p className="text-primary-foreground/90">{item.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-serif text-foreground mb-4">Begin Your Journey</h2>
          <p className="text-muted-foreground mb-8">
            Join our community of students and experience the transformative power of
            Hindustani classical music.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to={createPageUrl('BookTrial')}>
              <Button size="lg" className="bg-accent hover:bg-accent/90 rounded-full px-8">
                Book Trial Class
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link to={createPageUrl('Courses')}>
              <Button size="lg" variant="outline" className="rounded-full px-8">
                View Courses
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clock, Wifi, MapPin, CheckCircle, ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const courses = [
  {
    id: '1',
    title: 'Beginner Flute Course',
    level: 'beginner',
    duration: '3 Months',
    mode: ['online', 'offline'],
    price: 8000,
    description: 'Start your musical journey with the fundamentals of bansuri playing. Perfect for complete beginners with no prior musical experience.',
    curriculum: [
      'Introduction to Bansuri and Indian Classical Music',
      'Breath Control & Pranayama for Musicians',
      'Basic Swara Practice (Sa Re Ga Ma)',
      'Simple Alankars and Patterns',
      'Introduction to Saptak (Octaves)',
      'Basic Ragas: Yaman, Bhupali',
      'Simple Compositions (Bandish)'
    ],
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80',
    features: ['Weekly Live Classes', 'Practice Materials', 'Recorded Sessions', 'WhatsApp Support']
  },
  {
    id: '2',
    title: 'Intermediate Course',
    level: 'intermediate',
    duration: '6 Months',
    mode: ['online', 'offline'],
    price: 15000,
    description: 'Deepen your understanding of ragas and develop advanced techniques. For students with at least 1 year of practice.',
    curriculum: [
      'Advanced Raga Study: Bhimpalasi, Darbari, Malkauns',
      'Meend (Glide) Techniques',
      'Alap Development',
      'Taan Practice',
      'Gamak and Murki',
      'Jhala Patterns',
      'Understanding Taal and Layakari'
    ],
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80',
    features: ['Bi-weekly Live Classes', 'Raga Practice Tracks', 'Performance Feedback', 'One-on-One Sessions']
  },
  {
    id: '3',
    title: 'Advanced Training',
    level: 'advanced',
    duration: '12 Months',
    mode: ['offline'],
    price: 30000,
    description: 'Master-level training in Dhrupad tradition. Intensive program for serious practitioners aiming for performance excellence.',
    curriculum: [
      'Dhrupad Compositions and Dhamar',
      'Complex Raga Studies',
      'Advanced Improvisation Techniques',
      'Stage Presence and Performance',
      'Accompaniment with Tanpura and Pakhawaj',
      'Raga Time Theory and Philosophy',
      'Recording and Sound Engineering Basics'
    ],
    image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&q=80',
    features: ['Personal Mentorship', 'Performance Opportunities', 'Studio Access', 'Certificate']
  },
  {
    id: '4',
    title: 'Vocal + Flute Integration',
    level: 'master',
    duration: '6 Months',
    mode: ['offline'],
    price: 25000,
    description: 'Unique course combining Dhrupad vocal training with flute practice. Understand the deep connection between voice and bansuri.',
    curriculum: [
      'Dhrupad Vocal Fundamentals',
      'Voice-Flute Synchronization',
      'Bandish with Vocal and Flute',
      'Swara Sadhana',
      'Nom-Tom Alap',
      'Layakari with Vocals',
      'Ensemble Performance'
    ],
    image: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=600&q=80',
    features: ['Integrated Curriculum', 'Vocal Training', 'Duo Performances', 'Tradition Preservation']
  }
];

const levelColors = {
  beginner: 'bg-green-500/10 text-green-700 border-green-500/20',
  intermediate: 'bg-blue-500/10 text-blue-700 border-blue-500/20',
  advanced: 'bg-purple-500/10 text-purple-700 border-purple-500/20',
  master: 'bg-accent/10 text-accent border-accent/20'
};

export default function Courses() {
  const [selectedLevel, setSelectedLevel] = useState('all');

  const filteredCourses = selectedLevel === 'all' 
    ? courses 
    : courses.filter(c => c.level === selectedLevel);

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
              Learn from the Masters
            </p>
            <h1 className="text-4xl md:text-5xl font-serif mb-4">
              Our <span className="text-secondary">Courses</span>
            </h1>
            <p className="text-primary-foreground/70 max-w-2xl mx-auto">
              Structured learning paths in the authentic Guru-Shishya tradition. 
              From complete beginners to advanced practitioners.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Learning Modes */}
      <section className="py-16 px-4 bg-muted">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-serif text-center mb-12">Learning Modes</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="overflow-hidden">
              <div className="relative h-48">
                <img
                  src="https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=600&q=80"
                  alt="Online classes"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Wifi className="w-5 h-5 text-accent" />
                  <h3 className="font-serif text-xl">Online Classes</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Learn from anywhere in the world through live Zoom sessions. 
                  Flexible timings for international students.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Live interactive sessions
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Recorded class access
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Global student community
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <div className="relative h-48">
                <img
                  src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80"
                  alt="Offline classes"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-5 h-5 text-accent" />
                  <h3 className="font-serif text-xl">Offline Classes (Pune)</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Experience traditional Gurukul learning at our center in Pune. 
                  Personal guidance and immersive environment.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Direct Guru interaction
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Practice room access
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Group performances
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <Tabs value={selectedLevel} onValueChange={setSelectedLevel} className="mb-8">
            <TabsList className="bg-muted">
              <TabsTrigger value="all">All Levels</TabsTrigger>
              <TabsTrigger value="beginner">Beginner</TabsTrigger>
              <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
              <TabsTrigger value="advanced">Advanced</TabsTrigger>
              <TabsTrigger value="master">Master</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="space-y-8">
            {filteredCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden">
                  <div className="grid lg:grid-cols-3 gap-0">
                    <div className="relative h-64 lg:h-auto">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                      <Badge className={`absolute top-4 left-4 ${levelColors[course.level]} capitalize`}>
                        {course.level}
                      </Badge>
                    </div>
                    <div className="lg:col-span-2 p-6 lg:p-8">
                      <div className="flex flex-wrap gap-4 mb-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          {course.duration}
                        </div>
                        {course.mode.map((m) => (
                          <div key={m} className="flex items-center gap-2 text-sm text-muted-foreground">
                            {m === 'online' ? <Wifi className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
                            {m.charAt(0).toUpperCase() + m.slice(1)}
                          </div>
                        ))}
                      </div>

                      <h3 className="text-2xl font-serif text-foreground mb-3">{course.title}</h3>
                      <p className="text-muted-foreground mb-6">{course.description}</p>

                      <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div>
                          <h4 className="font-medium text-foreground mb-3">Curriculum</h4>
                          <ul className="space-y-2 text-sm">
                            {course.curriculum.slice(0, 4).map((item, i) => (
                              <li key={i} className="flex items-start gap-2 text-muted-foreground">
                                <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                                {item}
                              </li>
                            ))}
                            {course.curriculum.length > 4 && (
                              <li className="text-accent text-sm">+{course.curriculum.length - 4} more topics</li>
                            )}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-medium text-foreground mb-3">What You Get</h4>
                          <ul className="space-y-2 text-sm">
                            {course.features.map((feature, i) => (
                              <li key={i} className="flex items-center gap-2 text-muted-foreground">
                                <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-border">
                        <p className="text-3xl font-serif font-bold text-foreground">
                          ₹{course.price.toLocaleString()}
                        </p>
                        <Link to={createPageUrl('Enroll') + `?course=${course.id}`}>
                          <Button className="bg-accent hover:bg-accent/90 rounded-full px-8">
                            Enroll Now
                            <ArrowRight className="ml-2 w-4 h-4" />
                          </Button>
                        </Link>
                        <Link to={createPageUrl('BookTrial')}>
                          <Button variant="outline" className="rounded-full">
                            <Play className="mr-2 w-4 h-4" />
                            Book Trial
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-muted">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-serif text-foreground mb-4">Not Sure Which Course?</h2>
          <p className="text-muted-foreground mb-8">
            Book a free trial class and our team will help you choose the right path for your musical journey.
          </p>
          <Link to={createPageUrl('BookTrial')}>
            <Button size="lg" className="bg-primary hover:bg-primary/90 rounded-full px-8">
              Book Free Trial Class
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
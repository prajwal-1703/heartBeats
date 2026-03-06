import React from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Play, ArrowRight, Music } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import InteractiveFlute from './InteractiveFlute';

export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background with overlay */}
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1920&q=80"
                    alt="Classical music atmosphere"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50" />
            </div>

            {/* Floating Swara Symbols */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {['सा', 'रे', 'ग', 'म', 'प', 'ध', 'नि'].map((swara, i) => (
                    <motion.span
                        key={i}
                        className="absolute text-secondary/30 text-4xl font-serif"
                        style={{
                            left: `${10 + i * 12}%`,
                            top: `${20 + (i % 3) * 20}%`,
                        }}
                        animate={{
                            y: [-20, -80, -20],
                            opacity: [0.2, 0.5, 0.2],
                            rotate: [-5, 5, -5],
                        }}
                        transition={{
                            duration: 4 + i * 0.5,
                            repeat: Infinity,
                            delay: i * 0.3,
                        }}
                    >
                        {swara}
                    </motion.span>
                ))}
            </div>

            {/* Sound wave animation */}
            <div className="absolute bottom-0 left-0 right-0 h-32 flex items-end justify-center gap-1 opacity-20">
                {[...Array(50)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="w-1 bg-secondary rounded-full"
                        animate={{
                            height: [20, Math.random() * 80 + 20, 20],
                        }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            delay: i * 0.05,
                        }}
                    />
                ))}
            </div>

            {/* Main content */}
            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Interactive Flute */}
                    <InteractiveFlute />

                    <motion.p
                        className="text-secondary font-medium tracking-[0.3em] uppercase text-sm mb-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        हार्टबीट्स म्यूज़िक स्टूडियो और अकादमी
                    </motion.p>

                    <motion.h1
                        className="text-4xl md:text-6xl lg:text-7xl font-serif text-primary-foreground leading-tight mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        Experience the{' '}
                        <span className="text-gradient-gold">Sacred Sound</span>
                        <br />of the Bansuri
                    </motion.h1>

                    <motion.p
                        className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10 font-light"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        Join Heartbeats - Music And Art academy & Studio.
                        Learn flute, guitar, singing, drums, and piano.
                    </motion.p>

                    <motion.div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                    >
                        <Link to={createPageUrl('Courses')}>
                            <Button
                                size="lg"
                                className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 rounded-full group"
                            >
                                Enroll in Classes
                                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Link to={createPageUrl('Shop')}>
                            <Button
                                size="lg"
                                className="bg-primary/90 hover:bg-primary text-primary-foreground text-lg px-8 py-6 rounded-full border border-primary-foreground/20 backdrop-blur-sm"
                            >
                                <Music className="mr-2 w-5 h-5" />
                                Explore Flutes
                            </Button>
                        </Link>
                        <Link to={createPageUrl('BookTrial')}>
                            <Button
                                size="lg"
                                className="bg-white/20 hover:bg-white/30 text-primary-foreground text-lg px-8 py-6 rounded-full backdrop-blur-md border border-white/40 shadow-lg"
                            >
                                <Play className="mr-2 w-5 h-5 fill-current" />
                                Book Trial Class
                            </Button>
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    className="absolute bottom-10 left-1/2 -translate-x-1/2"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex justify-center pt-2">
                        <motion.div
                            className="w-1.5 h-3 bg-secondary rounded-full"
                            animate={{ opacity: [1, 0.3, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
import React from 'react';
import { motion } from 'framer-motion';
import { Wind, Heart, Music2, Sparkles } from 'lucide-react';

const features = [
    {
        icon: Wind,
        title: "Naad Yoga",
        description: "Experience the meditation of sound, where breath becomes music and music becomes prayer."
    },
    {
        icon: Heart,
        title: "Guru-Shishya Parampara",
        description: "Learn through the sacred teacher-student bond, preserving centuries of oral tradition."
    },
    {
        icon: Music2,
        title: "Dhrupad Tradition",
        description: "The oldest and purest form of Hindustani classical music, dating back over 500 years."
    },
    {
        icon: Sparkles,
        title: "Spiritual Journey",
        description: "Beyond technique - discover the divine connection between breath, sound, and consciousness."
    }
];

export default function AboutSection() {
    return (
        <section className="py-24 px-4 bg-background pattern-mandala">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="text-accent font-medium tracking-widest uppercase text-sm mb-3">
                        Our Philosophy
                    </p>
                    <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">
                        About <span className="text-gradient-gold">Heartbeats</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
                        Heartbeats Academy is a sanctuary for those seeking to experience the art of
                        music through dedicated teaching. Here, music is
                        not just learned—it is experienced as a profound practice, a creative outlet, and a
                        path to inner peace.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="bg-card rounded-2xl p-8 h-full border border-border hover:border-secondary/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                                    <feature.icon className="w-7 h-7 text-primary group-hover:text-accent transition-colors" />
                                </div>
                                <h3 className="text-xl font-serif text-foreground mb-3">{feature.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>


            </div>
        </section>
    );
}
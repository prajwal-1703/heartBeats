import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';

// Frequencies for a soft, melodious octave (G4 Major scale)
// Sa, Re, Ga, Ma, Pa, Dha, Ni, Sa^
const swaras = [
    { name: 'सा', freq: 392.00 }, // G4 (Soft Soprano)
    { name: 'रे', freq: 440.00 }, // A4
    { name: 'ग', freq: 493.88 }, // B4
    { name: 'म', freq: 523.25 }, // C5
    { name: 'प', freq: 587.33 }, // D5
    { name: 'ध', freq: 659.25 }, // E5
    { name: 'नि', freq: 739.99 }, // F#5
    { name: 'सां', freq: 783.99 }, // G5
];

export default function InteractiveFlute() {
    const [activeHole, setActiveHole] = useState(null);

    // Advanced Web Audio API synthesis for a rich, warm, and smooth flute sound
    const playNote = useCallback((freq, index) => {
        setActiveHole(index);

        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;

            const audioCtx = new AudioContext();

            // 1. Warm Sound Generation (Mix of Sine and Triangle for Bamboo Tone)
            const osc1 = audioCtx.createOscillator(); // Main body (pure tone)
            osc1.type = 'sine';
            osc1.frequency.setValueAtTime(freq, audioCtx.currentTime);

            const osc2 = audioCtx.createOscillator(); // Wooden texture
            osc2.type = 'triangle';
            osc2.frequency.setValueAtTime(freq, audioCtx.currentTime);

            const osc3 = audioCtx.createOscillator(); // Breath overtone (an octave higher)
            osc3.type = 'sine';
            osc3.frequency.setValueAtTime(freq * 2, audioCtx.currentTime);

            // 2. Smooth Lowpass Filter (Removes any harsh/sharp digital edges)
            const filter = audioCtx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(freq * 2.5, audioCtx.currentTime);
            filter.Q.value = 1;

            // 3. Gentle Vibrato
            const lfo = audioCtx.createOscillator();
            lfo.type = 'sine';
            lfo.frequency.setValueAtTime(4.5, audioCtx.currentTime);

            const lfoGain = audioCtx.createGain();
            lfoGain.gain.setValueAtTime(0, audioCtx.currentTime);
            // Delay the vibrato so holding a note introduces the wobble organically
            lfoGain.gain.linearRampToValueAtTime(freq * 0.012, audioCtx.currentTime + 0.4);

            lfo.connect(lfoGain);
            lfoGain.connect(osc1.frequency);
            lfoGain.connect(osc2.frequency);
            lfoGain.connect(osc3.frequency);

            // 4. Volume Mixing
            const masterGain = audioCtx.createGain();
            const now = audioCtx.currentTime;

            // Mix levels (Sine is loudest, Triangle gives buzz, Overtone gives breath/whistle)
            const gain1 = audioCtx.createGain(); gain1.gain.value = 0.6;
            const gain2 = audioCtx.createGain(); gain2.gain.value = 0.15;
            const gain3 = audioCtx.createGain(); gain3.gain.value = 0.1;

            osc1.connect(gain1); gain1.connect(masterGain);
            osc2.connect(gain2); gain2.connect(masterGain);
            osc3.connect(gain3); gain3.connect(masterGain);

            // Route the combined organic sound through our smoothing filter
            masterGain.connect(filter);

            // 5. Volume Envelope (Smooth attack and release)
            const envGain = audioCtx.createGain();
            const attack = 0.15; // Soft attack, but slightly responsive
            const decay = 0.3;
            const sustain = 0.08; // Very pleasant and light volume
            const release = 1.5; // Beautiful lingering fade out

            envGain.gain.setValueAtTime(0, now);
            envGain.gain.linearRampToValueAtTime(0.12, now + attack); // Swell softly
            envGain.gain.linearRampToValueAtTime(sustain, now + attack + decay);
            envGain.gain.exponentialRampToValueAtTime(0.001, now + attack + decay + release);

            filter.connect(envGain);

            // 6. Echo / Spatial Depth
            const delay = audioCtx.createDelay();
            delay.delayTime.value = 0.3;
            const delayGain = audioCtx.createGain();
            delayGain.gain.value = 0.2;

            envGain.connect(audioCtx.destination);
            envGain.connect(delay);
            delay.connect(delayGain);
            delayGain.connect(audioCtx.destination);
            delayGain.connect(delay); // Sub-feedback to trace out the echo

            // Start playing all oscillators
            osc1.start(now);
            osc2.start(now);
            osc3.start(now);
            lfo.start(now);

            const stopTime = now + attack + decay + release + 0.5;
            osc1.stop(stopTime);
            osc2.stop(stopTime);
            osc3.stop(stopTime);
            lfo.stop(stopTime);

            setTimeout(() => {
                setActiveHole(null);
            }, 600);

        } catch (e) {
            console.error("Audio API not supported or blocked", e);
        }
    }, []);

    return (
        <div className="flex flex-col items-center mb-10 group">
            <div className="text-secondary/60 text-xs mb-4 opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest font-serif">
                Hover over the flute to play swaras
            </div>

            <motion.div
                animate={{ rotate: [0, 2, -2, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
            >
                {/* The Flute Body */}
                <div className="w-80 h-4 sm:w-96 sm:h-5 bg-gradient-to-r from-secondary/80 via-bamboo to-secondary rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.3)] relative border-b border-black/20">

                    {/* Mouthpiece / Embouchure hole */}
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-black/60 shadow-inner" />

                    {/* Binding Threads (decorative) */}
                    <div className="absolute left-10 top-0 bottom-0 w-1 bg-primary/40" />
                    <div className="absolute left-12 top-0 bottom-0 w-1 bg-primary/40" />

                    <div className="absolute right-6 top-0 bottom-0 w-1 bg-primary/40" />
                    <div className="absolute right-8 top-0 bottom-0 w-1 bg-primary/40" />

                    {/* Playing Holes */}
                    <div className="absolute top-1/2 -translate-y-1/2 left-20 right-10 flex justify-between px-2">
                        {swaras.map((swara, i) => (
                            <motion.button
                                key={i}
                                onClick={() => playNote(swara.freq, i)}
                                onMouseEnter={() => playNote(swara.freq, i)}
                                whileHover={{ scale: 1.5 }}
                                whileTap={{ scale: 0.8 }}
                                className="relative group/hole outline-none flex items-center justify-center cursor-pointer"
                            >
                                {/* The visual hole */}
                                <div
                                    className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full transition-all duration-200 ${activeHole === i
                                        ? "bg-accent shadow-[0_0_10px_var(--accent)]"
                                        : "bg-black/70 shadow-inner group-hover/hole:bg-black/50"
                                        }`}
                                />

                                {/* Floating Swara label */}
                                <motion.span
                                    className={`absolute -bottom-8 font-serif text-sm transition-opacity duration-300 ${activeHole === i ? "text-accent opacity-100" : "text-primary-foreground/50 opacity-0 group-hover/hole:opacity-100"
                                        }`}
                                    animate={activeHole === i ? { y: [0, -5], opacity: [1, 0] } : {}}
                                    transition={{ duration: 1 }}
                                >
                                    {swara.name}
                                </motion.span>
                            </motion.button>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

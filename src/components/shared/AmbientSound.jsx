import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AmbientSound() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [hasInteracted, setHasInteracted] = useState(false);
    const audioRef = useRef(null);

    useEffect(() => {
        // Set the volume to be very light in the background
        if (audioRef.current) {
            audioRef.current.volume = 0.15;
        }

        const handleInteraction = () => {
            if (!hasInteracted) {
                setHasInteracted(true);
            }
        };

        window.addEventListener('click', handleInteraction);
        window.addEventListener('scroll', handleInteraction);

        return () => {
            window.removeEventListener('click', handleInteraction);
            window.removeEventListener('scroll', handleInteraction);
        };
    }, [hasInteracted]);

    // Attempt to play on first interaction if they haven't manually paused it
    useEffect(() => {
        if (hasInteracted && audioRef.current && !isPlaying && !audioRef.current.paused) {
            // In a real app, you might want to auto-play after interaction.
            // But usually, it's better to let the user explicitely click the music button.
        }
    }, [hasInteracted]);

    const togglePlay = () => {
        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            audioRef.current.play().then(() => {
                setIsPlaying(true);
            }).catch((e) => {
                console.error("Audio playback failed:", e);
            });
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {/* Playing custom ambient flute file provided by the user */}
            <audio
                ref={audioRef}
                loop
                src="/audio/krishna-flute.mp3"
                preload="auto"
            />
            <motion.button
                onClick={togglePlay}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-4 py-3 rounded-full shadow-xl backdrop-blur-md border border-border/50 transition-colors ${isPlaying
                    ? 'bg-primary text-primary-foreground border-primary/50'
                    : 'bg-background/80 text-foreground hover:bg-muted'
                    }`}
                title="Toggle Ambient Flute"
            >
                <span className="relative flex h-3 w-3 mr-1">
                    {isPlaying && (
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    )}
                    <span className={`relative inline-flex rounded-full h-3 w-3 ${isPlaying ? 'bg-accent' : 'bg-muted-foreground'}`}></span>
                </span>

                {isPlaying ? (
                    <Volume2 className="w-5 h-5" />
                ) : (
                    <VolumeX className="w-5 h-5" />
                )}
            </motion.button>
        </div>
    );
}

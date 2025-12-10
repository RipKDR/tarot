import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';

interface ShuffleAnimationProps {
    onShuffleComplete: () => void;
}

export const ShuffleAnimation: React.FC<ShuffleAnimationProps> = ({ onShuffleComplete }) => {
    const [isStopping, setIsStopping] = useState(false);

    const handleStop = () => {
        setIsStopping(true);
        setTimeout(onShuffleComplete, 1500); // Allow animation to settle
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[500px] gap-12">
            <div className="relative w-48 h-80 perspective-1000">
                <AnimatePresence>
                    {!isStopping && (
                        <>
                            {[...Array(5)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    className="absolute inset-0 rounded-xl bg-bg-card border-2 border-accent-gold/30 shadow-xl bg-[url('/patterns/mystic-back.jpg')] bg-cover"
                                    initial={{ x: 0, y: 0, rotate: 0 }}
                                    animate={{
                                        x: [0, -40, 40, 0],
                                        y: [0, -10, 10, 0],
                                        rotate: [0, -5, 5, 0],
                                        zIndex: [i, i + 5, i]
                                    }}
                                    transition={{
                                        duration: 0.8,
                                        repeat: Infinity,
                                        delay: i * 0.1,
                                        ease: "easeInOut"
                                    }}
                                />
                            ))}
                        </>
                    )}
                </AnimatePresence>

                {/* Base Card */}
                <div className="absolute inset-0 rounded-xl bg-bg-card border-2 border-accent-gold/50 shadow-2xl bg-[url('/patterns/mystic-back.jpg')] bg-cover z-0" />
            </div>

            <div className="text-center space-y-4 z-10">
                <h3 className="font-serif text-2xl text-text-primary animate-pulse-gold">
                    Focus on your intention...
                </h3>
                <p className="text-text-secondary max-w-md mx-auto">
                    Visualize your question and let the cards shuffle until you feel ready.
                </p>

                <Button
                    variant="primary"
                    onClick={handleStop}
                    disabled={isStopping}
                    className="mt-4"
                >
                    {isStopping ? 'Aligned' : 'Draw Cards'}
                </Button>
            </div>
        </div>
    );
};

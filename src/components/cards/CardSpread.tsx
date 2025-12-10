import type { Spread } from '@/data/spreads'; // We'll fix this import if needed
import { TarotCard } from './TarotCard';
import type { TarotCard as CardType } from '@/data/tarotCards';
import { motion } from 'framer-motion';

interface CardSpreadProps {
    spread: Spread;
    drawnCards: { position: number; card: CardType; isReversed: boolean }[];
    isRevealed: boolean;
    onCardClick?: (card: CardType) => void;
}

export const CardSpread: React.FC<CardSpreadProps> = ({
    spread,
    drawnCards,
    isRevealed,
    onCardClick
}) => {
    // We'll use a simplified grid layout for now, but 
    // complex spreads like Celtic Cross might need absolute positioning.

    return (
        <div className="w-full min-h-[600px] flex items-center justify-center p-8">
            <div className="relative w-full max-w-5xl flex flex-wrap justify-center gap-8">
                {spread.positions.map((pos) => {
                    const drawn = drawnCards.find(c => c.position === pos.id);

                    return (
                        <motion.div
                            key={pos.id}
                            className="flex flex-col items-center gap-4"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: pos.id * 0.2 }}
                        >
                            {// Placeholder slot if no card yet
                                !drawn ? (
                                    <div className="w-48 h-80 rounded-xl border-2 border-dashed border-white/10 flex items-center justify-center">
                                        <span className="text-text-muted text-sm uppercase tracking-widest">{pos.name}</span>
                                    </div>
                                ) : (
                                    <div className="relative">
                                        <div className="absolute -top-8 w-full text-center text-accent-gold text-sm tracking-widest uppercase opacity-0 animate-fade-in" style={{ animationDelay: '1s' }}>
                                            {pos.name}
                                        </div>
                                        <TarotCard
                                            card={drawn.card}
                                            isRevealed={isRevealed}
                                            isReversed={drawn.isReversed}
                                            onClick={() => onCardClick?.(drawn.card)}
                                        />
                                    </div>
                                )
                            }
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

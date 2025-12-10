
import { SPREADS, type Spread } from '@/data/spreads';
import { motion } from 'framer-motion';

interface SpreadSelectorProps {
    onSelect: (spread: Spread) => void;
}

export const SpreadSelector: React.FC<SpreadSelectorProps> = ({ onSelect }) => {
    return (
        <div className="space-y-8 animate-slide-up">
            <div className="text-center space-y-2">
                <h2 className="font-serif text-4xl text-text-primary">Choose Your Path</h2>
                <p className="text-text-secondary">Select a spread that resonates with your current need.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
                {Object.values(SPREADS).map((spread) => (
                    <motion.div
                        key={spread.id}
                        onClick={() => onSelect(spread)}
                        className="group relative p-6 rounded-xl bg-bg-card border border-border-subtle hover:border-accent-gold hover:bg-bg-elevated cursor-pointer transition-all duration-300 hover:shadow-[0_0_25px_rgba(201,162,39,0.2)] overflow-hidden"
                        whileHover={{ y: -5 }}
                    >
                        {/* Background pattern */}
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <span className="text-6xl font-serif">{spread.cardCount}</span>
                        </div>

                        <h3 className="font-serif text-2xl text-text-primary mb-2 group-hover:text-accent-gold transition-colors">{spread.name}</h3>
                        <p className="text-sm text-text-secondary mb-4 line-clamp-2">{spread.description}</p>

                        <div className="flex items-center gap-2 text-xs text-text-muted uppercase tracking-wider">
                            <span className="w-2 h-2 rounded-full bg-accent-purple" />
                            {spread.cardCount} Cards
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

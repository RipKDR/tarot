
import { motion } from 'framer-motion';

interface DeckOption {
    id: 'classic' | 'botanical' | 'geometric';
    name: string;
    description: string;
}

const DECKS: DeckOption[] = [
    { id: 'classic', name: 'Classic Rider', description: 'Traditional symbolism' },
    { id: 'botanical', name: 'Midnight Flora', description: 'Nature spiritualism' },
    { id: 'geometric', name: 'Cosmic Geo', description: 'Abstract constellations' }
];

interface DeckSelectorProps {
    selectedDeck: string;
    onSelect: (deck: 'classic' | 'botanical' | 'geometric') => void;
}

export const DeckSelector: React.FC<DeckSelectorProps> = ({ selectedDeck, onSelect }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mx-auto p-4">
            {DECKS.map((deck) => (
                <motion.div
                    key={deck.id}
                    className={`
            relative p-6 rounded-xl cursor-pointer border-2 transition-all duration-300
            ${selectedDeck === deck.id
                            ? 'border-accent-gold bg-bg-elevated shadow-[0_0_20px_rgba(201,162,39,0.2)]'
                            : 'border-border-subtle bg-bg-card hover:border-text-secondary'}
          `}
                    onClick={() => onSelect(deck.id)}
                    whileHover={{ y: -5 }}
                >
                    <div className={`
            w-full h-48 rounded-lg mb-4 bg-bg-primary relative overflow-hidden
            ${deck.id === 'classic' ? 'bg-[url(/decks/classic-back.jpg)]' : ''}
          `}
                    >
                        {/* Visual Placeholder for Deck Back */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-30">
                            <div className={`w-12 h-12 border-2 ${selectedDeck === deck.id ? 'border-accent-gold' : 'border-white'}`} />
                        </div>
                    </div>

                    <h3 className={`font-serif text-xl mb-1 ${selectedDeck === deck.id ? 'text-accent-gold' : 'text-text-primary'}`}>
                        {deck.name}
                    </h3>
                    <p className="text-sm text-text-secondary">{deck.description}</p>

                    {selectedDeck === deck.id && (
                        <div className="absolute top-4 right-4 text-accent-gold">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                        </div>
                    )}
                </motion.div>
            ))}
        </div>
    );
};

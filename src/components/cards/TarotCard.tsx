
import { motion } from 'framer-motion';
import type { TarotCard as TarotCardType } from '@/data/tarotCards';

interface TarotCardProps {
    card: TarotCardType;
    isRevealed: boolean;
    isReversed?: boolean;
    onClick?: () => void;
    size?: 'sm' | 'md' | 'lg';
}

export const TarotCard: React.FC<TarotCardProps> = ({
    card,
    isRevealed,
    isReversed = false,
    onClick,
    size = 'md'
}) => {

    const dimensions = {
        sm: "w-24 h-40",
        md: "w-48 h-80",
        lg: "w-64 h-96"
    };

    return (
        <div
            className={`${dimensions[size]} perspective-1000 cursor-pointer group`}
            onClick={onClick}
        >
            <motion.div
                className="relative w-full h-full transform-style-3d transition-transform duration-700"
                animate={{
                    rotateY: isRevealed ? 180 : 0,
                }}
                whileHover={{ scale: 1.05, y: -10 }}
            >
                {/* Card Back */}
                <div className="absolute w-full h-full backface-hidden rounded-xl overflow-hidden border-2 border-accent-gold/30 bg-bg-card shadow-2xl">
                    <div className="w-full h-full bg-bg-card flex items-center justify-center relative overflow-hidden group-hover:shadow-[0_0_20px_rgba(201,162,39,0.2)] transition-shadow duration-500">
                        {/* CSS Geometric Pattern */}
                        <div className="absolute inset-0 opacity-20"
                            style={{
                                backgroundImage: `radial-gradient(circle at 50% 50%, ${'var(--accent-gold)'} 1px, transparent 1px)`,
                                backgroundSize: '24px 24px'
                            }}
                        />
                        <div className="absolute inset-2 border border-accent-gold/30 rounded-lg flex items-center justify-center">
                            <div className="w-24 h-24 border border-accent-gold/20 rotate-45 flex items-center justify-center">
                                <div className="w-16 h-16 border border-accent-gold/10 rotate-45" />
                            </div>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent opacity-80" />
                    </div>
                </div>

                {/* Card Front */}
                <div
                    className="absolute w-full h-full backface-hidden rounded-xl overflow-hidden border-2 border-accent-gold/50 bg-bg-card shadow-[0_0_30px_rgba(201,162,39,0.1)] rotate-y-180"
                    style={{
                        transform: `rotateY(180deg) ${isReversed ? 'rotate(180deg)' : ''}`
                    }}
                >
                    {/* Card Image / Content */}
                    <div className="w-full h-full flex flex-col p-4 bg-gradient-to-b from-bg-elevated to-bg-primary">

                        {/* Image Placeholder */}
                        <div className="flex-1 rounded-lg bg-bg-primary border border-white/5 relative overflow-hidden mb-4 group-inner">
                            <div className="absolute inset-0 flex items-center justify-center text-center p-4">
                                <span className="font-serif text-2xl text-text-muted opacity-20 user-select-none">
                                    {card.arcana === 'major' ? 'VI' : 'IV'}
                                </span>
                            </div>
                            {/* We would use an <img> here if we had assets */}
                            <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent opacity-60" />
                        </div>

                        {/* Card Text */}
                        <div className="text-center z-10">
                            <h3 className="font-serif text-accent-gold text-lg tracking-wide uppercase border-b border-accent-gold/20 pb-2 mb-1">
                                {card.name}
                            </h3>
                            <p className="text-xs text-text-secondary uppercase tracking-widest">
                                {isReversed ? 'Reversed' : 'Upright'}
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

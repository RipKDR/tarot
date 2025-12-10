import { motion } from 'framer-motion';

interface DropZoneProps {
    index: number;
    label?: string;
    isActive?: boolean;
    isFilled?: boolean;
}

export const DropZone = ({ label, isActive, isFilled }: DropZoneProps) => {
    return (
        <motion.div
            animate={{
                borderColor: isActive ? 'rgba(201, 162, 39, 0.8)' : 'rgba(201, 162, 39, 0.2)',
                scale: isActive ? 1.05 : 1,
                boxShadow: isActive ? '0 0 20px rgba(201, 162, 39, 0.2)' : 'none'
            }}
            className={`
                w-[120px] h-[200px] rounded-2xl 
                border-2 border-dashed
                flex items-center justify-center
                relative overflow-hidden
                transition-colors duration-300
                ${isFilled ? 'border-transparent' : 'bg-white/5'}
            `}
        >
            {/* Rune Background */}
            {!isFilled && (
                <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                    <div className="w-16 h-16 border-2 border-accent-gold rounded-full flex items-center justify-center">
                        <div className="text-3xl font-serif text-accent-gold">⟡</div>
                    </div>
                </div>
            )}

            {!isFilled && (
                <span className="text-xs uppercase tracking-widest text-accent-gold/50 font-semibold text-center px-2 relative z-10">
                    {label || "Place Card"}
                </span>
            )}
        </motion.div>
    );
};

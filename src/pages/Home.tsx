
import { Button } from '@/components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-16 pb-20 relative overflow-hidden">

            {/* Background Glows for Hero */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent-gold/10 blur-[120px] rounded-full pointer-events-none z-0" />

            {/* Hero Section */}
            <motion.div
                className="space-y-8 max-w-4xl mx-auto relative z-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-gold/30 bg-accent-gold/10 text-accent-gold text-xs tracking-[0.2em] uppercase backdrop-blur-md"
                >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-gold animate-pulse-gold" />
                    The Oracle Awaits
                </motion.div>

                <h1 className="font-serif text-6xl md:text-8xl text-text-primary leading-tight drop-shadow-lg">
                    Unveil Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-gold via-[#e8d595] to-accent-gold animate-shimmer">Destiny</span>
                </h1>

                <p className="text-xl md:text-2xl text-text-secondary font-light max-w-2xl mx-auto leading-relaxed">
                    Welcome to <span className="text-text-primary font-medium">Mystic Mirror</span>. An interactive sanctuary for self-reflection, guided by ancient wisdom and personalized to your unique journey.
                </p>

                <div className="flex flex-col md:flex-row gap-6 justify-center pt-8">
                    <Button
                        variant="primary"
                        onClick={() => navigate('/reading')}
                        className="text-lg px-12 py-6 rounded-full font-serif tracking-widest shadow-[0_0_40px_rgba(201,162,39,0.2)] hover:shadow-[0_0_60px_rgba(201,162,39,0.4)] border border-accent-gold/50"
                        whileHover={{ scale: 1.05 }}
                    >
                        <span className="relative z-10">Consult the Oracle</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                    </Button>

                    <Button
                        variant="ghost"
                        onClick={() => navigate('/journal')}
                        className="text-lg px-10 py-6 rounded-full border border-white/10 hover:bg-white/5 font-serif tracking-widest backdrop-blur-sm"
                    >
                        Open Grimoire
                    </Button>
                </div>
            </motion.div>

            {/* Daily Card Teaser */}
            <motion.div
                className="group relative w-full max-w-md mx-auto cursor-pointer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 1 }}
                onClick={() => navigate('/reading')}
                whileHover={{ y: -5 }}
            >
                <div className="absolute inset-0 bg-gradient-to-t from-accent-gold/20 to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="bg-bg-card/40 backdrop-blur-md border border-accent-gold/20 rounded-2xl p-6 md:p-8 hover:border-accent-gold/50 transition-colors relative z-10 flex items-center gap-6 text-left">
                    <div className="w-16 h-24 bg-bg-primary rounded-lg border border-accent-gold/30 relative overflow-hidden flex-shrink-0 shadow-lg group-hover:shadow-[0_0_15px_rgba(201,162,39,0.3)] transition-shadow">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(201,162,39,0.2),transparent_70%)] opacity-50" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-8 h-8 border border-accent-gold/20 rotate-45" />
                        </div>
                    </div>

                    <div>
                        <h2 className="font-serif text-xl text-text-primary mb-1 group-hover:text-accent-gold transition-colors">Card of the Day</h2>
                        <p className="text-text-secondary text-sm">Tap to reveal your daily guidance...</p>
                    </div>

                    <div className="ml-auto text-accent-gold opacity-50 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1 duration-300">
                        →
                    </div>
                </div>
            </motion.div>

        </div>
    );
};

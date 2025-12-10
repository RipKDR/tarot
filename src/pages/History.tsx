import { useEffect, useState } from 'react';
import { db, type SavedReading } from '@/services/database';
import { motion } from 'framer-motion';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

import { useNavigate } from 'react-router-dom';

export const History = () => {
    const [readings, setReadings] = useState<SavedReading[]>([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const loadReadings = async () => {
            const allReadings = await db.readings.orderBy('createdAt').reverse().toArray();
            setReadings(allReadings);
            setLoading(false);
        };
        loadReadings();
    }, []);

    return (
        <div className="container mx-auto px-4 py-12 max-w-5xl">
            <div className="text-center mb-16 space-y-4">
                <h1 className="font-serif text-5xl text-text-primary mb-2">Your Grimoire</h1>
                <p className="text-xl text-text-secondary font-light">A persistent record of your path through the cards.</p>
                <div className="w-24 h-1 bg-gradient-to-r from-transparent via-accent-gold/50 to-transparent mx-auto" />
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-20 space-y-4">
                    <div className="w-12 h-12 rounded-full border-2 border-accent-gold border-t-transparent animate-spin" />
                    <p className="text-accent-gold animate-pulse">Consulting the archives...</p>
                </div>
            ) : readings.length === 0 ? (
                <Card className="text-center py-20 border-border-subtle/50">
                    <p className="text-text-secondary text-lg mb-6">The pages are blank.</p>
                    <Button variant="primary" onClick={() => navigate('/reading')}>
                        Perform First Reading
                    </Button>
                </Card>
            ) : (
                <div className="grid gap-6">
                    {readings.map((reading) => (
                        <motion.div
                            key={reading.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <Card
                                hoverEffect
                                className="cursor-pointer group border-accent-gold/10 hover:border-accent-gold/40"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="font-serif text-2xl text-text-primary group-hover:text-accent-gold transition-colors relative z-10">
                                            {reading.question || "General Reading"}
                                        </h3>
                                        <span className="text-xs text-accent-gold/70 uppercase tracking-widest font-semibold mt-1 block relative z-10">
                                            {new Date(reading.createdAt).toLocaleDateString()} • {reading.spreadId} Spread
                                        </span>
                                        {/* Decorative Rune Background */}
                                        <div className="absolute top-4 right-4 text-6xl text-accent-gold/5 rotate-12 pointer-events-none group-hover:text-accent-gold/10 transition-colors">
                                            ⟡
                                        </div>
                                    </div>
                                    {/* Spacer/Grid fix if needed, or just standard flex behavior */}
                                </div>

                                <p className="text-text-secondary line-clamp-2 text-sm leading-relaxed border-l-2 border-accent-purple/30 pl-4">
                                    {reading.interpretation}
                                </p>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

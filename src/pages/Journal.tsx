import { useEffect, useState } from 'react';
import { db, type JournalEntry } from '@/services/database';
import { Button } from '@/components/ui/Button';
import { TextArea } from '@/components/ui/Input';
import { nanoid } from 'nanoid';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';

export const Journal = () => {
    const [entries, setEntries] = useState<JournalEntry[]>([]);
    const [newEntry, setNewEntry] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const loadEntries = async () => {
        const allEntries = await db.journalEntries.orderBy('createdAt').reverse().toArray();
        setEntries(allEntries);
    };

    useEffect(() => {
        loadEntries();
    }, []);

    const handleSubmit = async () => {
        if (!newEntry.trim()) return;
        setIsSubmitting(true);

        try {
            await db.journalEntries.add({
                id: nanoid(),
                createdAt: new Date(),
                content: newEntry,
                tags: []
            });
            setNewEntry('');
            loadEntries();
        } catch (e) {
            console.error(e);
        } finally {
            setIsSubmitting(false);
        }
    };


    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl">
            <div className="text-center mb-12 space-y-4">
                <h1 className="font-serif text-5xl text-text-primary drop-shadow-[0_0_15px_rgba(201,162,39,0.3)]">Personal Journal</h1>
                <p className="text-xl text-text-secondary font-light">Document your thoughts and track your spiritual growth.</p>
                <div className="w-24 h-1 bg-gradient-to-r from-transparent via-accent-gold/50 to-transparent mx-auto" />
            </div>

            {/* New Entry */}
            <Card className="mb-12 p-8 border-accent-gold/20">
                <TextArea
                    value={newEntry}
                    onChange={(e) => setNewEntry(e.target.value)}
                    placeholder="Reflect on your journey..."
                    className="mb-6 min-h-[150px] text-lg font-serif"
                />
                <div className="flex justify-end">
                    <Button
                        variant="primary"
                        onClick={handleSubmit}
                        isLoading={isSubmitting}
                        icon={<span>✎</span>}
                        className="rounded-full px-8 tracking-widest shadow-[0_0_15px_rgba(201,162,39,0.2)]"
                    >
                        Save Entry
                    </Button>
                </div>
            </Card>

            {/* Entry List */}
            <div className="space-y-6">
                {entries.map((entry) => (
                    <motion.div
                        key={entry.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <Card className="hover:border-accent-purple/40 transition-colors">
                            <div className="flex justify-between items-start mb-4 border-b border-border-subtle pb-4">
                                <span className="text-sm text-accent-gold font-medium tracking-wider">
                                    {new Date(entry.createdAt).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                </span>
                                <span className="text-xs text-text-muted font-mono">
                                    {new Date(entry.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                            <p className="text-text-primary whitespace-pre-wrap font-serif text-lg leading-relaxed text-opacity-90">{entry.content}</p>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

interface InterpretationProps {
    text: string;
    isLoading: boolean;
    onSave: () => void;
}

export const Interpretation: React.FC<InterpretationProps> = ({ text, isLoading, onSave }) => {
    const [displayedText, setDisplayedText] = useState('');

    // Simple typewriter effect
    useEffect(() => {
        if (!text || isLoading) return;

        let i = 0;
        const interval = setInterval(() => {
            setDisplayedText(() => {
                if (i >= text.length) {
                    clearInterval(interval);
                    return text;
                }
                i++;
                return text.slice(0, i);
            });
        }, 20); // Speed of typing

        return () => clearInterval(interval);
    }, [text, isLoading]);

    return (
        <Card className="w-full max-w-4xl mx-auto space-y-8 animate-fade-in p-8 md:p-12 border-accent-gold/20 bg-bg-elevated/60 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-accent-gold/10 pb-6">
                <h3 className="font-serif text-3xl text-accent-gold drop-shadow-md">The Oracle Speaks</h3>
                {isLoading && <span className="text-sm text-accent-gold/70 animate-pulse tracking-widest uppercase">Divining...</span>}
            </div>

            <div className="min-h-[200px] prose prose-invert prose-lg max-w-none">
                {isLoading ? (
                    <div className="space-y-4 opacity-50">
                        <div className="h-4 bg-accent-gold/10 rounded animate-pulse w-3/4" />
                        <div className="h-4 bg-accent-gold/10 rounded animate-pulse w-full" />
                        <div className="h-4 bg-accent-gold/10 rounded animate-pulse w-5/6" />
                    </div>
                ) : (
                    <p className="font-serif text-lg md:text-xl leading-relaxed whitespace-pre-wrap text-text-primary/90">{displayedText}</p>
                )}
            </div>

            {!isLoading && (
                <div className="flex justify-center pt-8 border-t border-accent-gold/10">
                    <Button variant="mystic" onClick={onSave} className="px-12 py-4 text-lg shadow-[0_0_20px_rgba(201,162,39,0.15)] hover:shadow-[0_0_30px_rgba(201,162,39,0.3)]">
                        Complete & Save Reading
                    </Button>
                </div>
            )}
        </Card>
    );
};

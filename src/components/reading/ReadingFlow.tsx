import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReadingStore } from '@/stores/readingStore';
import { IntentionInput } from './IntentionInput';
import { SpreadSelector } from './SpreadSelector';
import { ShuffleAnimation } from '@/components/cards/ShuffleAnimation';
import { Interpretation } from './Interpretation';
import { DeckSelector } from '@/components/cards/DeckSelector';
import { Button } from '@/components/ui/Button';
import { tarotCards } from '@/data/tarotCards';
import { generateInterpretation } from '@/services/gemini';
import { db } from '@/services/database';
import { nanoid } from 'nanoid';
import { DraggableCard } from '@/components/game/DraggableCard';
import { DropZone } from '@/components/game/DropZone';
import { TarotCard } from '@/components/cards/TarotCard';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/Card';

export const ReadingFlow = () => {
    const {
        stage, setStage,
        intention, setIntention,
        selectedSpread, setSpread,
        selectedDeck, setDeck,
        drawnCards, drawCard,
        interpretation, setInterpretation,
        resetReading
    } = useReadingStore();

    const [isGenerating, setIsGenerating] = useState(false);
    const navigate = useNavigate();

    // 1. Intention & Deck
    if (stage === 'intention') {
        return (
            <div className="w-full max-w-4xl mx-auto space-y-12 py-12 animate-fade-in relative z-10">
                <div className="text-center space-y-4">
                    <h1 className="font-serif text-5xl text-accent-gold drop-shadow-[0_0_15px_rgba(201,162,39,0.5)]">
                        Consult the Oracle
                    </h1>
                    <p className="text-xl text-text-secondary">Focus your energy. What do you seek?</p>
                </div>

                <IntentionInput
                    value={intention}
                    onChange={setIntention}
                    onSubmit={() => setStage('churn')}
                />

                <div className="border-t border-accent-gold/10 pt-12">
                    <h3 className="text-center text-accent-gold/50 uppercase tracking-[0.2em] text-sm mb-8">Choose Your Vessel</h3>
                    <DeckSelector selectedDeck={selectedDeck} onSelect={setDeck} />
                </div>
            </div>
        );
    }

    // 2. Select Spread
    if (stage === 'churn') {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center animate-fade-in">
                <h2 className="text-3xl font-serif text-text-primary mb-8">Select the Shape of Fate</h2>
                <SpreadSelector onSelect={(s) => { setSpread(s); setStage('shuffle'); }} />
            </div>
        );
    }

    // 3. Shuffle
    if (stage === 'shuffle') {
        return <ShuffleAnimation onShuffleComplete={() => setStage('draw')} />;
    }

    // 4. Draw & Reveal (GAME MODE)
    if (stage === 'draw' || stage === 'reveal') {
        const isComplete = selectedSpread && drawnCards.length === selectedSpread.positions.length;

        const handleCardDraw = () => {
            if (!selectedSpread || isComplete) return;

            // Find first empty position
            const existingPositions = new Set(drawnCards.map(d => d.position));
            const nextPos = selectedSpread.positions.find(p => !existingPositions.has(p.id));

            if (!nextPos) return;

            // Pick random card
            let randomId: number;
            do {
                randomId = Math.floor(Math.random() * 78);
            } while (drawnCards.some(c => c.cardId === randomId)); // Ensure unique

            drawCard({
                position: nextPos.id,
                cardId: randomId,
                isReversed: Math.random() > 0.8
            });
        };

        const handleInterpret = async () => {
            setStage('interpretation');
            setIsGenerating(true);

            // 1. Context
            const context = `User Intention: ${intention}`;

            // 2. Format Cards
            const cardSummary = drawnCards.map(d => {
                const card = tarotCards.find(c => c.id === d.cardId);
                const pos = selectedSpread?.positions.find(p => p.id === d.position);
                return `${pos?.name}: ${card?.name} (${d.isReversed ? 'Reversed' : 'Upright'}) - Meaning: ${card?.meaning.upright}`;
            }).join('\n');

            // 3. Call AI
            const result = await generateInterpretation({
                spreadType: selectedSpread?.name || 'Spread',
                userQuestion: intention,
                cardsWithPositions: cardSummary,
                contextBlock: context
            });

            setInterpretation(result);
            setIsGenerating(false);
        };

        return (
            <div className="w-full h-full flex flex-col relative">
                {/* Header Instruction */}
                <div className="text-center mb-8 pointer-events-none">
                    <h2 className="font-serif text-3xl text-text-primary mb-2 drop-shadow-md">
                        {isComplete ? "The Spread is Complete" : "Draw Your Cards"}
                    </h2>
                    <p className="text-text-secondary text-sm">
                        {isComplete ? "The energetic pathways are established." : "Drag from the deck to reveal your path."}
                    </p>
                </div>

                {/* Main Game Area */}
                <div className="flex-1 flex items-center justify-center gap-12 relative">

                    {/* The Deck (Draw Pile) */}
                    <div className="relative group perspective-1000">
                        {/* Stack visual effect */}
                        <div className="absolute top-2 left-2 w-[120px] h-[200px] rounded-2xl bg-bg-card border border-white/5" />
                        <div className="absolute top-1 left-1 w-[120px] h-[200px] rounded-2xl bg-bg-elevated border border-white/10" />

                        {/* Draggable Top Card */}
                        {!isComplete ? (
                            <DraggableCard
                                cardId="deck-top"
                                onDrop={handleCardDraw}
                            />
                        ) : (
                            <div className="w-[120px] h-[200px] rounded-2xl border-2 border-white/5 bg-white/5 flex items-center justify-center">
                                <span className="text-text-muted text-xs">Empty</span>
                            </div>
                        )}

                        <div className="absolute -bottom-8 w-full text-center text-xs text-text-muted tracking-widest uppercase opacity-50">
                            The Deck
                        </div>
                    </div>

                    {/* The Spread (Drop Targets) */}
                    <div className="flex flex-wrap justify-center gap-6 max-w-4xl p-8 bg-bg-elevated/30 rounded-[3rem] border border-white/5 backdrop-blur-md">
                        {selectedSpread?.positions.map((pos) => {
                            const drawn = drawnCards.find(c => c.position === pos.id);

                            return (
                                <div key={pos.id} className="flex flex-col items-center gap-3 relative">
                                    <div className="relative w-[120px] h-[200px]">
                                        {!drawn ? (
                                            <DropZone
                                                index={pos.id}
                                                label={pos.name}
                                                isActive={!isComplete} // Highlight next? Maybe just keep generic
                                            />
                                        ) : (
                                            <motion.div
                                                initial={{ opacity: 0, y: -20, rotateY: 180 }}
                                                animate={{ opacity: 1, y: 0, rotateY: 0 }}
                                                transition={{ duration: 0.6, type: "spring" }}
                                            >
                                                <TarotCard
                                                    card={tarotCards.find(c => c.id === drawn.cardId)!}
                                                    isRevealed={true}
                                                    isReversed={drawn.isReversed}
                                                />
                                            </motion.div>
                                        )}
                                    </div>
                                    <span className="text-[10px] text-accent-gold/70 uppercase tracking-widest font-bold">
                                        {pos.name}
                                    </span>
                                </div>
                            );
                        })}
                    </div>

                </div>

                {/* Actions */}
                <div className="h-24 flex items-center justify-center">
                    <AnimatePresence>
                        {isComplete && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                            >
                                <Button
                                    variant="primary"
                                    onClick={handleInterpret}
                                    className="px-12 py-6 text-xl rounded-full font-serif tracking-widest shadow-[0_0_30px_rgba(201,162,39,0.3)] hover:shadow-[0_0_50px_rgba(201,162,39,0.6)] border border-accent-gold/40"
                                    icon={<span>✨</span>}
                                >
                                    Review Interpretation
                                </Button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        );
    }

    // 5. Interpretation
    if (stage === 'interpretation') {
        const handleSave = async () => {
            try {
                await db.readings.add({
                    id: nanoid(),
                    createdAt: new Date(),
                    spreadId: selectedSpread?.id || 'unknown',
                    question: intention,
                    cards: drawnCards,
                    interpretation: interpretation,
                    deckUsed: selectedDeck
                });
                alert("Reading saved to your Grimoire.");
                setStage('complete');
            } catch (e) {
                console.error(e);
            }
        };

        return (
            <div className="w-full h-full flex flex-col items-center p-8 overflow-y-auto custom-scrollbar">
                <div className="w-full max-w-6xl flex gap-12">
                    {/* Left: Cards Visual */}
                    <div className="w-1/3 flex flex-col gap-4 sticky top-0">
                        <h3 className="text-accent-gold text-lg font-serif">Your Spread</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {drawnCards.map(d => (
                                <div key={d.position} className="flex flex-col items-center">
                                    <div className="transform scale-75 origin-top">
                                        <TarotCard
                                            card={tarotCards.find(c => c.id === d.cardId)!}
                                            isRevealed={true}
                                            isReversed={d.isReversed}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Interpretation */}
                    <div className="w-2/3">
                        <Interpretation
                            text={interpretation}
                            isLoading={isGenerating}
                            onSave={handleSave}
                        />
                    </div>
                </div>
            </div>
        );
    }

    if (stage === 'complete') {
        return (
            <div className="flex items-center justify-center min-h-[50vh] animate-fade-in z-10">
                <Card className="text-center p-12 max-w-2xl border-accent-gold/30 bg-bg-elevated/80 backdrop-blur-xl">
                    <h2 className="font-serif text-5xl text-accent-gold mb-6 drop-shadow-md">Reading Complete</h2>
                    <p className="text-xl text-text-secondary mb-8 font-light">Your guidance has been recorded in the Grimoire.</p>
                    <div className="flex justify-center gap-6">
                        <Button
                            variant="secondary"
                            onClick={resetReading}
                            className="rounded-full px-8 py-4 border border-white/10 hover:bg-white/5 tracking-widest"
                        >
                            New Reading
                        </Button>
                        <Button
                            variant="primary"
                            onClick={() => navigate('/')}
                            className="rounded-full px-8 py-4 shadow-[0_0_20px_rgba(201,162,39,0.2)] tracking-widest"
                        >
                            Return Home
                        </Button>
                    </div>
                </Card>
            </div>
        )
    }

    return <div>Unknown Stage</div>;
};


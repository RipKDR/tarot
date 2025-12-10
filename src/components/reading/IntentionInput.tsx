
import { TextArea } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

interface IntentionInputProps {
    value: string;
    onChange: (value: string) => void;
    onSubmit: () => void;
}

export const IntentionInput: React.FC<IntentionInputProps> = ({ value, onChange, onSubmit }) => {
    return (
        <div className="flex flex-col items-center justify-center max-w-2xl mx-auto space-y-8 animate-fade-in">
            <div className="text-center space-y-4">
                <h2 className="font-serif text-4xl text-text-primary">Set Your Intention</h2>
                <p className="text-text-secondary">
                    What is weighing on your heart today? The cards answer best when the question is clear.
                </p>
            </div>

            <TextArea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="e.g., What should I focus on for my career transition? or simply 'General Guidance'"
                className="min-h-[150px] text-lg text-center p-6 bg-bg-card/50 backdrop-blur-sm border-accent-gold/30 focus:border-accent-gold"
            />

            <Button onClick={onSubmit} variant="primary" className="w-full md:w-auto px-12">
                Begin Reading
            </Button>
        </div>
    );
};

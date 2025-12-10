import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useNavigate } from 'react-router-dom';

export const Settings = () => {
    const navigate = useNavigate();
    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl">
            <div className="text-center mb-12 space-y-4">
                <h1 className="font-serif text-5xl text-text-primary drop-shadow-[0_0_15px_rgba(201,162,39,0.3)]">Settings</h1>
                <p className="text-xl text-text-secondary font-light">Customize your mystic experience.</p>
                <div className="w-24 h-1 bg-gradient-to-r from-transparent via-accent-gold/50 to-transparent mx-auto" />
            </div>

            <Card className="p-12 text-center border-accent-gold/20">
                <div className="mb-6 opacity-30 text-6xl">⚙️</div>
                <h2 className="font-serif text-2xl text-text-primary mb-4">Preferences Coming Soon</h2>
                <p className="text-text-secondary mb-8 max-w-md mx-auto">
                    Future updates will allow you to change decks, adjust animation speeds, and export your grimoire.
                </p>
                <Button variant="secondary" onClick={() => navigate('/')}>
                    Return to Shrine
                </Button>
            </Card>
        </div>
    )
}

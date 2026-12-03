import { useState } from 'react';
import Button from '../Buttons/Button';
import Input from '../Input/Input';

export default function NameForm({ onSubmit, onRestart }) {
    const [playerName, setPlayerName] = useState('');

    function handleSubmit() {
        if(playerName.trim() === '') return ;
        onSubmit(playerName.trim());
    }

    return (
        <>
        <div className="flex flex-col gap-4">
            <Input 
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Tavo vardas"
            />
            <div className="flex gap-3">
            <Button variant = "secondary" className="flex-1" onClick={onRestart}>
                Žaisti dar kartą
            </Button>
            <Button variant = "primary" className="flex-1" onClick={handleSubmit}>
                Išsaugoti rezultatą
            </Button>
            </div>
        </div>
        </>
    );
}
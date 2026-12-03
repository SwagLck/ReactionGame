import { useState } from 'react';
import BaseButton from '../../atoms/Buttons/BaseButton';
import Input from '../../atoms/Input/Input';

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
            <BaseButton variant = "secondary" className="flex-1" onClick={onRestart}>
                Žaisti dar kartą
            </BaseButton>
            <BaseButton variant = "primary" className="flex-1" onClick={handleSubmit}>
                Išsaugoti rezultatą
            </BaseButton>
            </div>
        </div>
        </>
    );
}
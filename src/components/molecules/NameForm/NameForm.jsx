import { useState } from 'react';
import BaseButton from '../../atoms/Buttons/BaseButton';
import Input from '../../atoms/Input/Input';
import { RefreshIcon, CheckIcon } from '../../atoms/Icons/Icons';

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
                <RefreshIcon />
                Žaisti dar kartą
            </BaseButton>
            <BaseButton variant = "primary" className="flex-1" onClick={handleSubmit}>
                <CheckIcon />
                Išsaugoti rezultatą
            </BaseButton>
            </div>
        </div>
        </>
    );
}
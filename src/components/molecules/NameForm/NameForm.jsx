import { useState } from 'react';
import BaseButton from '../../atoms/Buttons/BaseButton';
import Input from '../../atoms/Input/Input';
import { RefreshIcon, CheckIcon } from '../../atoms/Icons/Icons';

export default function NameForm({ onSubmit, onRestart, error }) {
    const [playerName, setPlayerName] = useState('');

    function handleChange(e) {
        const onlyLetters = e.target.value.replace(/[^a-zA-Z]/g, '').slice(0,20);
        setPlayerName(onlyLetters);
    }

    function handleSubmit() {
        if(playerName.trim() === '') return ;
        onSubmit(playerName.trim());
    }

    return (
        <>
        <div className="flex flex-col gap-4">
            <Input 
                value={playerName}
                onChange= {handleChange}
                placeholder="Tavo vardas"
            />

            {error && <p className="text-game-miss">{error}</p>}

            <div className="flex gap-3">
            <BaseButton variant = "secondary" className="flex-1" onClick={onRestart}>
                <RefreshIcon />
                Žaisti dar kartą
            </BaseButton>
            <BaseButton variant = "primary" className="flex-1" onClick={handleSubmit} disabled={playerName === ''}>
                <CheckIcon />
                Išsaugoti rezultatą
            </BaseButton>
            </div>
        </div>
        </>
    );
}
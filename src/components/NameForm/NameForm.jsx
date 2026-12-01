import { useState } from 'react';
import Button from '../Buttons/Button';
import Input from '../Input/Input';

export default function NameForm({ onSubmit }) {
    const [playerName, setPlayerName] = useState('');

    function handleSubmit() {
        if(playerName.trim() === '') return ;
        onSubmit(playerName.trim());
    }

    return (
        <>
        <Input 
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            placeholder="Your name"
        />
        <Button onClick={handleSubmit}>Save</Button>
        </>
    );
}
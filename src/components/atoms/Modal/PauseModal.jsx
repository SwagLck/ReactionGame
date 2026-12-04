import Modal from './BaseModal';
import Button from '../Buttons/BaseButton';
import Badge from '../Badge/Badge';
import KeyHint from '../KeyHint/KeyHint';

import { PlayIcon, ArrowLeftIcon } from '../../atoms/Icons/Icons';

export default function PauseModal({
    score,
    maxClicks,
    average,
    onResume,
    onRestart,
    onExit,
}) {
    return(
        <Modal className="flex flex-col items-center gap-6 text-center">
            <div className="flex size-24 items-center justify-center gap-2 rounded-full border border-accent-secondary bg-accent-secondary-subtle">
                <span className="h-8 w-1 rounded-full bg-accent-secondary" />
                <span className="h-8 w-1 rounded-full bg-accent-secondary" />
            </div>

            <h2 className="text-5xl font-bold text-text-primary">Pauzė</h2>

            <p className="max-w-md text-lg text-text-muted">
                Žaidimas sustabdytas – laikas neskaičiuojamas. Tęsk, kai būsi pasiruošęs.
            </p>

            <div className="flex gap-3">
                <Badge tone="info">
                    Paspaudimas {score + 1} / {maxClicks}
                </Badge>
                <Badge tone="netural">Vidurkis {average ?? '-'} ms</Badge>
            </div>

            <div className="flex w-full flex-col gap-4">
                <Button className="w-full" onClick={onResume}>
                    <PlayIcon className="h-45 w-3.75 text-text-primary" />
                    Tęsti
                </Button>
                <Button variant="secondary" className="w-full" onClick={onRestart}>
                    Pradėti iš naujo
                </Button>
            </div>

            <Button variant="text" onClick={onExit}>
                <ArrowLeftIcon />
                Išeiti į pradžią
            </Button>

            <KeyHint keyName="Esc">tęsti žaidimą</KeyHint>
        </Modal>
    );
}
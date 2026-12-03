import Card from '../../atoms/Cards/Card';
import Label from '../../atoms/Label/Label';

export default function AttemptsCard({ attempts, best }) {
    return(
        <Card>
            <Label>Bandymai</Label>

            <ul className="mt-4">
                {attempts.map(({ number, time }) => {
                    const isEmpty = time === null;

                    let valueColor = 'text-text-primary';
                    if(isEmpty) valueColor = 'text-text-disabled';
                    else if (time === best) valueColor = 'text-accent-primary';

                    return (
                        <li
                            key={number}
                            className="flex items-center justify-between border-b border-border-subtle py-4 font-mono last:border-b-0"
                        >
                            <span className={isEmpty ? 'text-text-disabled' : 'text-text-muted'}>
                                #{String(number).padStart(2, '0')}
                            </span>
                            <span className={`text-xl font-bold ${valueColor}`}>
                                {isEmpty ? '-' : time} ms
                            </span>
                        </li>
                    );
                })}
            </ul>
        </Card>
    );
}
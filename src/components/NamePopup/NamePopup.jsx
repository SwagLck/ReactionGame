import NameForm from '../NameForm/NameForm';

export default function NamePopup({ average, onSubmit }) {
    return (
        <div className="popup">
            <div className="rezultatas">Rezultatas: {average}</div>
            <NameForm onSubmit={onSubmit} />
        </div>
    );
}
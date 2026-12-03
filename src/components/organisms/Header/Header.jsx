import Logo from '../../molecules/Logo/Logo';

export default function Header({ children, right }) {
    return (
        <header className="grid grid-cols-3 items-center px-12 py-8">
            <Logo />

            <div className="justify-self-center">
                {children}
            </div>

            <div className="justify-self-end">{right}</div>
        </header>
    );
}
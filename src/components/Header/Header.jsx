import Logo from '../Logo/Logo';

export default function Header({ children }) {
    return (
        <header className="grid grid-cols-3 items-center px-12 py-8">
            <Logo />

            <div className="justify-self-center">
                {children}
            </div>
        </header>
    );
}
import Background from '../../atoms/Background/Background';

export default function GameLayout({ header, left, center, right, footer, modals }) {
  return (
    <>
      <Background />

      <div className="flex min-h-screen flex-col">
        {header}

        <main className="flex flex-1 items-center justify-center gap-18 px-6 pb-6 pt-28">
          {left}
          {center}
          {right}
        </main>

        {footer}
      </div>

      {modals}
    </>
  );
}
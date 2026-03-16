interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-full p-6 bg-white">
      <div className="text-center max-w-sm">
        <h1 className="text-4xl font-bold text-black mb-2">Soc Ops</h1>
        <p className="text-base text-neutral-700 mb-12">Social Bingo</p>
        
        <div className="bg-neutral-50 p-8 mb-12 border border-neutral-200">
          <h2 className="font-bold text-black mb-4">How to play</h2>
          <ul className="text-left text-neutral-700 text-sm space-y-2">
            <li>• Find people who match the questions</li>
            <li>• Tap a square when you find a match</li>
            <li>• Get 5 in a row to win!</li>
          </ul>
        </div>

        <button
          onClick={onStart}
          className="w-full bg-black text-white font-semibold py-3 px-8 rounded-sm text-base active:bg-neutral-900 transition-colors duration-150"
        >
          Start Game
        </button>
      </div>
    </div>
  );
}

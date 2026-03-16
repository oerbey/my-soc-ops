interface BingoModalProps {
  onDismiss: () => void;
}

export function BingoModal({ onDismiss }: BingoModalProps) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div className="bg-white p-8 max-w-sm w-full text-center border border-neutral-200">
        <h2 className="text-3xl font-bold text-black mb-3">5 IN A ROW</h2>
        <p className="text-neutral-700 text-base mb-8">You completed a line!</p>
        
        <button
          onClick={onDismiss}
          className="w-full bg-black text-white font-semibold py-3 px-6 rounded-sm active:bg-neutral-900 transition-colors duration-150"
        >
          Keep Playing
        </button>
      </div>
    </div>
  );
}

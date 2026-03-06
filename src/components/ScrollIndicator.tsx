'use client';

export default function ScrollIndicator() {
  return (
    <div className="fixed right-6 bottom-8 z-40 hidden md:flex flex-col items-center gap-2">
      {/* Animated scroll line */}
      <div className="w-0.5 h-12 bg-white/10 rounded-full overflow-hidden relative">
        <div
          className="w-full h-3 bg-gold/60 rounded-full absolute"
          style={{
            animation: 'scrollPulse 2s ease-in-out infinite',
          }}
        />
      </div>
      <span
        className="text-white/30 text-[0.6rem] tracking-[0.2em] uppercase"
        style={{ fontFamily: 'var(--font-mono)', writingMode: 'vertical-rl' }}
      >
        Scroll
      </span>

      <style jsx>{`
        @keyframes scrollPulse {
          0% { top: 0; opacity: 0; }
          30% { opacity: 1; }
          70% { opacity: 1; }
          100% { top: calc(100% - 12px); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

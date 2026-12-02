const BARS = [
  { delay: "0s", duration: "1.1s" },
  { delay: "0.18s", duration: "0.9s" },
  { delay: "0.05s", duration: "1.3s" },
  { delay: "0.3s", duration: "1s" },
  { delay: "0.12s", duration: "1.2s" },
  { delay: "0.36s", duration: "0.95s" },
  { delay: "0.22s", duration: "1.15s" },
  { delay: "0.08s", duration: "1s" },
  { delay: "0.28s", duration: "1.25s" },
];

/** Decorative voice-waveform motif; carries no information, so it is hidden from assistive tech. */
export function VoiceWave({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-flex h-5 items-center gap-[3px] ${className}`}>
      {BARS.map((bar, index) => (
        <span
          key={index}
          className="voice-bar h-full w-[2px] rounded-full bg-gradient-to-b from-teal-300 to-indigo-400"
          style={{ animationDelay: bar.delay, animationDuration: bar.duration }}
        />
      ))}
    </span>
  );
}

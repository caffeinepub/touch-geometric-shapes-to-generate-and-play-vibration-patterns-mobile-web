interface Shape {
  id: string;
  label: string;
  imageSrc: string;
}

interface ShapeTileProps {
  shape: Shape;
  isActive: boolean;
  onTap: () => void;
}

export default function ShapeTile({ shape, isActive, onTap }: ShapeTileProps) {
  return (
    <button
      onClick={onTap}
      className={`
        group relative flex flex-col items-center justify-center
        p-6 sm:p-8 rounded-2xl border-2 transition-all duration-200
        focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring
        ${
          isActive
            ? 'bg-primary border-primary shadow-lg scale-95'
            : 'bg-card border-border hover:border-primary/50 hover:shadow-md active:scale-95'
        }
      `}
      aria-label={`${shape.label} - Tap to play vibration pattern`}
      aria-pressed={isActive}
    >
      {/* Shape Image */}
      <div className="w-24 h-24 sm:w-32 sm:h-32 mb-3 sm:mb-4 flex items-center justify-center">
        <img
          src={shape.imageSrc}
          alt={shape.label}
          className={`w-full h-full object-contain transition-all duration-200 ${
            isActive
              ? 'brightness-0 invert'
              : 'opacity-80 group-hover:opacity-100 group-hover:scale-110'
          }`}
        />
      </div>

      {/* Shape Label */}
      <span
        className={`text-base sm:text-lg font-semibold transition-colors ${
          isActive ? 'text-primary-foreground' : 'text-foreground'
        }`}
      >
        {shape.label}
      </span>

      {/* Active Indicator */}
      {isActive && (
        <div className="absolute inset-0 rounded-2xl border-4 border-primary animate-pulse pointer-events-none" />
      )}
    </button>
  );
}

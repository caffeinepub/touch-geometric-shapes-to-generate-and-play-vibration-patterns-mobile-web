import { Button } from '@/components/ui/button';
import { Square, RotateCcw } from 'lucide-react';

interface VibrationControlsProps {
  onStop: () => void;
  onReplay: () => void;
  canReplay: boolean;
  isActive: boolean;
}

export default function VibrationControls({
  onStop,
  onReplay,
  canReplay,
  isActive,
}: VibrationControlsProps) {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
      <Button
        onClick={onStop}
        disabled={!isActive}
        variant="destructive"
        size="lg"
        className="w-full sm:w-auto min-w-[140px] text-base font-semibold"
      >
        <Square className="w-5 h-5 mr-2" />
        Stop
      </Button>

      <Button
        onClick={onReplay}
        disabled={!canReplay}
        variant="outline"
        size="lg"
        className="w-full sm:w-auto min-w-[140px] text-base font-semibold border-2"
      >
        <RotateCcw className="w-5 h-5 mr-2" />
        Replay
      </Button>
    </div>
  );
}

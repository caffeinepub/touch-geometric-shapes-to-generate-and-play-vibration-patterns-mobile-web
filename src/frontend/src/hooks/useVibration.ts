import { useState, useCallback, useRef, useEffect } from 'react';

interface VibrationPattern {
  pattern: number[];
  duration: number;
}

const vibrationPatterns: Record<string, VibrationPattern> = {
  circle: {
    pattern: [200, 100, 200, 100, 200],
    duration: 700,
  },
  square: {
    pattern: [100, 50, 100, 50, 100, 50, 100],
    duration: 550,
  },
  triangle: {
    pattern: [150, 100, 150, 100, 150],
    duration: 650,
  },
  hexagon: {
    pattern: [80, 40, 80, 40, 80, 40, 80, 40, 80, 40, 80],
    duration: 680,
  },
};

export function useVibration() {
  const [activeShape, setActiveShape] = useState<string | null>(null);
  const [lastShape, setLastShape] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [isSupported, setIsSupported] = useState<boolean>(true);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Check vibration API support on mount
  useEffect(() => {
    if (!navigator.vibrate) {
      setIsSupported(false);
      setStatusMessage(
        'Vibration is not supported in this browser. Try opening this app on a mobile device with Chrome or Safari.'
      );
    }
  }, []);

  const clearActiveTimeout = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const play = useCallback(
    (shapeId: string) => {
      if (!navigator.vibrate) {
        setStatusMessage(
          'Vibration is not supported in this browser. Try opening this app on a mobile device.'
        );
        return;
      }

      const patternData = vibrationPatterns[shapeId];
      if (!patternData) {
        setStatusMessage(`Unknown shape: ${shapeId}`);
        return;
      }

      // Clear any existing timeout
      clearActiveTimeout();

      // Stop any ongoing vibration
      navigator.vibrate(0);

      // Start new vibration
      try {
        const success = navigator.vibrate(patternData.pattern);
        if (success) {
          setActiveShape(shapeId);
          setLastShape(shapeId);
          setStatusMessage(`Playing ${shapeId} pattern...`);

          // Clear active state after pattern completes
          timeoutRef.current = setTimeout(() => {
            setActiveShape(null);
            setStatusMessage('');
          }, patternData.duration);
        } else {
          setStatusMessage('Vibration was blocked. Please check your device settings.');
        }
      } catch (error) {
        setStatusMessage('Failed to play vibration. Please try again.');
        console.error('Vibration error:', error);
      }
    },
    [clearActiveTimeout]
  );

  const stop = useCallback(() => {
    if (!navigator.vibrate) return;

    clearActiveTimeout();
    navigator.vibrate(0);
    setActiveShape(null);
    setStatusMessage('Vibration stopped.');

    // Clear status message after a short delay
    setTimeout(() => setStatusMessage(''), 2000);
  }, [clearActiveTimeout]);

  const replay = useCallback(() => {
    if (lastShape) {
      play(lastShape);
    }
  }, [lastShape, play]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearActiveTimeout();
      if (navigator.vibrate) {
        navigator.vibrate(0);
      }
    };
  }, [clearActiveTimeout]);

  return {
    play,
    stop,
    replay,
    activeShape,
    lastShape,
    statusMessage,
    canReplay: !!lastShape && !activeShape,
    isSupported,
  };
}

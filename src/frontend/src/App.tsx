import { useState } from 'react';
import ShapeGrid from './components/ShapeGrid';
import VibrationControls from './components/VibrationControls';
import { useVibration } from './hooks/useVibration';
import { usePWAInstall } from './hooks/usePWAInstall';
import { Smartphone, Download, Info } from 'lucide-react';
import { Button } from './components/ui/button';
import { Alert, AlertDescription, AlertTitle } from './components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';

interface Shape {
  id: string;
  label: string;
  imageSrc: string;
}

const shapes: Shape[] = [
  { id: 'circle', label: 'Circle', imageSrc: '/assets/generated/shape-circle.dim_256x256.png' },
  { id: 'square', label: 'Square', imageSrc: '/assets/generated/shape-square.dim_256x256.png' },
  { id: 'triangle', label: 'Triangle', imageSrc: '/assets/generated/shape-triangle.dim_256x256.png' },
  { id: 'hexagon', label: 'Hexagon', imageSrc: '/assets/generated/shape-hexagon.dim_256x256.png' },
];

function App() {
  const { play, stop, replay, activeShape, statusMessage, canReplay, isSupported } = useVibration();
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [showInstallGuide, setShowInstallGuide] = useState(false);

  const handleInstall = async () => {
    const success = await install();
    if (!success) {
      setShowInstallGuide(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6 sm:py-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Smartphone className="w-8 h-8 text-primary" />
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              Vibration Patterns
            </h1>
          </div>
          <p className="text-center text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto">
            Tap any shape to feel its unique vibration pattern. Each shape creates a different rhythm.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8 sm:py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Install Section */}
          {!isInstalled && (isInstallable || showInstallGuide) && (
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="w-5 h-5" />
                  Install App
                </CardTitle>
                <CardDescription>
                  Install this app on your device for quick access and offline use
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {isInstallable && (
                  <Button onClick={handleInstall} className="w-full sm:w-auto" size="lg">
                    <Download className="w-4 h-4 mr-2" />
                    Install Now
                  </Button>
                )}
                
                {(showInstallGuide || !isInstallable) && (
                  <div className="space-y-3">
                    <Alert>
                      <Info className="h-4 w-4" />
                      <AlertTitle>Installation Instructions</AlertTitle>
                      <AlertDescription className="mt-2 space-y-2 text-sm">
                        <div>
                          <strong>Android Chrome:</strong>
                          <ol className="list-decimal list-inside mt-1 space-y-1 ml-2">
                            <li>Tap the menu (three dots) in the top right</li>
                            <li>Select "Install app" or "Add to Home screen"</li>
                            <li>Follow the prompts to install</li>
                          </ol>
                        </div>
                        <div>
                          <strong>iOS Safari:</strong>
                          <ol className="list-decimal list-inside mt-1 space-y-1 ml-2">
                            <li>Tap the Share button (square with arrow)</li>
                            <li>Scroll down and tap "Add to Home Screen"</li>
                            <li>Tap "Add" to confirm</li>
                          </ol>
                        </div>
                      </AlertDescription>
                    </Alert>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Status Message */}
          {statusMessage && (
            <div
              className={`p-4 rounded-lg border text-center text-sm sm:text-base ${
                isSupported
                  ? 'bg-accent/50 border-accent text-accent-foreground'
                  : 'bg-destructive/10 border-destructive/20 text-destructive'
              }`}
            >
              {statusMessage}
            </div>
          )}

          {/* Shape Grid */}
          <ShapeGrid shapes={shapes} onShapeTap={play} activeShapeId={activeShape} />

          {/* Controls */}
          <VibrationControls
            onStop={stop}
            onReplay={replay}
            canReplay={canReplay}
            isActive={!!activeShape}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-auto">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} · Built with love using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'vibration-patterns'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

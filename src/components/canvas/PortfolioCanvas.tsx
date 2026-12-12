import { useState, useEffect, Component, Suspense, type ReactNode, type MutableRefObject } from 'react';
import { Canvas } from '@react-three/fiber';
import { AvatarScene } from './AvatarScene';
import { StandardVisualScene } from './StandardVisualScene';

interface PortfolioCanvasProps {
  scrollProgressRef: MutableRefObject<number>;
  mouseRef: MutableRefObject<{ x: number; y: number }>;
}

// React Error Boundary to catch any WebGL context loss or shader crash
interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.warn('[PortfolioCanvas] Canvas runtime issue caught, gracefully rendering standard visual stage:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function PortfolioCanvas({
  scrollProgressRef,
  mouseRef,
}: PortfolioCanvasProps) {
  const [hasWebGL, setHasWebGL] = useState<boolean | null>(null);

  // Multi-tier WebGL capability detection
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');
      
      const supported = !!gl;
      setHasWebGL(supported);
    } catch {
      setHasWebGL(false);
    }
  }, []);

  // Standard Visual Layout fallback that renders cleanly on systems without WebGL
  const standardLayout = (
    <StandardVisualScene
      scrollProgress={scrollProgressRef.current}
      mouse={mouseRef.current}
    />
  );

  // If WebGL is not available, render universal standard layout
  if (hasWebGL === false) {
    return standardLayout;
  }

  // 3D WebGL mode: Upper-Body Avatar with head/eye tracking + Storytelling 3D Cap
  return (
    <CanvasErrorBoundary fallback={standardLayout}>
      <div className="fixed inset-0 pointer-events-none z-0 select-none overflow-hidden">
        <Canvas
          camera={{
            position: [0, 0.2, 3.8],
            fov: 40,
            near: 0.1,
            far: 100,
          }}
          dpr={[1, 1.5]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'default',
            stencil: false,
            failIfMajorPerformanceCaveat: false,
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              'webglcontextlost',
              (e) => {
                e.preventDefault();
                setHasWebGL(false);
              },
              false
            );
          }}
        >
          <Suspense fallback={null}>
            <AvatarScene
              scrollProgressRef={scrollProgressRef}
              mouseRef={mouseRef}
            />
          </Suspense>
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}

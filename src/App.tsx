import { useState, useEffect, useRef } from 'react';
import Scene3D from './components/Scene3D';
import SpeedUI from './components/SpeedUI';

function App() {
  const [speed, setSpeed] = useState(0);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<'idle' | 'testing' | 'finished'>('idle');

  const speedRef = useRef(0);
  const targetSpeedRef = useRef(0);

  useEffect(() => {
    let animationFrame: number;
    let startTime: number;

    const animate = (timestamp: number) => {
      if (status === 'testing') {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;

        // Simulation logic
        // 1. Ramp up phase (0-3s)
        // 2. Fluctuating phase (3-8s)
        // 3. Stabilization (8-10s)

        const duration = 10000; // 10s test
        const progressValue = Math.min((elapsed / duration) * 100, 100);
        setProgress(progressValue);

        if (elapsed < 3000) {
          // Ramp up
          targetSpeedRef.current = Math.min(elapsed / 10, 300) + Math.random() * 50;
        } else if (elapsed < 8000) {
          // Fluctuate
          targetSpeedRef.current = 300 + Math.sin(elapsed * 0.005) * 100 + Math.random() * 50;
        } else if (elapsed < duration) {
          // Stabilize
          targetSpeedRef.current = 350;
        } else {
          // Finish
          setStatus('finished');
          setSpeed(350);
          return;
        }

        // Smooth interpolation for display speed
        speedRef.current += (targetSpeedRef.current - speedRef.current) * 0.1;
        setSpeed(speedRef.current);

        animationFrame = requestAnimationFrame(animate);
      }
    };

    if (status === 'testing') {
      animationFrame = requestAnimationFrame(animate);
    }

    return () => cancelAnimationFrame(animationFrame);
  }, [status]);

  const handleStart = () => {
    setSpeed(0);
    setProgress(0);
    setStatus('testing');
    speedRef.current = 0;
  };

  const handleReset = () => {
    setSpeed(0);
    setProgress(0);
    setStatus('idle');
  };

  return (
    <div className="relative w-full h-full bg-cyber-black text-white overflow-hidden font-sans antialiased selection:bg-neon-pink selection:text-black">
      <Scene3D speed={speed / 100} /> {/* Normalize speed for 3D effect */}
      <SpeedUI
        speed={speed}
        progress={progress}
        status={status}
        onStart={handleStart}
        onReset={handleReset}
      />
    </div>
  );
}

export default App;

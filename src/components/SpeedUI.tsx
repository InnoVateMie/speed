import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw } from 'lucide-react';

interface SpeedUIProps {
    speed: number;
    progress: number;
    status: 'idle' | 'testing' | 'finished';
    onStart: () => void;
    onReset: () => void;
}

const SpeedUI = ({ speed, progress, status, onStart, onReset }: SpeedUIProps) => {
    return (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
            <div className="pointer-events-auto p-12 rounded-3xl bg-black/30 backdrop-blur-md border border-white/10 shadow-2xl flex flex-col items-center gap-8 min-w-[300px]">
                {/* Logo / Title */}
                <div className="text-neon-blue tracking-[0.2em] text-sm font-bold uppercase mb-4">
                    COSMIC VELOCITY
                </div>

                {/* Speed Display */}
                <div className="relative">
                    <motion.div
                        className="text-8xl md:text-9xl font-black text-white tabular-nums tracking-tighter"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1, textShadow: "0 0 40px rgba(0, 243, 255, 0.5)" }}
                        transition={{ type: "spring", stiffness: 200 }}
                    >
                        {speed.toFixed(0)}
                    </motion.div>
                    <div className="absolute -bottom-4 right-0 text-gray-400 font-medium text-xl">Mbps</div>
                </div>

                {/* Progress Bar (Radial or Linear) */}
                {status === 'testing' && (
                    <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden mt-4">
                        <motion.div
                            className="h-full bg-neon-pink shadow-[0_0_10px_2px_rgba(255,0,255,0.5)]"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ ease: "linear" }}
                        />
                    </div>
                )}

                {/* Controls */}
                <div className="mt-8">
                    <AnimatePresence mode="wait">
                        {status === 'idle' && (
                            <motion.button
                                key="start"
                                onClick={onStart}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="group relative px-8 py-3 bg-transparent overflow-hidden rounded-full border border-neon-blue text-neon-blue font-bold tracking-widest uppercase transition-colors hover:bg-neon-blue hover:text-black"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    <Play size={18} fill="currentColor" /> Initiate Sequence
                                </span>
                            </motion.button>
                        )}

                        {status === 'finished' && (
                            <motion.button
                                key="reset"
                                onClick={onReset}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="group relative px-8 py-3 bg-neon-pink text-black font-bold tracking-widest uppercase rounded-full shadow-[0_0_20px_rgba(255,0,255,0.4)] hover:shadow-[0_0_40px_rgba(255,0,255,0.6)]"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    <RotateCcw size={18} /> Re-Calculate
                                </span>
                            </motion.button>
                        )}
                    </AnimatePresence>

                    {status === 'testing' && (
                        <div className="h-[48px] flex items-center text-neon-blue font-mono text-sm animate-pulse">
                            ANALYZING CONNECTION...
                        </div>
                    )}
                </div>
            </div>

            {/* Footer / Stats */}
            <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-8 text-gray-400 text-xs font-mono uppercase tracking-widest opacity-50">
                <div>Latency: -- ms</div>
                <div>Upload: -- Mbps</div>
                <div>Server: Unknown</div>
            </div>
        </div>
    );
};

export default SpeedUI;

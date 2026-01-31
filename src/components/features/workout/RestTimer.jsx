import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Timer } from 'lucide-react';
import { formatDuration } from '../../../utils/calculations';

export default function RestTimer({ duration, onSkip }) {
    const [remaining, setRemaining] = useState(duration);

    useEffect(() => {
        if (remaining <= 0) {
            onSkip();
            return;
        }

        const interval = setInterval(() => {
            setRemaining(prev => prev - 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [remaining, onSkip]);

    const progress = (remaining / duration) * 100;

    return (
        <AnimatePresence>
            {remaining > 0 && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ type: 'spring', damping: 25 }}
                    className="fixed bottom-24 left-0 right-0 z-30 flex justify-center px-4"
                >
                    <div className="glass max-w-md w-full rounded-2xl p-4 shadow-2xl border border-white/20">
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                                <Timer size={24} className="text-electric-blue" />
                                <div>
                                    <p className="text-sm text-gray-400">Rest Timer</p>
                                    <p className="text-2xl font-bold text-white tabular-nums">
                                        {formatDuration(remaining)}
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={onSkip}
                                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Progress bar */}
                        <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-electric-blue"
                                initial={{ width: '100%' }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.3 }}
                            />
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

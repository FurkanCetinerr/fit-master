import { useEffect, useState } from 'react';
import { Timer, Check } from 'lucide-react';
import Button from '../../ui/Button';
import { formatDuration } from '../../../utils/calculations';
import { cn } from '../../../utils/cn';

export default function WorkoutHeader({ onFinish, startTime }) {
    const [elapsed, setElapsed] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setElapsed(Math.floor((Date.now() - startTime) / 1000));
        }, 1000);

        return () => clearInterval(interval);
    }, [startTime]);

    return (
        <div className="glass sticky top-0 z-20 border-b border-white/10 px-6 py-4">
            <div className="flex items-center justify-between max-w-2xl mx-auto">
                <div className="flex items-center gap-3">
                    <Timer size={24} className="text-electric-blue" />
                    <div>
                        <p className="text-sm text-gray-400">Workout Duration</p>
                        <p className="text-2xl font-bold text-white tabular-nums">
                            {formatDuration(elapsed)}
                        </p>
                    </div>
                </div>

                <Button
                    variant="success"
                    size="md"
                    onClick={onFinish}
                >
                    <div className="flex items-center gap-2">
                        <Check size={20} />
                        <span>Finish</span>
                    </div>
                </Button>
            </div>
        </div>
    );
}

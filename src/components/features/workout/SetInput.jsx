import { useState } from 'react';
import { Check } from 'lucide-react';
import Input from '../../ui/Input';
import { cn } from '../../../utils/cn';

export default function SetInput({
    set,
    setIndex,
    onUpdate,
    previousSet,
    onComplete
}) {
    const [localSet, setLocalSet] = useState(set);

    const handleChange = (field, value) => {
        const updated = { ...localSet, [field]: value };
        setLocalSet(updated);
        onUpdate(updated);
    };

    const handleToggleComplete = () => {
        const completed = !localSet.completed;
        const updated = { ...localSet, completed };
        setLocalSet(updated);
        onUpdate(updated);

        if (completed && onComplete) {
            onComplete();
        }
    };

    return (
        <div className="space-y-2">
            <div className="flex items-center gap-3">
                <div className="w-8 text-center">
                    <span className="text-sm font-semibold text-gray-400">{setIndex + 1}</span>
                </div>

                <div className="flex-1 grid grid-cols-3 gap-2">
                    <Input
                        type="number"
                        placeholder="kg"
                        value={localSet.weight || ''}
                        onChange={(e) => handleChange('weight', parseFloat(e.target.value) || 0)}
                        className="text-center"
                    />
                    <Input
                        type="number"
                        placeholder="reps"
                        value={localSet.reps || ''}
                        onChange={(e) => handleChange('reps', parseInt(e.target.value) || 0)}
                        className="text-center"
                    />
                    <Input
                        type="number"
                        placeholder="RPE"
                        min="1"
                        max="10"
                        value={localSet.rpe || ''}
                        onChange={(e) => handleChange('rpe', parseInt(e.target.value) || 0)}
                        className="text-center"
                    />
                </div>

                <button
                    onClick={handleToggleComplete}
                    className={cn(
                        'touch-target w-10 h-10 rounded-lg flex items-center justify-center transition-all',
                        localSet.completed
                            ? 'bg-success-green text-white'
                            : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700'
                    )}
                >
                    <Check size={20} strokeWidth={3} />
                </button>
            </div>

            {/* Previous set data */}
            {previousSet && (
                <div className="pl-11 text-xs text-gray-500">
                    Last: {previousSet.weight}kg × {previousSet.reps} reps
                    {previousSet.rpe && ` @ RPE ${previousSet.rpe}`}
                </div>
            )}
        </div>
    );
}

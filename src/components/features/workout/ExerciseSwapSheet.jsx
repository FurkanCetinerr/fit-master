import { useState } from 'react';
import { Search } from 'lucide-react';
import BottomSheet from '../../ui/BottomSheet';
import Input from '../../ui/Input';
import { getSimilarExercises } from '../../../utils/exerciseDatabase';
import { useWorkout } from '../../../contexts/WorkoutContext';
import { cn } from '../../../utils/cn';

export default function ExerciseSwapSheet({
    isOpen,
    onClose,
    currentExerciseId,
    onSwap
}) {
    const { allExercises } = useWorkout();
    const [searchQuery, setSearchQuery] = useState('');

    // Get similar exercises based on biomechanical similarity
    const similarExercises = getSimilarExercises(currentExerciseId);

    // Combine with custom exercises if they match muscle group
    const currentExercise = allExercises.find(ex => ex.id === currentExerciseId);
    const customSimilar = allExercises.filter(ex =>
        ex.isCustom &&
        ex.primaryMuscle === currentExercise?.primaryMuscle &&
        ex.id !== currentExerciseId
    );

    const allSimilar = [...similarExercises, ...customSimilar];

    // Filter by search query
    const filtered = searchQuery.trim()
        ? allSimilar.filter(ex =>
            ex.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
        : allSimilar;

    return (
        <BottomSheet
            isOpen={isOpen}
            onClose={onClose}
            title="Swap Exercise"
        >
            <div className="px-6 py-4">
                <div className="mb-6">
                    <Input
                        placeholder="Search similar exercises..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                        containerClassName="relative"
                    />
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>

                <div className="space-y-2">
                    {filtered.length === 0 ? (
                        <p className="text-center text-gray-500 py-8">
                            No similar exercises found
                        </p>
                    ) : (
                        filtered.map(exercise => (
                            <button
                                key={exercise.id}
                                onClick={() => onSwap(exercise.id)}
                                className={cn(
                                    'w-full text-left p-4 rounded-xl transition-all',
                                    'bg-zinc-900 hover:bg-zinc-800 border border-white/10 hover:border-electric-blue/40'
                                )}
                            >
                                <h4 className="font-semibold text-white mb-1">{exercise.name}</h4>
                                <p className="text-sm text-gray-400">
                                    {exercise.primaryMuscle} · {exercise.equipment}
                                </p>
                            </button>
                        ))
                    )}
                </div>
            </div>
        </BottomSheet>
    );
}

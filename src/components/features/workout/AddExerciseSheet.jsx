import { useState } from 'react';
import { Search } from 'lucide-react';
import BottomSheet from '../../ui/BottomSheet';
import Input from '../../ui/Input';
import Button from '../../ui/Button';
import { useWorkout } from '../../../contexts/WorkoutContext';
import { cn } from '../../../utils/cn';

export default function AddExerciseSheet({ isOpen, onClose, onAdd }) {
    const { allExercises } = useWorkout();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedMuscle, setSelectedMuscle] = useState('All');

    const muscles = ['All', 'Chest', 'Back', 'Shoulders', 'Legs', 'Arms', 'Abs'];

    // Filter exercises
    const filtered = allExercises.filter(ex => {
        const matchesSearch = ex.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesMuscle = selectedMuscle === 'All' || ex.primaryMuscle === selectedMuscle;
        return matchesSearch && matchesMuscle;
    });

    const handleAdd = (exerciseId) => {
        onAdd(exerciseId);
        onClose();
        setSearchQuery('');
        setSelectedMuscle('All');
    };

    return (
        <BottomSheet
            isOpen={isOpen}
            onClose={onClose}
            title="Add Exercise"
        >
            <div className="px-6 py-4">
                {/* Search */}
                <div className="relative mb-4">
                    <Input
                        placeholder="Search exercises..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                    />
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>

                {/* Muscle filter */}
                <div className="flex gap-2 overflow-x-auto mb-6 pb-2">
                    {muscles.map(muscle => (
                        <button
                            key={muscle}
                            onClick={() => setSelectedMuscle(muscle)}
                            className={cn(
                                'px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap',
                                selectedMuscle === muscle
                                    ? 'bg-electric-blue text-white'
                                    : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700'
                            )}
                        >
                            {muscle}
                        </button>
                    ))}
                </div>

                {/* Exercise list */}
                <div className="space-y-2 max-h-96 overflow-y-auto">
                    {filtered.length === 0 ? (
                        <p className="text-center text-gray-500 py-8">
                            No exercises found
                        </p>
                    ) : (
                        filtered.map(exercise => (
                            <button
                                key={exercise.id}
                                onClick={() => handleAdd(exercise.id)}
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

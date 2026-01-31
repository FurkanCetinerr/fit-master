import { useState } from 'react';
import { Shuffle, Plus, ChevronDown, ChevronUp, FileText, Trash2 } from 'lucide-react';
import Card from '../../ui/Card';
import Button from '../../ui/Button';
import SetInput from './SetInput';
import ExerciseSwapSheet from './ExerciseSwapSheet';
import { getPreviousExerciseData } from '../../../utils/calculations';
import { useWorkout } from '../../../contexts/WorkoutContext';

export default function ExerciseCard({
    exercise,
    exerciseIndex,
    onUpdate,
    onRemove,
    onStartRestTimer
}) {
    const { workouts, allExercises } = useWorkout();
    const [showNotes, setShowNotes] = useState(false);
    const [showSwap, setShowSwap] = useState(false);
    const [notes, setNotes] = useState(exercise.notes || '');

    // Get exercise details from database
    const exerciseDetails = allExercises.find(ex => ex.id === exercise.exerciseId);

    // Get previous workout data for this exercise
    const previousData = getPreviousExerciseData(workouts, exercise.exerciseId);

    const handleAddSet = () => {
        const newSet = {
            weight: 0,
            reps: 0,
            rpe: 0,
            completed: false
        };
        onUpdate({
            ...exercise,
            sets: [...(exercise.sets || []), newSet]
        });
    };

    const handleUpdateSet = (setIndex, updatedSet) => {
        const updatedSets = [...exercise.sets];
        updatedSets[setIndex] = updatedSet;
        onUpdate({
            ...exercise,
            sets: updatedSets
        });
    };

    const handleSetComplete = () => {
        // Trigger rest timer
        if (onStartRestTimer) {
            onStartRestTimer();
        }
    };

    const handleNotesChange = (value) => {
        setNotes(value);
        onUpdate({
            ...exercise,
            notes: value
        });
    };

    const handleSwapExercise = (newExerciseId) => {
        onUpdate({
            ...exercise,
            exerciseId: newExerciseId
        });
        setShowSwap(false);
    };

    return (
        <>
            <Card className="mb-4">
                <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                        <h3 className="text-lg font-bold text-white mb-1">
                            {exerciseDetails?.name || 'Unknown Exercise'}
                        </h3>
                        <p className="text-sm text-gray-400">
                            {exerciseDetails?.primaryMuscle} · {exerciseDetails?.equipment}
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setShowSwap(true)}
                            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                            title="Swap Exercise"
                        >
                            <Shuffle size={20} className="text-gray-400" />
                        </button>
                        <button
                            onClick={onRemove}
                            className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
                            title="Remove Exercise"
                        >
                            <Trash2 size={20} className="text-red-500" />
                        </button>
                    </div>
                </div>

                {/* Sets */}
                <div className="space-y-3 mb-4">
                    {exercise.sets?.map((set, idx) => {
                        const prevSet = previousData?.sets?.[idx];
                        return (
                            <SetInput
                                key={idx}
                                set={set}
                                setIndex={idx}
                                onUpdate={(updatedSet) => handleUpdateSet(idx, updatedSet)}
                                previousSet={prevSet}
                                onComplete={handleSetComplete}
                            />
                        );
                    })}
                </div>

                <Button
                    variant="secondary"
                    size="sm"
                    className="w-full mb-3"
                    onClick={handleAddSet}
                >
                    <div className="flex items-center justify-center gap-2">
                        <Plus size={16} />
                        <span>Add Set</span>
                    </div>
                </Button>

                {/* Notes Section */}
                <div className="border-t border-white/10 pt-3">
                    <button
                        onClick={() => setShowNotes(!showNotes)}
                        className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                    >
                        <FileText size={16} />
                        <span>Notes</span>
                        {showNotes ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>

                    {showNotes && (
                        <textarea
                            value={notes}
                            onChange={(e) => handleNotesChange(e.target.value)}
                            placeholder="Add notes for this exercise..."
                            className="w-full mt-3 bg-zinc-900 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-electric-blue focus:outline-none resize-none"
                            rows={3}
                        />
                    )}
                </div>
            </Card>

            {/* Exercise Swap Bottom Sheet */}
            <ExerciseSwapSheet
                isOpen={showSwap}
                onClose={() => setShowSwap(false)}
                currentExerciseId={exercise.exerciseId}
                onSwap={handleSwapExercise}
            />
        </>
    );
}

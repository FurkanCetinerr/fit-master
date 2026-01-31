import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, AlertCircle } from 'lucide-react';
import { useWorkout } from '../contexts/WorkoutContext';
import { useToast } from '../components/ui/Toast';
import WorkoutHeader from '../components/features/workout/WorkoutHeader';
import ExerciseCard from '../components/features/workout/ExerciseCard';
import AddExerciseSheet from '../components/features/workout/AddExerciseSheet';
import RestTimer from '../components/features/workout/RestTimer';
import Button from '../components/ui/Button';

export default function ActiveWorkout() {
    const navigate = useNavigate();
    const { activeWorkout, updateActiveWorkout, finishWorkout, cancelWorkout, preferences } = useWorkout();
    const { addToast } = useToast();
    const [showAddExercise, setShowAddExercise] = useState(false);
    const [showRestTimer, setShowRestTimer] = useState(false);
    const [restDuration, setRestDuration] = useState(preferences.defaultRestTimer || 90);

    // If no active workout, redirect to dashboard
    if (!activeWorkout) {
        navigate('/');
        return null;
    }

    const handleUpdateExercise = (exerciseIndex, updatedExercise) => {
        const updatedExercises = [...(activeWorkout.exercises || [])];
        updatedExercises[exerciseIndex] = updatedExercise;
        updateActiveWorkout({ exercises: updatedExercises });
    };

    const handleRemoveExercise = (exerciseIndex) => {
        const updatedExercises = (activeWorkout.exercises || []).filter((_, idx) => idx !== exerciseIndex);
        updateActiveWorkout({ exercises: updatedExercises });
        addToast('Exercise removed', 'info');
    };

    const handleAddExercise = (exerciseId) => {
        const newExercise = {
            exerciseId,
            sets: [
                { weight: 0, reps: 0, rpe: 0, completed: false }
            ],
            notes: ''
        };

        const updatedExercises = [...(activeWorkout.exercises || []), newExercise];
        updateActiveWorkout({ exercises: updatedExercises });
        addToast('Exercise added', 'success');
    };

    const handleFinish = () => {
        if (!activeWorkout.exercises || activeWorkout.exercises.length === 0) {
            addToast('Add at least one exercise before finishing', 'error');
            return;
        }

        const saved = finishWorkout();
        if (saved) {
            addToast('Workout saved!', 'success');
            navigate('/');
        }
    };

    const handleStartRestTimer = () => {
        setShowRestTimer(true);
        setRestDuration(preferences.defaultRestTimer || 90);
    };

    const handleSkipRest = () => {
        setShowRestTimer(false);
    };

    return (
        <div className="min-h-screen pb-20">
            <WorkoutHeader
                onFinish={handleFinish}
                startTime={activeWorkout.startTime}
            />

            <main className="max-w-2xl mx-auto px-6 py-6">
                {/* Empty state */}
                {(!activeWorkout.exercises || activeWorkout.exercises.length === 0) && (
                    <div className="text-center py-12">
                        <AlertCircle size={48} className="text-gray-600 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-white mb-2">No Exercises Yet</h3>
                        <p className="text-gray-400 mb-6">Add exercises to start tracking your workout</p>
                        <Button
                            variant="primary"
                            size="lg"
                            onClick={() => setShowAddExercise(true)}
                        >
                            <div className="flex items-center gap-2">
                                <Plus size={20} />
                                <span>Add Exercise</span>
                            </div>
                        </Button>
                    </div>
                )}

                {/* Exercise list */}
                {activeWorkout.exercises?.map((exercise, idx) => (
                    <ExerciseCard
                        key={idx}
                        exercise={exercise}
                        exerciseIndex={idx}
                        onUpdate={(updated) => handleUpdateExercise(idx, updated)}
                        onRemove={() => handleRemoveExercise(idx)}
                        onStartRestTimer={handleStartRestTimer}
                    />
                ))}

                {/* Add exercise button */}
                {activeWorkout.exercises && activeWorkout.exercises.length > 0 && (
                    <Button
                        variant="secondary"
                        size="lg"
                        className="w-full"
                        onClick={() => setShowAddExercise(true)}
                    >
                        <div className="flex items-center justify-center gap-2">
                            <Plus size={20} />
                            <span>Add Exercise</span>
                        </div>
                    </Button>
                )}
            </main>

            {/* Add Exercise Sheet */}
            <AddExerciseSheet
                isOpen={showAddExercise}
                onClose={() => setShowAddExercise(false)}
                onAdd={handleAddExercise}
            />

            {/* Rest Timer */}
            {showRestTimer && (
                <RestTimer
                    duration={restDuration}
                    onSkip={handleSkipRest}
                />
            )}
        </div>
    );
}

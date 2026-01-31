import { createContext, useContext, useState, useEffect } from 'react';
import {
    workoutStorage,
    routineStorage,
    customExerciseStorage,
    preferencesStorage,
    activeWorkoutStorage
} from '../utils/storage';
import { exerciseDatabase } from '../utils/exerciseDatabase';

const WorkoutContext = createContext();

export const useWorkout = () => {
    const context = useContext(WorkoutContext);
    if (!context) {
        throw new Error('useWorkout must be used within WorkoutProvider');
    }
    return context;
};

export function WorkoutProvider({ children }) {
    const [workouts, setWorkouts] = useState([]);
    const [routines, setRoutines] = useState([]);
    const [customExercises, setCustomExercises] = useState([]);
    const [preferences, setPreferences] = useState({});
    const [activeWorkout, setActiveWorkout] = useState(null);
    const [restTimer, setRestTimer] = useState(null);

    // Load data from localStorage on mount
    useEffect(() => {
        setWorkouts(workoutStorage.getAll());
        setRoutines(routineStorage.getAll());
        setCustomExercises(customExerciseStorage.getAll());
        setPreferences(preferencesStorage.get());
        setActiveWorkout(activeWorkoutStorage.get());
    }, []);

    // Get all exercises (built-in + custom)
    const allExercises = [...exerciseDatabase, ...customExercises];

    // Workout operations
    const saveWorkout = (workout) => {
        const saved = workoutStorage.save(workout);
        setWorkouts(workoutStorage.getAll());
        return saved;
    };

    const updateWorkout = (id, updates) => {
        const updated = workoutStorage.update(id, updates);
        setWorkouts(workoutStorage.getAll());
        return updated;
    };

    const deleteWorkout = (id) => {
        workoutStorage.delete(id);
        setWorkouts(workoutStorage.getAll());
    };

    // Routine operations
    const saveRoutine = (routine) => {
        const saved = routineStorage.save(routine);
        setRoutines(routineStorage.getAll());
        return saved;
    };

    const updateRoutine = (id, updates) => {
        const updated = routineStorage.update(id, updates);
        setRoutines(routineStorage.getAll());
        return updated;
    };

    const deleteRoutine = (id) => {
        routineStorage.delete(id);
        setRoutines(routineStorage.getAll());
    };

    // Custom exercise operations
    const addCustomExercise = (exercise) => {
        const saved = customExerciseStorage.save(exercise);
        setCustomExercises(customExerciseStorage.getAll());
        return saved;
    };

    const deleteCustomExercise = (id) => {
        customExerciseStorage.delete(id);
        setCustomExercises(customExerciseStorage.getAll());
    };

    // Preferences operations
    const updatePreferences = (updates) => {
        const updated = preferencesStorage.update(updates);
        setPreferences(updated);
        return updated;
    };

    // Active workout operations
    const startWorkout = (exercises = []) => {
        const workout = {
            id: `temp_${Date.now()}`,
            startTime: Date.now(),
            exercises,
            notes: ''
        };
        setActiveWorkout(workout);
        activeWorkoutStorage.save(workout);
        return workout;
    };

    const updateActiveWorkout = (updates) => {
        const updated = { ...activeWorkout, ...updates };
        setActiveWorkout(updated);
        activeWorkoutStorage.save(updated);
        return updated;
    };

    const finishWorkout = () => {
        if (!activeWorkout) return null;

        const completedWorkout = {
            ...activeWorkout,
            endTime: Date.now(),
            duration: Math.floor((Date.now() - activeWorkout.startTime) / 1000)
        };

        delete completedWorkout.id; // Remove temp ID
        const saved = saveWorkout(completedWorkout);

        setActiveWorkout(null);
        activeWorkoutStorage.clear();

        return saved;
    };

    const cancelWorkout = () => {
        setActiveWorkout(null);
        activeWorkoutStorage.clear();
    };

    // Rest timer operations
    const startRestTimer = (duration) => {
        setRestTimer({
            startTime: Date.now(),
            duration,
            remaining: duration
        });
    };

    const stopRestTimer = () => {
        setRestTimer(null);
    };

    const value = {
        // State
        workouts,
        routines,
        customExercises,
        allExercises,
        preferences,
        activeWorkout,
        restTimer,

        // Workout operations
        saveWorkout,
        updateWorkout,
        deleteWorkout,

        // Routine operations
        saveRoutine,
        updateRoutine,
        deleteRoutine,

        // Exercise operations
        addCustomExercise,
        deleteCustomExercise,

        // Preferences
        updatePreferences,

        // Active workout
        startWorkout,
        updateActiveWorkout,
        finishWorkout,
        cancelWorkout,

        // Rest timer
        startRestTimer,
        stopRestTimer
    };

    return (
        <WorkoutContext.Provider value={value}>
            {children}
        </WorkoutContext.Provider>
    );
}

export default WorkoutContext;

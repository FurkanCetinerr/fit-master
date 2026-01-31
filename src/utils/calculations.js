import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from 'date-fns';

// Calculate total volume for a workout
export const calculateWorkoutVolume = (workout) => {
    if (!workout || !workout.exercises) return 0;

    let totalVolume = 0;
    workout.exercises.forEach(exercise => {
        if (exercise.sets) {
            exercise.sets.forEach(set => {
                if (set.weight && set.reps && set.completed) {
                    totalVolume += set.weight * set.reps;
                }
            });
        }
    });

    return totalVolume;
};

// Calculate volume for a specific exercise across all workouts
export const calculateExerciseVolume = (workouts, exerciseId) => {
    let totalVolume = 0;

    workouts.forEach(workout => {
        if (workout.exercises) {
            const exercise = workout.exercises.find(ex => ex.id === exerciseId);
            if (exercise && exercise.sets) {
                exercise.sets.forEach(set => {
                    if (set.weight && set.reps && set.completed) {
                        totalVolume += set.weight * set.reps;
                    }
                });
            }
        }
    });

    return totalVolume;
};

// Find personal records for an exercise
export const findPersonalRecords = (workouts, exerciseId) => {
    let maxWeight = 0;
    let maxVolume = 0;
    let maxReps = 0;

    workouts.forEach(workout => {
        if (workout.exercises) {
            const exercise = workout.exercises.find(ex => ex.id === exerciseId);
            if (exercise && exercise.sets) {
                exercise.sets.forEach(set => {
                    if (set.completed && set.weight && set.reps) {
                        // Max weight
                        if (set.weight > maxWeight) {
                            maxWeight = set.weight;
                        }

                        // Max volume for single set
                        const setVolume = set.weight * set.reps;
                        if (setVolume > maxVolume) {
                            maxVolume = setVolume;
                        }

                        // Max reps at any weight
                        if (set.reps > maxReps) {
                            maxReps = set.reps;
                        }
                    }
                });
            }
        }
    });

    return {
        maxWeight,
        maxVolume,
        maxReps
    };
};

// Get previous workout data for an exercise
export const getPreviousExerciseData = (workouts, exerciseId, currentWorkoutId = null) => {
    // Sort workouts by date, most recent first
    const sortedWorkouts = [...workouts].sort((a, b) =>
        new Date(b.date) - new Date(a.date)
    );

    // Find the most recent workout that contains this exercise
    for (const workout of sortedWorkouts) {
        // Skip current workout if provided
        if (currentWorkoutId && workout.id === currentWorkoutId) continue;

        if (workout.exercises) {
            const exercise = workout.exercises.find(ex => ex.id === exerciseId);
            if (exercise && exercise.sets && exercise.sets.length > 0) {
                return {
                    workoutDate: workout.date,
                    sets: exercise.sets.filter(set => set.completed)
                };
            }
        }
    }

    return null;
};

// Plate calculator - calculate which plates to load on barbell
export const calculatePlates = (targetWeight, barWeight = 20) => {
    // Available plates (in kg, one side of bar)
    const availablePlates = [20, 15, 10, 5, 2.5, 1.25];
    const weightPerSide = (targetWeight - barWeight) / 2;

    if (weightPerSide <= 0) {
        return {
            plates: [],
            total: barWeight,
            difference: targetWeight - barWeight
        };
    }

    const plates = [];
    let remaining = weightPerSide;

    for (const plate of availablePlates) {
        while (remaining >= plate) {
            plates.push(plate);
            remaining -= plate;
        }
    }

    const actualWeight = barWeight + (plates.reduce((sum, p) => sum + p, 0) * 2);

    return {
        plates, // Plates for one side
        total: actualWeight,
        difference: targetWeight - actualWeight
    };
};

// Get workout days for current week
export const getWeekWorkoutDays = (workouts) => {
    const now = new Date();
    const weekStart = startOfWeek(now, { weekStartsOn: 1 }); // Monday
    const weekEnd = endOfWeek(now, { weekStartsOn: 1 });

    const daysOfWeek = eachDayOfInterval({ start: weekStart, end: weekEnd });

    return daysOfWeek.map(day => {
        const hasWorkout = workouts.some(workout =>
            isSameDay(new Date(workout.date), day)
        );

        return {
            date: day,
            dayName: format(day, 'EEEEE'), // M, T, W, etc.
            hasWorkout
        };
    });
};

// Get volume data for last N days
export const getVolumeData = (workouts, days = 7) => {
    const volumeByDate = {};

    workouts.forEach(workout => {
        const dateKey = format(new Date(workout.date), 'yyyy-MM-dd');
        const volume = calculateWorkoutVolume(workout);

        if (volumeByDate[dateKey]) {
            volumeByDate[dateKey] += volume;
        } else {
            volumeByDate[dateKey] = volume;
        }
    });

    return Object.entries(volumeByDate)
        .map(([date, volume]) => ({
            date,
            volume,
            formattedDate: format(new Date(date), 'MMM d')
        }))
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(-days);
};

// Format duration (seconds to HH:MM:SS)
export const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
        return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${minutes}:${String(secs).padStart(2, '0')}`;
};

// Format weight based on preferences
export const formatWeight = (weight, unit = 'kg') => {
    if (unit === 'lb') {
        return `${Math.round(weight * 2.20462)} lb`;
    }
    return `${weight} kg`;
};

// Convert between kg and lb
export const convertWeight = (weight, fromUnit, toUnit) => {
    if (fromUnit === toUnit) return weight;

    if (fromUnit === 'kg' && toUnit === 'lb') {
        return weight * 2.20462;
    }
    if (fromUnit === 'lb' && toUnit === 'kg') {
        return weight / 2.20462;
    }

    return weight;
};

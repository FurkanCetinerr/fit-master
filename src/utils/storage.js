// Storage keys
const STORAGE_KEYS = {
    WORKOUTS: 'fit_workouts',
    ROUTINES: 'fit_routines',
    CUSTOM_EXERCISES: 'fit_custom_exercises',
    PREFERENCES: 'fit_preferences',
    ACTIVE_WORKOUT: 'fit_active_workout'
};

// Default preferences
const DEFAULT_PREFERENCES = {
    defaultRestTimer: 90,
    unit: 'kg',
    theme: 'dark'
};

// Storage utility class
class Storage {
    // Get data from localStorage
    static get(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error(`Error reading from localStorage (${key}):`, error);
            return null;
        }
    }

    // Set data to localStorage
    static set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error(`Error writing to localStorage (${key}):`, error);
            return false;
        }
    }

    // Remove data from localStorage
    static remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error(`Error removing from localStorage (${key}):`, error);
            return false;
        }
    }

    // Clear all app data
    static clear() {
        Object.values(STORAGE_KEYS).forEach(key => {
            localStorage.removeItem(key);
        });
    }
}

// Workout operations
export const workoutStorage = {
    getAll: () => Storage.get(STORAGE_KEYS.WORKOUTS) || [],

    save: (workout) => {
        const workouts = workoutStorage.getAll();
        const newWorkout = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            ...workout
        };
        workouts.push(newWorkout);
        Storage.set(STORAGE_KEYS.WORKOUTS, workouts);
        return newWorkout;
    },

    update: (id, updates) => {
        const workouts = workoutStorage.getAll();
        const index = workouts.findIndex(w => w.id === id);
        if (index !== -1) {
            workouts[index] = { ...workouts[index], ...updates };
            Storage.set(STORAGE_KEYS.WORKOUTS, workouts);
            return workouts[index];
        }
        return null;
    },

    delete: (id) => {
        const workouts = workoutStorage.getAll();
        const filtered = workouts.filter(w => w.id !== id);
        Storage.set(STORAGE_KEYS.WORKOUTS, filtered);
        return true;
    },

    getById: (id) => {
        const workouts = workoutStorage.getAll();
        return workouts.find(w => w.id === id);
    },

    getRecent: (limit = 10) => {
        const workouts = workoutStorage.getAll();
        return workouts
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, limit);
    }
};

// Routine operations
export const routineStorage = {
    getAll: () => Storage.get(STORAGE_KEYS.ROUTINES) || [],

    save: (routine) => {
        const routines = routineStorage.getAll();
        const newRoutine = {
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            ...routine
        };
        routines.push(newRoutine);
        Storage.set(STORAGE_KEYS.ROUTINES, routines);
        return newRoutine;
    },

    update: (id, updates) => {
        const routines = routineStorage.getAll();
        const index = routines.findIndex(r => r.id === id);
        if (index !== -1) {
            routines[index] = { ...routines[index], ...updates };
            Storage.set(STORAGE_KEYS.ROUTINES, routines);
            return routines[index];
        }
        return null;
    },

    delete: (id) => {
        const routines = routineStorage.getAll();
        const filtered = routines.filter(r => r.id !== id);
        Storage.set(STORAGE_KEYS.ROUTINES, filtered);
        return true;
    },

    getById: (id) => {
        const routines = routineStorage.getAll();
        return routines.find(r => r.id === id);
    }
};

// Custom exercise operations
export const customExerciseStorage = {
    getAll: () => Storage.get(STORAGE_KEYS.CUSTOM_EXERCISES) || [],

    save: (exercise) => {
        const exercises = customExerciseStorage.getAll();
        const newExercise = {
            id: `custom_${Date.now()}`,
            isCustom: true,
            ...exercise
        };
        exercises.push(newExercise);
        Storage.set(STORAGE_KEYS.CUSTOM_EXERCISES, exercises);
        return newExercise;
    },

    delete: (id) => {
        const exercises = customExerciseStorage.getAll();
        const filtered = exercises.filter(e => e.id !== id);
        Storage.set(STORAGE_KEYS.CUSTOM_EXERCISES, filtered);
        return true;
    }
};

// Preferences operations
export const preferencesStorage = {
    get: () => {
        const prefs = Storage.get(STORAGE_KEYS.PREFERENCES);
        return prefs || DEFAULT_PREFERENCES;
    },

    update: (updates) => {
        const current = preferencesStorage.get();
        const updated = { ...current, ...updates };
        Storage.set(STORAGE_KEYS.PREFERENCES, updated);
        return updated;
    },

    reset: () => {
        Storage.set(STORAGE_KEYS.PREFERENCES, DEFAULT_PREFERENCES);
        return DEFAULT_PREFERENCES;
    }
};

// Active workout operations (for in-progress workouts)
export const activeWorkoutStorage = {
    get: () => Storage.get(STORAGE_KEYS.ACTIVE_WORKOUT),

    save: (workout) => {
        Storage.set(STORAGE_KEYS.ACTIVE_WORKOUT, workout);
        return workout;
    },

    clear: () => {
        Storage.remove(STORAGE_KEYS.ACTIVE_WORKOUT);
    }
};

export default Storage;

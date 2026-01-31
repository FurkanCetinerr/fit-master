// Exercise database with 50+ built-in exercises
// Each exercise includes: name, primary/secondary muscles, equipment, and similarity group

export const MUSCLE_GROUPS = {
    CHEST: 'Chest',
    BACK: 'Back',
    SHOULDERS: 'Shoulders',
    BICEPS: 'Biceps',
    TRICEPS: 'Triceps',
    LEGS: 'Legs',
    GLUTES: 'Glutes',
    ABS: 'Abs',
    CARDIO: 'Cardio'
};

export const EQUIPMENT = {
    BARBELL: 'Barbell',
    DUMBBELL: 'Dumbbell',
    MACHINE: 'Machine',
    CABLE: 'Cable',
    BODYWEIGHT: 'Bodyweight',
    KETTLEBELL: 'Kettlebell',
    BANDS: 'Resistance Bands'
};

// Similarity groups for smart exercise swapping
export const SIMILARITY_GROUPS = {
    HORIZONTAL_PUSH: 'horizontal_push',
    VERTICAL_PUSH: 'vertical_push',
    HORIZONTAL_PULL: 'horizontal_pull',
    VERTICAL_PULL: 'vertical_pull',
    QUAD_DOMINANT: 'quad_dominant',
    HIP_DOMINANT: 'hip_dominant',
    BICEP_ISOLATION: 'bicep_isolation',
    TRICEP_ISOLATION: 'tricep_isolation',
    SHOULDER_PRESS: 'shoulder_press',
    LATERAL_RAISE: 'lateral_raise'
};

export const exerciseDatabase = [
    // CHEST EXERCISES
    {
        id: 'bench_press',
        name: 'Barbell Bench Press',
        primaryMuscle: MUSCLE_GROUPS.CHEST,
        secondaryMuscles: [MUSCLE_GROUPS.TRICEPS, MUSCLE_GROUPS.SHOULDERS],
        equipment: EQUIPMENT.BARBELL,
        similarityGroup: SIMILARITY_GROUPS.HORIZONTAL_PUSH
    },
    {
        id: 'incline_bench',
        name: 'Incline Barbell Bench Press',
        primaryMuscle: MUSCLE_GROUPS.CHEST,
        secondaryMuscles: [MUSCLE_GROUPS.TRICEPS, MUSCLE_GROUPS.SHOULDERS],
        equipment: EQUIPMENT.BARBELL,
        similarityGroup: SIMILARITY_GROUPS.HORIZONTAL_PUSH
    },
    {
        id: 'db_bench',
        name: 'Dumbbell Bench Press',
        primaryMuscle: MUSCLE_GROUPS.CHEST,
        secondaryMuscles: [MUSCLE_GROUPS.TRICEPS, MUSCLE_GROUPS.SHOULDERS],
        equipment: EQUIPMENT.DUMBBELL,
        similarityGroup: SIMILARITY_GROUPS.HORIZONTAL_PUSH
    },
    {
        id: 'db_incline',
        name: 'Incline Dumbbell Press',
        primaryMuscle: MUSCLE_GROUPS.CHEST,
        secondaryMuscles: [MUSCLE_GROUPS.TRICEPS, MUSCLE_GROUPS.SHOULDERS],
        equipment: EQUIPMENT.DUMBBELL,
        similarityGroup: SIMILARITY_GROUPS.HORIZONTAL_PUSH
    },
    {
        id: 'cable_fly',
        name: 'Cable Fly',
        primaryMuscle: MUSCLE_GROUPS.CHEST,
        secondaryMuscles: [],
        equipment: EQUIPMENT.CABLE,
        similarityGroup: SIMILARITY_GROUPS.HORIZONTAL_PUSH
    },
    {
        id: 'pushups',
        name: 'Push-ups',
        primaryMuscle: MUSCLE_GROUPS.CHEST,
        secondaryMuscles: [MUSCLE_GROUPS.TRICEPS, MUSCLE_GROUPS.SHOULDERS],
        equipment: EQUIPMENT.BODYWEIGHT,
        similarityGroup: SIMILARITY_GROUPS.HORIZONTAL_PUSH
    },

    // BACK EXERCISES
    {
        id: 'deadlift',
        name: 'Deadlift',
        primaryMuscle: MUSCLE_GROUPS.BACK,
        secondaryMuscles: [MUSCLE_GROUPS.GLUTES, MUSCLE_GROUPS.LEGS],
        equipment: EQUIPMENT.BARBELL,
        similarityGroup: SIMILARITY_GROUPS.HIP_DOMINANT
    },
    {
        id: 'barbell_row',
        name: 'Barbell Row',
        primaryMuscle: MUSCLE_GROUPS.BACK,
        secondaryMuscles: [MUSCLE_GROUPS.BICEPS],
        equipment: EQUIPMENT.BARBELL,
        similarityGroup: SIMILARITY_GROUPS.HORIZONTAL_PULL
    },
    {
        id: 'db_row',
        name: 'Dumbbell Row',
        primaryMuscle: MUSCLE_GROUPS.BACK,
        secondaryMuscles: [MUSCLE_GROUPS.BICEPS],
        equipment: EQUIPMENT.DUMBBELL,
        similarityGroup: SIMILARITY_GROUPS.HORIZONTAL_PULL
    },
    {
        id: 'pullup',
        name: 'Pull-up',
        primaryMuscle: MUSCLE_GROUPS.BACK,
        secondaryMuscles: [MUSCLE_GROUPS.BICEPS],
        equipment: EQUIPMENT.BODYWEIGHT,
        similarityGroup: SIMILARITY_GROUPS.VERTICAL_PULL
    },
    {
        id: 'lat_pulldown',
        name: 'Lat Pulldown',
        primaryMuscle: MUSCLE_GROUPS.BACK,
        secondaryMuscles: [MUSCLE_GROUPS.BICEPS],
        equipment: EQUIPMENT.MACHINE,
        similarityGroup: SIMILARITY_GROUPS.VERTICAL_PULL
    },
    {
        id: 'cable_row',
        name: 'Seated Cable Row',
        primaryMuscle: MUSCLE_GROUPS.BACK,
        secondaryMuscles: [MUSCLE_GROUPS.BICEPS],
        equipment: EQUIPMENT.CABLE,
        similarityGroup: SIMILARITY_GROUPS.HORIZONTAL_PULL
    },
    {
        id: 't_bar_row',
        name: 'T-Bar Row',
        primaryMuscle: MUSCLE_GROUPS.BACK,
        secondaryMuscles: [MUSCLE_GROUPS.BICEPS],
        equipment: EQUIPMENT.BARBELL,
        similarityGroup: SIMILARITY_GROUPS.HORIZONTAL_PULL
    },

    // SHOULDER EXERCISES
    {
        id: 'ohp',
        name: 'Overhead Press',
        primaryMuscle: MUSCLE_GROUPS.SHOULDERS,
        secondaryMuscles: [MUSCLE_GROUPS.TRICEPS],
        equipment: EQUIPMENT.BARBELL,
        similarityGroup: SIMILARITY_GROUPS.SHOULDER_PRESS
    },
    {
        id: 'db_shoulder_press',
        name: 'Dumbbell Shoulder Press',
        primaryMuscle: MUSCLE_GROUPS.SHOULDERS,
        secondaryMuscles: [MUSCLE_GROUPS.TRICEPS],
        equipment: EQUIPMENT.DUMBBELL,
        similarityGroup: SIMILARITY_GROUPS.SHOULDER_PRESS
    },
    {
        id: 'lateral_raise',
        name: 'Lateral Raise',
        primaryMuscle: MUSCLE_GROUPS.SHOULDERS,
        secondaryMuscles: [],
        equipment: EQUIPMENT.DUMBBELL,
        similarityGroup: SIMILARITY_GROUPS.LATERAL_RAISE
    },
    {
        id: 'front_raise',
        name: 'Front Raise',
        primaryMuscle: MUSCLE_GROUPS.SHOULDERS,
        secondaryMuscles: [],
        equipment: EQUIPMENT.DUMBBELL,
        similarityGroup: SIMILARITY_GROUPS.LATERAL_RAISE
    },
    {
        id: 'face_pull',
        name: 'Face Pull',
        primaryMuscle: MUSCLE_GROUPS.SHOULDERS,
        secondaryMuscles: [MUSCLE_GROUPS.BACK],
        equipment: EQUIPMENT.CABLE,
        similarityGroup: SIMILARITY_GROUPS.HORIZONTAL_PULL
    },

    // LEG EXERCISES
    {
        id: 'squat',
        name: 'Barbell Squat',
        primaryMuscle: MUSCLE_GROUPS.LEGS,
        secondaryMuscles: [MUSCLE_GROUPS.GLUTES],
        equipment: EQUIPMENT.BARBELL,
        similarityGroup: SIMILARITY_GROUPS.QUAD_DOMINANT
    },
    {
        id: 'front_squat',
        name: 'Front Squat',
        primaryMuscle: MUSCLE_GROUPS.LEGS,
        secondaryMuscles: [MUSCLE_GROUPS.GLUTES],
        equipment: EQUIPMENT.BARBELL,
        similarityGroup: SIMILARITY_GROUPS.QUAD_DOMINANT
    },
    {
        id: 'leg_press',
        name: 'Leg Press',
        primaryMuscle: MUSCLE_GROUPS.LEGS,
        secondaryMuscles: [MUSCLE_GROUPS.GLUTES],
        equipment: EQUIPMENT.MACHINE,
        similarityGroup: SIMILARITY_GROUPS.QUAD_DOMINANT
    },
    {
        id: 'leg_extension',
        name: 'Leg Extension',
        primaryMuscle: MUSCLE_GROUPS.LEGS,
        secondaryMuscles: [],
        equipment: EQUIPMENT.MACHINE,
        similarityGroup: SIMILARITY_GROUPS.QUAD_DOMINANT
    },
    {
        id: 'leg_curl',
        name: 'Leg Curl',
        primaryMuscle: MUSCLE_GROUPS.LEGS,
        secondaryMuscles: [],
        equipment: EQUIPMENT.MACHINE,
        similarityGroup: SIMILARITY_GROUPS.HIP_DOMINANT
    },
    {
        id: 'romanian_deadlift',
        name: 'Romanian Deadlift',
        primaryMuscle: MUSCLE_GROUPS.LEGS,
        secondaryMuscles: [MUSCLE_GROUPS.GLUTES, MUSCLE_GROUPS.BACK],
        equipment: EQUIPMENT.BARBELL,
        similarityGroup: SIMILARITY_GROUPS.HIP_DOMINANT
    },
    {
        id: 'lunges',
        name: 'Walking Lunges',
        primaryMuscle: MUSCLE_GROUPS.LEGS,
        secondaryMuscles: [MUSCLE_GROUPS.GLUTES],
        equipment: EQUIPMENT.DUMBBELL,
        similarityGroup: SIMILARITY_GROUPS.QUAD_DOMINANT
    },
    {
        id: 'bulgarian_split',
        name: 'Bulgarian Split Squat',
        primaryMuscle: MUSCLE_GROUPS.LEGS,
        secondaryMuscles: [MUSCLE_GROUPS.GLUTES],
        equipment: EQUIPMENT.DUMBBELL,
        similarityGroup: SIMILARITY_GROUPS.QUAD_DOMINANT
    },

    // GLUTE EXERCISES
    {
        id: 'hip_thrust',
        name: 'Hip Thrust',
        primaryMuscle: MUSCLE_GROUPS.GLUTES,
        secondaryMuscles: [MUSCLE_GROUPS.LEGS],
        equipment: EQUIPMENT.BARBELL,
        similarityGroup: SIMILARITY_GROUPS.HIP_DOMINANT
    },
    {
        id: 'glute_bridge',
        name: 'Glute Bridge',
        primaryMuscle: MUSCLE_GROUPS.GLUTES,
        secondaryMuscles: [MUSCLE_GROUPS.LEGS],
        equipment: EQUIPMENT.BODYWEIGHT,
        similarityGroup: SIMILARITY_GROUPS.HIP_DOMINANT
    },

    // ARM EXERCISES
    {
        id: 'barbell_curl',
        name: 'Barbell Curl',
        primaryMuscle: MUSCLE_GROUPS.BICEPS,
        secondaryMuscles: [],
        equipment: EQUIPMENT.BARBELL,
        similarityGroup: SIMILARITY_GROUPS.BICEP_ISOLATION
    },
    {
        id: 'db_curl',
        name: 'Dumbbell Curl',
        primaryMuscle: MUSCLE_GROUPS.BICEPS,
        secondaryMuscles: [],
        equipment: EQUIPMENT.DUMBBELL,
        similarityGroup: SIMILARITY_GROUPS.BICEP_ISOLATION
    },
    {
        id: 'hammer_curl',
        name: 'Hammer Curl',
        primaryMuscle: MUSCLE_GROUPS.BICEPS,
        secondaryMuscles: [],
        equipment: EQUIPMENT.DUMBBELL,
        similarityGroup: SIMILARITY_GROUPS.BICEP_ISOLATION
    },
    {
        id: 'preacher_curl',
        name: 'Preacher Curl',
        primaryMuscle: MUSCLE_GROUPS.BICEPS,
        secondaryMuscles: [],
        equipment: EQUIPMENT.BARBELL,
        similarityGroup: SIMILARITY_GROUPS.BICEP_ISOLATION
    },
    {
        id: 'cable_curl',
        name: 'Cable Curl',
        primaryMuscle: MUSCLE_GROUPS.BICEPS,
        secondaryMuscles: [],
        equipment: EQUIPMENT.CABLE,
        similarityGroup: SIMILARITY_GROUPS.BICEP_ISOLATION
    },
    {
        id: 'tricep_pushdown',
        name: 'Tricep Pushdown',
        primaryMuscle: MUSCLE_GROUPS.TRICEPS,
        secondaryMuscles: [],
        equipment: EQUIPMENT.CABLE,
        similarityGroup: SIMILARITY_GROUPS.TRICEP_ISOLATION
    },
    {
        id: 'overhead_extension',
        name: 'Overhead Tricep Extension',
        primaryMuscle: MUSCLE_GROUPS.TRICEPS,
        secondaryMuscles: [],
        equipment: EQUIPMENT.DUMBBELL,
        similarityGroup: SIMILARITY_GROUPS.TRICEP_ISOLATION
    },
    {
        id: 'skull_crusher',
        name: 'Skull Crusher',
        primaryMuscle: MUSCLE_GROUPS.TRICEPS,
        secondaryMuscles: [],
        equipment: EQUIPMENT.BARBELL,
        similarityGroup: SIMILARITY_GROUPS.TRICEP_ISOLATION
    },
    {
        id: 'dips',
        name: 'Dips',
        primaryMuscle: MUSCLE_GROUPS.TRICEPS,
        secondaryMuscles: [MUSCLE_GROUPS.CHEST],
        equipment: EQUIPMENT.BODYWEIGHT,
        similarityGroup: SIMILARITY_GROUPS.TRICEP_ISOLATION
    },
    {
        id: 'close_grip_bench',
        name: 'Close Grip Bench Press',
        primaryMuscle: MUSCLE_GROUPS.TRICEPS,
        secondaryMuscles: [MUSCLE_GROUPS.CHEST],
        equipment: EQUIPMENT.BARBELL,
        similarityGroup: SIMILARITY_GROUPS.TRICEP_ISOLATION
    },

    // ABS/CORE EXERCISES
    {
        id: 'plank',
        name: 'Plank',
        primaryMuscle: MUSCLE_GROUPS.ABS,
        secondaryMuscles: [],
        equipment: EQUIPMENT.BODYWEIGHT,
        similarityGroup: 'core_stability'
    },
    {
        id: 'crunches',
        name: 'Crunches',
        primaryMuscle: MUSCLE_GROUPS.ABS,
        secondaryMuscles: [],
        equipment: EQUIPMENT.BODYWEIGHT,
        similarityGroup: 'core_flexion'
    },
    {
        id: 'leg_raises',
        name: 'Hanging Leg Raises',
        primaryMuscle: MUSCLE_GROUPS.ABS,
        secondaryMuscles: [],
        equipment: EQUIPMENT.BODYWEIGHT,
        similarityGroup: 'core_flexion'
    },
    {
        id: 'russian_twist',
        name: 'Russian Twist',
        primaryMuscle: MUSCLE_GROUPS.ABS,
        secondaryMuscles: [],
        equipment: EQUIPMENT.BODYWEIGHT,
        similarityGroup: 'core_rotation'
    },
    {
        id: 'cable_crunch',
        name: 'Cable Crunch',
        primaryMuscle: MUSCLE_GROUPS.ABS,
        secondaryMuscles: [],
        equipment: EQUIPMENT.CABLE,
        similarityGroup: 'core_flexion'
    },
    {
        id: 'ab_wheel',
        name: 'Ab Wheel Rollout',
        primaryMuscle: MUSCLE_GROUPS.ABS,
        secondaryMuscles: [],
        equipment: EQUIPMENT.BODYWEIGHT,
        similarityGroup: 'core_stability'
    }
];

// Helper functions
export const getExerciseById = (id) => {
    return exerciseDatabase.find(ex => ex.id === id);
};

export const getExercisesByMuscle = (muscle) => {
    return exerciseDatabase.filter(ex => ex.primaryMuscle === muscle);
};

export const getExercisesByEquipment = (equipment) => {
    return exerciseDatabase.filter(ex => ex.equipment === equipment);
};

export const getSimilarExercises = (exerciseId) => {
    const exercise = getExerciseById(exerciseId);
    if (!exercise) return [];

    return exerciseDatabase.filter(ex =>
        ex.id !== exerciseId &&
        ex.similarityGroup === exercise.similarityGroup
    );
};

export const searchExercises = (query) => {
    const lowerQuery = query.toLowerCase();
    return exerciseDatabase.filter(ex =>
        ex.name.toLowerCase().includes(lowerQuery) ||
        ex.primaryMuscle.toLowerCase().includes(lowerQuery) ||
        ex.equipment.toLowerCase().includes(lowerQuery)
    );
};

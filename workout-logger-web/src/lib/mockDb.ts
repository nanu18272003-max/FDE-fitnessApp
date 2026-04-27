export let MOCK_EXERCISES = [
  { id: "e1", name: "Bench Press", bodyPart: "Chest", target: "Chest", equipment: "Barbell" },
  { id: "e2", name: "Squat", bodyPart: "Quadriceps", target: "Quadriceps", equipment: "Barbell" },
  { id: "e3", name: "Lat Pulldown", bodyPart: "Lats", target: "Lats", equipment: "Cable" },
  { id: "e4", name: "Dumbbell Shoulder Press", bodyPart: "Shoulders", target: "Shoulders", equipment: "Dumbbell" },
  { id: "e5", name: "Deadlift", bodyPart: "Lower Back", target: "Lower Back", equipment: "Barbell" },
  { id: "e6", name: "Barbell Curl", bodyPart: "Biceps", target: "Biceps", equipment: "Barbell" },
  { id: "e7", name: "Tricep Pushdown", bodyPart: "Triceps", target: "Triceps", equipment: "Cable" },
  { id: "e8", name: "Leg Press", bodyPart: "Quadriceps", target: "Quadriceps", equipment: "Machine" },
];

const day = 86400000;

export let MOCK_WORKOUTS: any[] = [
  {
    id: "w7",
    name: "Leg Day (Heavy)",
    date: new Date(Date.now() - 1 * day).toISOString(),
    duration: 65,
    totalExercises: 2,
    totalLifted: 6400,
    target: ["Quadriceps"],
    exercises: [
        { 
            id: "ex2", name: "Squat", target: "Quadriceps", equipment: "Barbell", 
            sets: [
                { type: "STANDARD", reps: 8, weight: 120 },
                { type: "STANDARD", reps: 8, weight: 120 },
                { type: "STANDARD", reps: 8, weight: 120 },
                { type: "STANDARD", reps: 8, weight: 120 }
            ] 
        },
        { 
            id: "ex8", name: "Leg Press", target: "Quadriceps", equipment: "Machine", 
            sets: [
                { type: "STANDARD", reps: 12, weight: 200 },
                { type: "STANDARD", reps: 12, weight: 200 },
                { type: "STANDARD", reps: 10, weight: 220 }
            ] 
        }
    ]
  },
  {
    id: "w6",
    name: "Back & Biceps",
    date: new Date(Date.now() - 3 * day).toISOString(),
    duration: 55,
    totalExercises: 3,
    totalLifted: 3950,
    target: ["Lats", "Lower Back", "Biceps"],
    exercises: [
        { 
            id: "ex5", name: "Deadlift", target: "Lower Back", equipment: "Barbell", 
            sets: [
                { type: "STANDARD", reps: 5, weight: 140 },
                { type: "STANDARD", reps: 5, weight: 140 },
                { type: "STANDARD", reps: 5, weight: 140 }
            ] 
        },
        { 
            id: "ex3", name: "Lat Pulldown", target: "Lats", equipment: "Cable", 
            sets: [
                { type: "STANDARD", reps: 10, weight: 65 },
                { type: "STANDARD", reps: 10, weight: 65 },
                { type: "STANDARD", reps: 10, weight: 65 }
            ] 
        },
        { 
            id: "ex6", name: "Barbell Curl", target: "Biceps", equipment: "Barbell", 
            sets: [
                { type: "STANDARD", reps: 12, weight: 30 },
                { type: "STANDARD", reps: 12, weight: 30 },
                { type: "STANDARD", reps: 10, weight: 35 }
            ] 
        }
    ]
  },
  {
    id: "w5",
    name: "Chest & Triceps",
    date: new Date(Date.now() - 5 * day).toISOString(),
    duration: 50,
    totalExercises: 2,
    totalLifted: 2400,
    target: ["Chest", "Triceps"],
    exercises: [
        { 
            id: "ex1", name: "Bench Press", target: "Chest", equipment: "Barbell", 
            sets: [
                { type: "STANDARD", reps: 8, weight: 80 },
                { type: "STANDARD", reps: 8, weight: 80 },
                { type: "STANDARD", reps: 8, weight: 80 }
            ] 
        },
        { 
            id: "ex7", name: "Tricep Pushdown", target: "Triceps", equipment: "Cable", 
            sets: [
                { type: "STANDARD", reps: 12, weight: 40 },
                { type: "STANDARD", reps: 12, weight: 40 },
                { type: "STANDARD", reps: 12, weight: 40 }
            ] 
        }
    ],
    comment: "Felt strong today!"
  },
  {
    id: "w4",
    name: "Shoulder Day",
    date: new Date(Date.now() - 8 * day).toISOString(),
    duration: 45,
    totalExercises: 1,
    totalLifted: 1200,
    target: ["Shoulders"],
    exercises: [
        { 
            id: "ex4", name: "Dumbbell Shoulder Press", target: "Shoulders", equipment: "Dumbbell", 
            sets: [
                { type: "STANDARD", reps: 10, weight: 40 },
                { type: "STANDARD", reps: 10, weight: 40 },
                { type: "STANDARD", reps: 10, weight: 40 }
            ] 
        }
    ]
  },
  {
    id: "w3",
    name: "Leg Day (Volume)",
    date: new Date(Date.now() - 10 * day).toISOString(),
    duration: 60,
    totalExercises: 2,
    totalLifted: 5800,
    target: ["Quadriceps"],
    exercises: [
        { 
            id: "ex2", name: "Squat", target: "Quadriceps", equipment: "Barbell", 
            sets: [
                { type: "STANDARD", reps: 12, weight: 100 },
                { type: "STANDARD", reps: 12, weight: 100 },
                { type: "STANDARD", reps: 12, weight: 100 }
            ] 
        },
        { 
            id: "ex8", name: "Leg Press", target: "Quadriceps", equipment: "Machine", 
            sets: [
                { type: "STANDARD", reps: 15, weight: 180 },
                { type: "STANDARD", reps: 15, weight: 180 }
            ] 
        }
    ]
  },
  {
    id: "w2",
    name: "Back & Biceps",
    date: new Date(Date.now() - 12 * day).toISOString(),
    duration: 50,
    totalExercises: 2,
    totalLifted: 3200,
    target: ["Lats", "Biceps"],
    exercises: [
        { 
            id: "ex3", name: "Lat Pulldown", target: "Lats", equipment: "Cable", 
            sets: [
                { type: "STANDARD", reps: 12, weight: 60 },
                { type: "STANDARD", reps: 12, weight: 60 },
                { type: "STANDARD", reps: 12, weight: 60 }
            ] 
        },
        { 
            id: "ex6", name: "Barbell Curl", target: "Biceps", equipment: "Barbell", 
            sets: [
                { type: "STANDARD", reps: 10, weight: 30 },
                { type: "STANDARD", reps: 10, weight: 30 },
                { type: "STANDARD", reps: 10, weight: 30 }
            ] 
        }
    ]
  },
  {
    id: "w1",
    name: "Chest & Triceps",
    date: new Date(Date.now() - 14 * day).toISOString(),
    duration: 55,
    totalExercises: 2,
    totalLifted: 2200,
    target: ["Chest", "Triceps"],
    exercises: [
        { 
            id: "ex1", name: "Bench Press", target: "Chest", equipment: "Barbell", 
            sets: [
                { type: "STANDARD", reps: 8, weight: 75 },
                { type: "STANDARD", reps: 8, weight: 75 },
                { type: "STANDARD", reps: 8, weight: 75 }
            ] 
        },
        { 
            id: "ex7", name: "Tricep Pushdown", target: "Triceps", equipment: "Cable", 
            sets: [
                { type: "STANDARD", reps: 10, weight: 40 },
                { type: "STANDARD", reps: 10, weight: 40 }
            ] 
        }
    ]
  }
];

export let MOCK_USERS = [
  { 
      id: "1", 
      name: "Anurag", 
      email: "anurag@fitlogr.com", 
      avatarUrl: "",
      totalWorkouts: 7,
      totalLifted: 25150
  }
];

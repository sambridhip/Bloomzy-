
/* BLOOMZY SMART WORKOUTS — IMPROVED */
(function () {
  "use strict";

  const exercises = [
    {
      name: "Squats",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Stand with feet shoulder-width apart. Push hips back, bend knees and keep your chest lifted. Push through your feet to stand.",
      easy: "Sit-to-stand from a chair",
      hard: "Hold light dumbbells"
    },
    {
      name: "Reverse lunges",
      reps: ["2 × 8 each leg", "3 × 10 each leg", "3 × 12 each leg"],
      how: "Step one foot backwards and bend both knees. Keep your front knee aligned with your foot. Push back to standing.",
      easy: "Hold a wall for balance",
      hard: "Hold dumbbells"
    },
    {
      name: "Glute bridges",
      reps: ["2 × 12", "3 × 15", "3 × 20"],
      how: "Lie on your back with knees bent. Lift your hips, squeeze your glutes and lower slowly.",
      easy: "Lift your hips halfway",
      hard: "Try single-leg bridges"
    },
    {
      name: "Wall push-ups",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Place hands on a wall at chest height. Keep your body straight, bend your elbows and push away.",
      easy: "Stand closer to the wall",
      hard: "Use a sturdy lower surface"
    },
    {
      name: "Bird dogs",
      reps: ["2 × 8 each side", "3 × 10 each side", "3 × 12 each side"],
      how: "Start on hands and knees. Extend your opposite arm and leg while keeping your back steady.",
      easy: "Move one limb at a time",
      hard: "Pause for three seconds"
    },
    {
      name: "Marching",
      reps: ["2 × 30 seconds", "3 × 45 seconds", "3 × 60 seconds"],
      how: "Stand tall and march on the spot. Lift your knees comfortably and swing your arms.",
      easy: "March slowly",
      hard: "Lift knees higher"
    },
    {
      name: "Dumbbell rows",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Hinge forward with a straight back. Pull your elbows towards your hips and lower slowly.",
      easy: "Use light water bottles",
      hard: "Increase weight gradually"
    },
    {
      name: "Dead bugs",
      reps: ["2 × 8 each side", "3 × 10 each side", "3 × 12 each side"],
      how: "Lie on your back with arms raised and knees bent. Lower opposite arm and leg while keeping your back steady.",
      easy: "Move one limb at a time",
      hard: "Extend your legs further"
    },
    {
      name: "Step-ups",
      reps: ["2 × 8 each leg", "3 × 10 each leg", "3 × 12 each leg"],
      how: "Use a stable low step. Place your whole foot on it and step up and down with control.",
      easy: "Use a lower step",
      hard: "Hold light dumbbells"
    },
    {
      name: "Plank",
      reps: ["2 × 15 seconds", "3 × 20 seconds", "3 × 35 seconds"],
      how: "Rest on your forearms and toes or knees. Keep your body straight and tighten your stomach.",
      easy: "Plank on your knees",
      hard: "Hold for longer"
    },
    {
      name: "Floor press",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Lie on your back with knees bent. Lower your elbows gently towards the floor, then press up.",
      easy: "Use light weights",
      hard: "Increase weight gradually"
    },
    {
      name: "Side steps",
      reps: ["2 × 30 seconds", "3 × 45 seconds", "3 × 60 seconds"],
      how: "Stand with knees slightly bent. Step sideways, bring the other foot in and repeat.",
      easy: "Take smaller steps",
      hard: "Add a resistance band"
    }
  ];

  const levels = {
    Beginner: {
      index: 0,
      description: "Gentle movements to build confidence, strength and fitness.",
      workouts: [
        [0, 2, 3, 5],
        [4, 7, 11, 9],
        [0, 2, 5, 8],
        [3, 4, 7, 9]
      ]
    },
    Intermediate: {
      index: 1,
      description: "Build strength, endurance and muscle tone.",
      workouts: [
        [0, 1, 2, 3],
        [4, 6, 7, 9],
        [0, 2, 8, 11],
        [1, 3, 6, 10]
      ]
    },
    Advanced: {
      index: 2,
      description: "A more challenging strength and conditioning routine.",
      workouts: [
        [0, 1, 2, 9],
        [3, 6, 7, 10],
        [0, 1, 8, 11],
        [2, 4, 6, 9]
      ]
    }
  };

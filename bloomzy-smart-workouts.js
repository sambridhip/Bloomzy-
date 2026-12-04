
/* BLOOMZY MOVE — COMBINED WORKOUT PLANNER */
(() => {
  "use strict";

  const STORAGE = "bloomzySmartWorkouts";
  const DB_URL = "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json";
  const IMAGE_BASE = "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/";

  const defaultData = {
    level: "Beginner",
    gear: "home",
    cycleStart: new Date().toISOString().slice(0, 10),
    done: [],
    completed: 0,
    weights: {},
    history: [],
    stepGoal: 8000,
    steps: {}
  };

  let data;
  try {
    data = {
      ...defaultData,
      ...JSON.parse(localStorage.getItem(STORAGE) || "{}")
    };
  } catch {
    data = { ...defaultData };
  }

  // Keep the equipment selection from the newer version.
  if (data.equipment && !data.gear) data.gear = data.equipment;
  if (!["home", "homeplus", "gym"].includes(data.gear)) data.gear = "home";
  if (!["Beginner", "Intermediate", "Advanced"].includes(data.level)) {
    data.level = "Beginner";
  }

  data.done = Array.isArray(data.done) ? data.done : [];
  data.weights = data.weights || {};
  data.history = Array.isArray(data.history) ? data.history : [];
  data.steps = data.steps || {};
  data.stepGoal = Number(data.stepGoal) || 8000;

  function save() {
    try {
      localStorage.setItem(STORAGE, JSON.stringify(data));
    } catch (error) {
      console.warn("Bloomzy could not save progress.", error);
    }
  }

  const schedule = [
    "Leg Day",
    "Rest Day",
    "Arm Day",
    "Rest Day",
    "Leg Day",
    "Rest Day",
    "Arm Day",
    "Rest Day",
    "Leg Day",
    "Rest Day",
    "Arm Day",
    "Rest Day",
    "Full Body",
    "Rest Day"
  ];

  // Exercise instructions and options.
  // Reps are Beginner, Intermediate, Advanced.
  function exercise(name, reps, how, easy, hard, photoName) {
    return { name, reps, how, easy, hard, photoName: photoName || name };
  }

  const exercises = {
    "Leg Day": {
      home: [
        exercise("Squats", ["2 × 10", "3 × 12", "3 × 15"],
          "Stand with feet about shoulder-width apart. Push your hips back, bend your knees and keep your chest lifted. Push through your feet to stand.",
          "Sit down and stand up from a sturdy chair.",
          "Hold light water bottles or dumbbells.", "Squat"),
        exercise("Reverse Lunges", ["2 × 8 each leg", "3 × 10 each leg", "3 × 12 each leg"],
          "Step one foot backwards and bend both knees. Keep your front knee aligned with your foot. Push back to standing.",
          "Hold a wall for balance or use a smaller step.",
          "Add light weights.", "Reverse Lunge"),
        exercise("Glute Bridges", ["2 × 12", "3 × 15", "3 × 20"],
          "Lie on your back with knees bent. Lift your hips, squeeze your glutes and lower slowly.",
          "Lift your hips only halfway.",
          "Try single-leg bridges.", "Glute Bridge"),
        exercise("Calf Raises", ["2 × 12", "3 × 15", "3 × 20"],
          "Stand tall and slowly lift your heels. Pause, then lower with control.",
          "Hold a wall or chair for balance.",
          "Use a step or hold light weights.", "Standing Calf Raise"),
        exercise("Wall Sit", ["2 × 20 sec", "3 × 30 sec", "3 × 45 sec"],
          "Lean against a wall and slide down slightly. Keep your knees comfortable and hold the position.",
          "Stay higher up the wall.",
          "Hold the position for longer.", "Wall Sit")
      ],
      homeplus: [
        exercise("Goblet Squats", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold one dumbbell or water bottle close to your chest. Squat with your chest lifted, then stand.",
          "Do the movement without weight.",
          "Increase the weight slightly when your form is good.", "Goblet Squat"),
        exercise("Dumbbell Lunges", ["2 × 8 each leg", "3 × 10 each leg", "3 × 12 each leg"],
          "Hold light weights at your sides. Step backwards and bend both knees, then return to standing.",
          "Do bodyweight reverse lunges.",
          "Increase weight gradually.", "Dumbbell Lunge"),
        exercise("Romanian Deadlifts", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold weights in front of your thighs. Push your hips backwards with a soft knee bend and a straight back. Stand tall.",
          "Practise the hip movement without weights.",
          "Increase the weight gradually.", "Dumbbell Romanian Deadlift"),
        exercise("Glute Bridges", ["2 × 12", "3 × 15", "3 × 20"],
          "Lie on your back with knees bent. Lift your hips and squeeze your glutes.",
          "Lift halfway.",
          "Place a light weight across your hips if comfortable.", "Glute Bridge"),
        exercise("Calf Raises", ["2 × 12", "3 × 15", "3 × 20"],
          "Lift your heels slowly, pause and lower with control.",
          "Hold a wall for balance.",
          "Hold light dumbbells.", "Standing Calf Raise")
      ],
      gym: [
        exercise("Dumbbell Squats", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold dumbbells at your sides. Squat with your chest lifted and stand through your feet.",
          "Use lighter weights or bodyweight.",
          "Increase weight gradually.", "Dumbbell Squat"),
        exercise("Romanian Deadlifts", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold dumbbells in front of your thighs. Push your hips back while keeping your back straight.",
          "Use light weights.",
          "Increase weight when your technique is consistent.", "Dumbbell Romanian Deadlift"),
        exercise("Walking Lunges", ["2 × 8 each leg", "3 × 10 each leg", "3 × 12 each leg"],
          "Step forward into a controlled lunge. Push through the front foot and continue walking.",
          "Do reverse lunges while holding a support.",
          "Hold light dumbbells.", "Walking Lunge"),
        exercise("Hip Thrusts", ["2 × 10", "3 × 12", "3 × 15"],
          "Rest your upper back against a stable bench. Lift your hips and squeeze your glutes.",
          "Do glute bridges on the floor.",
          "Add a suitable weight across your hips.", "Barbell Hip Thrust"),
        exercise("Calf Raises", ["2 × 12", "3 × 15", "3 × 20"],
          "Rise onto your toes slowly and lower with control.",
          "Use bodyweight and hold a support.",
          "Hold dumbbells.", "Standing Calf Raise")
      ]
    },

    "Arm Day": {
      home: [
        exercise("Wall Push-ups", ["2 × 10", "3 × 12", "3 × 15"],
          "Place your hands on a wall at chest height. Keep your body straight, bend your elbows and push away.",
          "Stand closer to the wall.",
          "Use a sturdy lower surface.", "Push Up"),
        exercise("Arm Circles", ["2 × 20 sec", "3 × 30 sec", "3 × 45 sec"],
          "Stretch your arms out to the sides and make small controlled circles.",
          "Make smaller circles.",
          "Make slightly larger circles.", "Arm Circle"),
        exercise("Tricep Dips", ["2 × 8", "3 × 10", "3 × 12"],
          "Use a stable chair only if it cannot move. Bend your elbows slightly and push back up.",
          "Skip dips and do wall push-ups instead.",
          "Increase repetitions gradually.", "Bench Dip"),
        exercise("Bird Dogs", ["2 × 8 each side", "3 × 10 each side", "3 × 12 each side"],
          "Start on hands and knees. Extend your opposite arm and leg while keeping your back steady.",
          "Move one limb at a time.",
          "Pause for three seconds.", "Bird Dog"),
        exercise("Plank", ["2 × 15 sec", "3 × 20 sec", "3 × 35 sec"],
          "Rest on your forearms and toes or knees. Keep your body straight and tighten your stomach.",
          "Plank on your knees.",
          "Hold for longer.", "Plank")
      ],
      homeplus: [
        exercise("Bicep Curls", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold dumbbells or water bottles at your sides. Bend your elbows to lift, then lower slowly.",
          "Use lighter bottles.",
          "Increase weight gradually.", "Dumbbell Biceps Curl"),
        exercise("Shoulder Press", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold weights near your shoulders. Press upwards without arching your back, then lower slowly.",
          "Use lighter bottles or press one arm at a time.",
          "Increase weight gradually.", "Dumbbell Shoulder Press"),
        exercise("Resistance Band Rows", ["2 × 10", "3 × 12", "3 × 15"],
          "Secure the band safely. Pull your elbows back towards your body and release slowly.",
          "Use a lighter band.",
          "Use a slightly stronger band.", "Band Row"),
        exercise("Tricep Extensions", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold one light weight overhead. Bend your elbows and slowly straighten your arms.",
          "Use a lighter weight.",
          "Increase weight gradually.", "Dumbbell Triceps Extension"),
        exercise("Lateral Raises", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold light weights at your sides. Raise your arms outwards to shoulder height and lower slowly.",
          "Use no weight or lighter bottles.",
          "Increase weight only when controlled.", "Dumbbell Lateral Raise")
      ],
      gym: [
        exercise("Dumbbell Bicep Curls", ["2 × 10", "3 × 12", "3 × 15"],
          "Keep your elbows near your sides. Curl the weights up and lower slowly.",
          "Use lighter dumbbells.",
          "Increase weight gradually.", "Dumbbell Biceps Curl"),
        exercise("Shoulder Press", ["2 × 10", "3 × 12", "3 × 15"],
          "Press dumbbells upwards from shoulder height. Keep your ribs down and lower slowly.",
          "Use lighter dumbbells.",
          "Increase weight gradually.", "Dumbbell Shoulder Press"),
        exercise("Dumbbell Rows", ["2 × 10", "3 × 12", "3 × 15"],
          "Hinge forward with a straight back. Pull your elbows towards your hips and lower slowly.",
          "Use light weights or water bottles.",
          "Increase weight gradually.", "Dumbbell Row"),
        exercise("Tricep Extensions", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold a dumbbell overhead. Bend your elbows and straighten your arms with control.",
          "Use a lighter weight.",
          "Increase weight gradually.", "Dumbbell Triceps Extension"),
        exercise("Lateral Raises", ["2 × 10", "3 × 12", "3 × 15"],
          "Raise light dumbbells out to the sides to shoulder height. Lower slowly.",
          "Use lighter weights.",
          "Increase weight gradually.", "Dumbbell Lateral Raise")
      ]
    },

    "Full Body": {
      home: [
        exercise("Squats", ["2 × 10", "3 × 12", "3 × 15"],
          "Push your hips back, bend your knees and stand up with control.",
          "Sit-to-stand from a chair.",
          "Hold light weights.", "Squat"),
        exercise("Wall Push-ups", ["2 × 10", "3 × 12", "3 × 15"],
          "Keep your body straight as you bend your elbows towards the wall and push away.",
          "Stand closer to the wall.",
          "Use a sturdy lower surface.", "Push Up"),
        exercise("Reverse Lunges", ["2 × 8 each leg", "3 × 10 each leg", "3 × 12 each leg"],
          "Step backwards and bend both knees. Return to standing.",
          "Hold a wall for balance.",
          "Hold light weights.", "Reverse Lunge"),
        exercise("Glute Bridges", ["2 × 12", "3 × 15", "3 × 20"],
          "Lie on your back, lift your hips and squeeze your glutes.",
          "Lift halfway.",
          "Try single-leg bridges.", "Glute Bridge"),
        exercise("Plank", ["2 × 15 sec", "3 × 20 sec", "3 × 35 sec"],
          "Keep your body straight and your stomach gently tightened.",
          "Plank on your knees.",
          "Hold for longer.", "Plank")
      ],
      homeplus: [
        exercise("Goblet Squats", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold a dumbbell or water bottle at your chest and squat with control.",
          "Use bodyweight.",
          "Increase weight gradually.", "Goblet Squat"),
        exercise("Dumbbell Rows", ["2 × 10", "3 × 12", "3 × 15"],
          "Hinge forward with a straight back. Pull your elbows towards your hips.",
          "Use light water bottles.",
          "Increase weight gradually.", "Dumbbell Row"),
        exercise("Dumbbell Lunges", ["2 × 8 each leg", "3 × 10 each leg", "3 × 12 each leg"],
          "Hold light weights and step backwards into a controlled lunge.",
          "Use bodyweight.",
          "Increase weight gradually.", "Dumbbell Lunge"),
        exercise("Shoulder Press", ["2 × 10", "3 × 12", "3 × 15"],
          "Press weights upwards from shoulder height and lower slowly.",
          "Use lighter weights.",
          "Increase weight gradually.", "Dumbbell Shoulder Press"),
        exercise("Plank", ["2 × 15 sec", "3 × 20 sec", "3 × 35 sec"],
          "Keep your body straight and stomach gently tightened.",
          "Plank on your knees.",
          "Hold for longer.", "Plank")
      ],
      gym: [
        exercise("Dumbbell Squats", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold dumbbells at your sides. Squat and stand with control.",
          "Use lighter dumbbells.",
          "Increase weight gradually.", "Dumbbell Squat"),
        exercise("Romanian Deadlifts", ["2 × 10", "3 × 12", "3 × 15"],
          "Push your hips backwards with a straight back and soft knees.",
          "Use lighter weights.",
          "Increase weight gradually.", "Dumbbell Romanian Deadlift"),
        exercise("Dumbbell Bench Press", ["2 × 10", "3 × 12", "3 × 15"],
          "Lie on a stable bench. Press dumbbells upwards and lower them slowly.",
          "Use lighter weights.",
          "Increase weight gradually.", "Dumbbell Bench Press"),
        exercise("Dumbbell Rows", ["2 × 10", "3 × 12", "3 × 15"],
          "Hinge forward with a straight back and pull your elbows towards your hips.",
          "Use lighter dumbbells.",
          "Increase weight gradually.", "Dumbbell Row"),
        exercise("Plank", ["2 × 15 sec", "3 × 20 sec", "3 × 35 sec"],
          "Keep your body straight and stomach gently tightened.",
          "Plank on your knees.",
          "Hold for longer.", "Plank")
      ]
    }
  };

  const levelInfo = {
    Beginner: {
      index: 0,
      description: "Gentle movements to build confidence, strength and fitness."
    },
    Intermediate: {
      index: 1,
      description: "Build strength, endurance and muscle tone."
    },
    Advanced: {
      index: 2,
      description: "A more challenging strength and conditioning routine."
    }
  };

  const todayKey = new Date().toISOString().slice(0, 10);

  function cycleDay() {
    const start = new Date(data.cycleStart + "T12:00:00");
    const now = new Date(todayKey + "T12:00:00");
    const days = Math.floor((now - start) / 86400000);
    return ((days % 14) + 14) % 14;
  }

  function dayType(dayNumber) {
    return schedule[dayNumber - 1];
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  // Remove an earlier copy if the script is loaded again.
  document.querySelector("#bloomzy-workout-button")?.remove();
  document.querySelector("#bloomzy-workout-panel")?.remove();
  document.querySelector("#bloomzy-combined-style")?.remove();

  const style = document.createElement("style");
  style.id = "bloomzy-combined-style";
  style.textContent = `
    #bloomzy-workout-button {
      display:block; width:calc(100% - 24px); max-width:420px;
      margin:16px auto; padding:15px; border:0; border-radius:18px;
      background:#7655a5; color:white; font-size:16px;
      font-weight:bold; cursor:pointer; box-shadow:0 3px 12px #0002;
    }
    #bloomzy-workout-panel {
      position:fixed; inset:3%; z-index:999999; overflow:auto;
      background:#fff; color:#292333; border-radius:20px;
      padding:20px; box-shadow:0 5px 35px #0005;
      font-family:Arial,sans-serif;
    }
    #bloomzy-workout-panel[hidden] {display:none}
    #bloomzy-workout-panel h2 {color:#7655a5}
    #bloomzy-workout-panel p {line-height:1.55}
    #bloomzy-workout-panel button {
      background:#7655a5; color:white; border:0;
      border-radius:12px; padding:11px 14px;
      margin:5px 3px; cursor:pointer; font-size:14px;
    }
    #bloomzy-workout-panel button.selected {
      background:#43285f; outline:3px solid #d9c6ed;
    }
    #bloomzy-workout-panel button:disabled {opacity:.5;cursor:not-allowed}
    #bloomzy-workout-panel input,
    #bloomzy-workout-panel select {
      padding:9px; border:1px solid #d9cbd9; border-radius:9px;
      max-width:100%;
    }
    #bloomzy-workout-panel .exercise {
      background:#f5f0fa; padding:15px;
      border-radius:14px; margin:12px 0;
    }
    #bloomzy-workout-panel .bw-exercise-row {
      display:grid; grid-template-columns:105px 1fr;
      gap:13px; align-items:start;
    }
    #bloomzy-workout-panel .bw-photo {
      width:105px; height:105px; object-fit:cover;
      border-radius:12px; background:#e9e1ef;
    }
    #bloomzy-workout-panel a {
      display:inline-block; color:#67438e;
      font-weight:bold; margin:8px 0;
    }
    #bloomzy-workout-panel .bw-muted {font-size:13px;color:#716879}
    #bloomzy-workout-panel .bw-rest {
      background:#f8eff8; border-radius:16px;
      padding:22px; text-align:center;
    }
    #bloomzy-workout-panel .bw-rest-icon {font-size:44px}
    #bloomzy-workout-panel .bw-progress {
      height:13px; background:#eee5ee;
      border-radius:20px; overflow:hidden; margin:10px 0;
    }
    #bloomzy-workout-panel .bw-progress span {
      display:block; height:100%; background:#bd83bd;
    }
    #bloomzy-workout-panel .bw-label {
      display:inline-flex; flex-direction:column;
      gap:5px; margin:5px 8px 5px 0;
    }
    @media(max-width:480px) {
      #bloomzy-workout-panel {inset:2%;padding:13px}
      #bloomzy-workout-panel .bw-exercise-row {
        grid-template-columns:80px 1fr;gap:9px;
      }
      #bloomzy-workout-panel .bw-photo {width:80px;height:80px}
    }
  `;
  document.head.appendChild(style);

  const button = document.createElement("button");
  button.id = "bloomzy-workout-button";
  button.textContent = "💪 Open Smart Workouts";

  const panel = document.createElement("div");
  panel.id = "bloomzy-workout-panel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Bloomzy workout planner");
  document.body.appendChild(panel);

  function findMoveSection() {
    const selectors = [
      "#move", "#move-section", "#moveSection",
      '[data-section="move"]', ".move-section"
    ];
    for (const selector of selectors) {
      const found = document.querySelector(selector);
      if (found) return found;
    }
    const heading = [...document.querySelectorAll("h1,h2,h3,h4")]
      .find(el => el.textContent.trim().toUpperCase() === "MOVE");
    if (heading) {
      return heading.closest("section,article") ||
        heading.parentElement?.parentElement ||
        heading.parentElement;
    }
    return document.body;
  }

  findMoveSection().appendChild(button);

  let timers = [];
  let exerciseDatabase = null;

  function stopTimers() {
    timers.forEach(timer => clearInterval(timer));
    timers = [];
  }

  function closePanel() {
    stopTimers();
    panel.hidden = true;
  }

  function startRestTimer(target) {
    let seconds = 60;
    target.disabled = true;
    target.textContent = "Rest: 60 seconds";

    const timer = setInterval(() => {
      seconds--;
      target.textContent = "Rest: " + seconds + " seconds";
      if (seconds <= 0) {
        clearInterval(timer);
        target.disabled = false;
        target.textContent = "Rest finished ✓";
      }
    }, 1000);

    timers.push(timer);
  }

  function showHome() {
    stopTimers();
    const today = cycleDay() + 1;
    const level = levelInfo[data.level] ? data.level : "Beginner";
    const savedSteps = Number(data.steps[todayKey] || 0);
    const stepPercent = Math.min(100, Math.round(savedSteps / data.stepGoal * 100));

    panel.innerHTML = `
      <button id="bw-close">Close ✕</button>
      <h2>🌸 Bloomzy MOVE</h2>
      <p>Your personalised workout and recovery planner.</p>

      <div class="exercise">
        <strong>Today: Day ${today} of 14 — ${dayType(today)}</strong>
        <p class="bw-muted">Your plan automatically repeats every 14 days.</p>
      </div>

      <h3>Choose your level</h3>
      <button data-level="Beginner" class="${level === "Beginner" ? "selected" : ""}">🌱 Beginner</button>
      <button data-level="Intermediate" class="${level === "Intermediate" ? "selected" : ""}">🌸 Intermediate</button>
      <button data-level="Advanced" class="${level === "Advanced" ? "selected" : ""}">🔥 Advanced</button>
      <p>${levelInfo[level].description}</p>

      <h3>Choose your equipment</h3>
      <button data-gear="home" class="${data.gear === "home" ? "selected" : ""}">Home — no equipment</button>
      <button data-gear="homeplus" class="${data.gear === "homeplus" ? "selected" : ""}">Home Plus — dumbbells and bands</button>
      <button data-gear="gym" class="${data.gear === "gym" ? "selected" : ""}">Gym — weights and free weights</button>

      <h3>Your 14-day workout plan</h3>
      <p class="bw-muted">Choose Start Workout on a training day. Rest days are for recovery.</p>
      <div id="bw-plan"></div>

      <div class="exercise">
        <h3>👟 Daily step goal</h3>
        <label class="bw-label">Step goal
          <input id="bw-goal" type="number" min="1000" max="30000" step="500" value="${data.stepGoal}">
        </label>
        <label class="bw-label">Steps today
          <input id="bw-steps" type="number" min="0" max="100000" value="${savedSteps}">
        </label>
        <div class="bw-progress"><span style="width:${stepPercent}%"></span></div>
        <strong>${savedSteps.toLocaleString()} / ${data.stepGoal.toLocaleString()} steps (${stepPercent}%)</strong>
        <p class="bw-muted">Your default goal is 8,000 steps. Increase it gradually if comfortable.</p>
      </div>

      <div class="exercise">
        <h3>💗 Your progress</h3>
        <p>Completed workouts: ${data.completed || 0}</p>
        <p class="bw-muted">Your exercise weights and progress are saved in this browser.</p>
        <button id="bw-new">Start a fresh 14-day cycle</button>
      </div>
    `;

    panel.querySelector("#bw-close").onclick = closePanel;

    panel.querySelectorAll("[data-level]").forEach(b => {
      b.onclick = () => {
        data.level = b.dataset.level;
        save();
        showHome();
      };
    });

    panel.querySelectorAll("[data-gear]").forEach(b => {
      b.onclick = () => {
        data.gear = b.dataset.gear;
        save();
        showHome();
      };
    });

    panel.querySelector("#bw-new").onclick = () => {
      if (!confirm("Start a fresh 14-day cycle from today?")) return;
      data.cycleStart = todayKey;
      data.done = [];
      save();
      showHome();
    };

    panel.querySelector("#bw-goal").onchange = event => {
      const value = Number(event.target.value) || 8000;
      data.stepGoal = Math.min(30000, Math.max(1000, Math.round(value / 500) * 500));
      save();
      showHome();
    };

    panel.querySelector("#bw-steps").onchange = event => {
      data.steps[todayKey] = Math.max(0, Number(event.target.value) || 0);
      save();
      showHome();
    };

    const planElement = panel.querySelector("#bw-plan");

    schedule.forEach((workout, index) => {
      const day = index + 1;
      const completed = data.done.includes(day);
      const item = document.createElement("div");
      item.className = "exercise";

      const title = document.createElement("strong");
      title.textContent = `Day ${day} — ${workout}`;

      const status = document.createElement("p");
      status.className = "bw-muted";

      if (workout === "Rest Day") {
        status.textContent = "🌿 Rest and recover";
        item.append(title, status);
      } else {
        status.textContent = completed ? "✓ Completed" : "Ready to start";
        const start = document.createElement("button");
        start.textContent = completed ? "View Workout" : "Start Workout";
        start.onclick = () => showWorkout(day);
        item.append(title, status, start);
      }

      if (day === today) item.style.border = "2px solid #bd83bd";
      planElement.appendChild(item);
    });
  }

  function getWorkoutExercises(workoutName) {
    return exercises[workoutName]?.[data.gear] || [];
  }

  async function getExerciseDatabase() {
    if (exerciseDatabase) return exerciseDatabase;
    const response = await fetch(DB_URL);
    if (!response.ok) throw new Error("Exercise photo database unavailable");
    exerciseDatabase = await response.json();
    return exerciseDatabase;
  }

  async function loadPhoto(image, photoName) {
    try {
      const database = await getExerciseDatabase();
      const wanted = photoName.toLowerCase();

      let match = database.find(item =>
        item.name && item.name.toLowerCase() === wanted
      );

      if (!match) {
        match = database.find(item =>
          item.name && (
            item.name.toLowerCase().includes(wanted) ||
            wanted.includes(item.name.toLowerCase())
          )
        );
      }

      if (match && match.images && match.images.length) {
        image.src = IMAGE_BASE + match.images[0];
        image.onerror = () => {
          image.alt = "Photo unavailable. Use the exercise demonstration link.";
          image.removeAttribute("src");
        };
      } else {
        image.alt = "Photo unavailable. Use the exercise demonstration link.";
      }
    } catch {
      image.alt = "Photo unavailable. Use the exercise demonstration link.";
    }
  }

  function showWorkout(day) {
    stopTimers();
    const workoutName = dayType(day);

    if (workoutName === "Rest Day") {
      showRestDay(day);
      return;
    }

    const level = levelInfo[data.level] || levelInfo.Beginner;
    const workoutExercises = getWorkoutExercises(workoutName);

    panel.innerHTML = `
      <button id="bw-back">← Back to plan</button>
      <h2>Day ${day} — ${workoutName}</h2>
      <p>${data.level} level · ${data.gear === "home" ? "Home workout" : data.gear === "homeplus" ? "Home Plus" : "Gym"}</p>
      <p>Warm up gently before starting. Take breaks when needed. Focus on good form rather than lifting heavy weights.</p>
      <div id="bw-workout-exercises"></div>
      <button id="bw-finish">✓ Complete workout</button>
      <p id="bw-finish-message" aria-live="polite"></p>
    `;

    panel.querySelector("#bw-back").onclick = showHome;

    const container = panel.querySelector("#bw-workout-exercises");

    workoutExercises.forEach((ex, index) => {
      const key = `${data.gear}-${ex.name}`;
      const previousWeight = data.weights[key] ?? "";

      const card = document.createElement("div");
      card.className = "exercise";

      const row = document.createElement("div");
      row.className = "bw-exercise-row";

      const photo = document.createElement("img");
      photo.className = "bw-photo";
      photo.alt = ex.name + " exercise demonstration";
      photo.loading = "lazy";
      loadPhoto(photo, ex.photoName);

      const details = document.createElement("div");
      details.innerHTML = `
        <h3>${escapeHTML(ex.name)}</h3>
        <strong>${escapeHTML(ex.reps[level.index])}</strong>
        <p><strong>How to do it:</strong> ${escapeHTML(ex.how)}</p>
        <p><strong>Easier option:</strong> ${escapeHTML(ex.easy)}</p>
        <p><strong>Progression:</strong> ${escapeHTML(ex.hard)}</p>
        <label class="bw-label">Weight (kg)
          <input type="number" min="0" max="500" step="0.5"
            data-weight="${escapeHTML(key)}"
            value="${escapeHTML(previousWeight)}"
            placeholder="Optional">
        </label>
        <label>
          <input type="checkbox" data-good-form="${index}">
          I completed this with good form
        </label>
        <p class="bw-muted" data-tip="${index}"></p>
        <a target="_blank" rel="noopener noreferrer"
          href="https://www.youtube.com/results?search_query=${encodeURIComponent(ex.name + " exercise demonstration proper form")}">
          ▶ Watch exercise demonstration
        </a>
      `;

      row.append(photo, details);
      card.appendChild(row);

      const rest = document.createElement("button");
      rest.textContent = "Start 60-second rest";
      rest.onclick = () => startRestTimer(rest);
      card.appendChild(rest);

      container.appendChild(card);
    });

    panel.querySelectorAll("[data-weight]").forEach(input => {
      input.onchange = () => {
        const value = input.value;
        if (value === "") delete data.weights[input.dataset.weight];
        else data.weights[input.dataset.weight] = Number(value);
        save();
      };
    });

    panel.querySelector("#bw-finish").onclick = () => {
      const checks = [...panel.querySelectorAll("[data-good-form]")];
      const allChecked = checks.every(check => check.checked);

      if (!allChecked) {
        panel.querySelector("#bw-finish-message").textContent =
          "Please complete each exercise and tick the good-form box when appropriate.";
        return;
      }

      const alreadyDone = data.done.includes(day);
      if (!alreadyDone) {
        data.done.push(day);
        data.completed = (data.completed || 0) + 1;
      }

      data.history.push({
        date: todayKey,
        day,
        workout: workoutName,
        level: data.level,
        gear: data.gear,
        weights: { ...data.weights }
      });

      save();
      panel.querySelector("#bw-finish-message").textContent =
        "Amazing work! Your workout has been saved. 🌸";
      panel.querySelector("#bw-finish").disabled = true;
    };
  }

  function showRestDay(day) {
    stopTimers();
    panel.innerHTML = `
      <button id="bw-back">← Back to plan</button>
      <div class="bw-rest">
        <div class="bw-rest-icon">🌿</div>
        <h2>Day ${day} — Rest and Recover</h2>
        <p>Your muscles repair and grow stronger during recovery.</p>
        <p>Rest helps reduce fatigue and prepares your body for your next workout.</p>
        <p>Try a gentle walk, drink water and get enough sleep.</p>
        <p>Gentle movement is optional. You do not need to do a workout today.</p>
        <strong>Rest is part of your progress. 💗</strong>
      </div>
    `;
    panel.querySelector("#bw-back").onclick = showHome;
  }

  button.onclick = () => {
    panel.hidden = false;
    showHome();
  };

  window.addEventListener("pagehide", stopTimers);
  save();
})();

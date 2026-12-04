
/*
 * BLOOMZY MOVE — COMPLETE WORKOUT PLANNER
 * Replace the entire contents of bloomzy-smart-workouts.js with this file.
 * Progress is saved in this browser using localStorage.
 */

(() => {
  "use strict";

  const ROOT_ID = "bloomzy-move-complete";
  const STORAGE_KEY = "bloomzyMoveComplete_v1";
  const DB_URL = "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json";
  const IMAGE_BASE = "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/";

  const DAYS = [
    { type: "Leg Day", exercises: ["Glute Bridges", "Bodyweight Squats", "Reverse Lunges", "Calf Raises"] },
    { type: "Rest Day", exercises: [] },
    { type: "Arm Day", exercises: ["Push-Ups", "Dumbbell Shoulder Press", "Bicep Curls", "Tricep Dips"] },
    { type: "Rest Day", exercises: [] },
    { type: "Leg Day", exercises: ["Glute Bridges", "Romanian Deadlifts", "Step-Ups", "Squats"] },
    { type: "Rest Day", exercises: [] },
    { type: "Arm Day", exercises: ["Push-Ups", "Dumbbell Rows", "Lateral Raises", "Tricep Extensions"] },
    { type: "Rest Day", exercises: [] },
    { type: "Leg Day", exercises: ["Glute Bridges", "Sumo Squats", "Reverse Lunges", "Donkey Kicks"] },
    { type: "Rest Day", exercises: [] },
    { type: "Arm Day", exercises: ["Shoulder Press", "Bicep Curls", "Tricep Dips", "Dumbbell Rows"] },
    { type: "Rest Day", exercises: [] },
    { type: "Full Body", exercises: ["Squats", "Glute Bridges", "Push-Ups", "Dumbbell Rows", "Plank"] },
    { type: "Rest Day", exercises: [] }
  ];

  const EXERCISES = {
    "Glute Bridges": {
      photoNames: ["glute bridge", "glute bridge on floor"],
      instructions: "Lie on your back with your knees bent and feet flat on the floor. Lift your hips, squeeze your glutes, then lower slowly.",
      sets: 3, reps: "12–15",
      home: "Bodyweight glute bridge",
      plus: "Bodyweight or dumbbell glute bridge",
      gym: "Weighted glute bridge or hip thrust",
      alternative: "Donkey kicks"
    },
    "Bodyweight Squats": {
      photoNames: ["bodyweight squat", "bodyweight squat"],
      instructions: "Stand with feet about shoulder-width apart. Bend your knees and hips, lower comfortably, then stand tall.",
      sets: 3, reps: "12–15",
      home: "Bodyweight squat",
      plus: "Goblet squat with a dumbbell or water bottle",
      gym: "Dumbbell goblet squat",
      alternative: "Sit-to-stand from a chair"
    },
    "Reverse Lunges": {
      photoNames: ["reverse lunge", "bodyweight reverse lunge"],
      instructions: "Stand tall. Step one foot backwards, bend both knees gently, then push through the front foot to return. Alternate sides.",
      sets: 3, reps: "10 each leg",
      home: "Bodyweight reverse lunge",
      plus: "Hold dumbbells or water bottles if comfortable",
      gym: "Dumbbell reverse lunge",
      alternative: "Supported split squat"
    },
    "Calf Raises": {
      photoNames: ["standing calf raise", "calf raise"],
      instructions: "Stand tall, rise onto the balls of your feet, pause, and lower slowly. Hold a wall for balance if needed.",
      sets: 3, reps: "15",
      home: "Standing calf raises",
      plus: "Hold light dumbbells or water bottles",
      gym: "Dumbbell standing calf raise",
      alternative: "Seated calf raises"
    },
    "Romanian Deadlifts": {
      photoNames: ["dumbbell romanian deadlift", "romanian deadlift"],
      instructions: "Hold weights in front of your thighs. Keep your back neutral, soften your knees, push your hips backwards, then stand tall.",
      sets: 3, reps: "10–12",
      home: "Hip hinge practice with no weight",
      plus: "Use dumbbells or water bottles",
      gym: "Dumbbell Romanian deadlift",
      alternative: "Good mornings without weight"
    },
    "Step-Ups": {
      photoNames: ["step up", "dumbbell step up"],
      instructions: "Use a stable, low step. Place one foot on it, press through that foot to stand up, then step down carefully. Change legs.",
      sets: 3, reps: "10 each leg",
      home: "Low step-ups on a stable step",
      plus: "Bodyweight or light dumbbells",
      gym: "Dumbbell step-ups",
      alternative: "Supported reverse lunges"
    },
    "Squats": {
      photoNames: ["bodyweight squat", "barbell squat"],
      instructions: "Keep your chest lifted and your feet steady. Bend your knees and hips, then push through your feet to stand.",
      sets: 3, reps: "12",
      home: "Bodyweight squats",
      plus: "Goblet squats with a dumbbell",
      gym: "Dumbbell or barbell squat",
      alternative: "Chair squats"
    },
    "Push-Ups": {
      photoNames: ["push up", "pushup"],
      instructions: "Place your hands under your shoulders. Keep your body in a straight line and lower your chest with control. Use your knees if needed.",
      sets: 3, reps: "8–12",
      home: "Wall, knee or floor push-ups",
      plus: "Wall, knee or floor push-ups",
      gym: "Floor push-ups",
      alternative: "Wall push-ups"
    },
    "Dumbbell Shoulder Press": {
      photoNames: ["dumbbell shoulder press", "seated dumbbell shoulder press"],
      instructions: "Hold light weights near shoulder height. Press upwards without arching your back, then lower slowly.",
      sets: 3, reps: "10–12",
      home: "Pike push-up or wall push-up",
      plus: "Dumbbells, resistance bands or water bottles",
      gym: "Dumbbell shoulder press",
      alternative: "Wall push-ups"
    },
    "Shoulder Press": {
      photoNames: ["dumbbell shoulder press", "seated dumbbell shoulder press"],
      instructions: "Start with weights near your shoulders. Press upwards smoothly, then lower with control.",
      sets: 3, reps: "10–12",
      home: "Pike push-up or wall push-up",
      plus: "Dumbbells, resistance bands or water bottles",
      gym: "Dumbbell shoulder press",
      alternative: "Wall push-ups"
    },
    "Bicep Curls": {
      photoNames: ["dumbbell biceps curl", "dumbbell bicep curl"],
      instructions: "Keep your elbows close to your sides. Bend your elbows to lift the weights, then lower slowly without swinging.",
      sets: 3, reps: "10–12",
      home: "Self-resisted curls using your other hand",
      plus: "Dumbbells, resistance bands or water bottles",
      gym: "Dumbbell bicep curls",
      alternative: "Self-resisted curls"
    },
    "Tricep Dips": {
      photoNames: ["bench dip", "triceps dip"],
      instructions: "Use a stable chair only if it cannot slide. Keep your shoulders comfortable, bend your elbows slightly, then press back up. Skip if it hurts.",
      sets: 2, reps: "8–10",
      home: "Close-grip wall push-ups",
      plus: "Close-grip wall push-ups or supported dips",
      gym: "Bench dips or close-grip push-ups",
      alternative: "Close-grip wall push-ups"
    },
    "Dumbbell Rows": {
      photoNames: ["dumbbell bent over row", "one arm dumbbell row"],
      instructions: "Hinge forward with a neutral back. Pull your elbows towards your hips, then lower the weights slowly.",
      sets: 3, reps: "10–12",
      home: "Towel rows using a safe fixed anchor, or prone reverse arm raises",
      plus: "Dumbbells or resistance bands",
      gym: "One-arm dumbbell row",
      alternative: "Prone reverse arm raises"
    },
    "Lateral Raises": {
      photoNames: ["dumbbell lateral raise", "lateral raise"],
      instructions: "Hold light weights by your sides. Raise your arms out to the sides to a comfortable height, then lower slowly.",
      sets: 3, reps: "10–12",
      home: "Unweighted lateral raises",
      plus: "Light dumbbells or water bottles",
      gym: "Dumbbell lateral raises",
      alternative: "Unweighted lateral raises"
    },
    "Tricep Extensions": {
      photoNames: ["dumbbell triceps extension", "standing dumbbell triceps extension"],
      instructions: "Hold one light weight overhead with both hands. Bend your elbows carefully, then straighten them without flaring your back.",
      sets: 3, reps: "10–12",
      home: "Close-grip wall push-ups",
      plus: "Dumbbell or resistance-band extensions",
      gym: "Dumbbell overhead triceps extension",
      alternative: "Close-grip wall push-ups"
    },
    "Sumo Squats": {
      photoNames: ["sumo squat", "dumbbell sumo squat"],
      instructions: "Stand with feet wider than your shoulders and toes turned slightly out. Bend your knees, lower comfortably, then stand.",
      sets: 3, reps: "12",
      home: "Bodyweight sumo squat",
      plus: "Hold a dumbbell or water bottle",
      gym: "Dumbbell sumo squat",
      alternative: "Regular bodyweight squat"
    },
    "Donkey Kicks": {
      photoNames: ["donkey kick", "quadruped bent knee hip extension"],
      instructions: "Start on hands and knees. Keeping your knee bent, lift one foot behind you without arching your lower back. Change sides.",
      sets: 3, reps: "12 each leg",
      home: "Bodyweight donkey kicks",
      plus: "Bodyweight or resistance-band donkey kicks",
      gym: "Cable kickbacks or bodyweight donkey kicks",
      alternative: "Glute bridges"
    },
    "Plank": {
      photoNames: ["front plank", "plank"],
      instructions: "Rest on your forearms and toes, or knees. Keep your body straight and gently brace your middle. Breathe normally.",
      sets: 3, reps: "20–30 seconds",
      home: "Knee or forearm plank",
      plus: "Knee or forearm plank",
      gym: "Forearm plank",
      alternative: "Dead bug"
    }
  };

  const DEFAULT_STATE = {
    cycleStart: new Date().toISOString().slice(0, 10),
    equipment: "home",
    level: "Beginner",
    weights: {},
    history: {},
    stepGoal: 8000,
    steps: {},
    completed: {}
  };

  let state = loadState();
  let exerciseDB = null;
  let activeDay = null;
  let timerInterval = null;
  let secondsLeft = 60;

  function loadState() {
    try {
      return { ...DEFAULT_STATE, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
    } catch (e) {
      return { ...DEFAULT_STATE };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Bloomzy could not save progress in this browser.", e);
    }
  }

  function todayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function getCycleDay() {
    const start = new Date(state.cycleStart + "T12:00:00");
    const today = new Date(todayKey() + "T12:00:00");
    const elapsed = Math.floor((today - start) / 86400000);
    return ((elapsed % 14) + 14) % 14;
  }

  function safeText(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
  }

  function normalise(value) {
    return String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  }

  function getExercise(name) {
    return EXERCISES[name] || {
      instructions: "Move slowly and with control. Stop if you feel pain.",
      sets: 3, reps: "10–12",
      home: "Bodyweight version",
      plus: "Use light equipment if comfortable",
      gym: "Choose a controlled free-weight variation",
      alternative: "Choose a comfortable bodyweight variation",
      photoNames: []
    };
  }

  function equipmentText(exercise) {
    if (state.equipment === "home") return exercise.home;
    if (state.equipment === "plus") return exercise.plus;
    return exercise.gym;
  }

  function currentDay() {
    return getCycleDay();
  }

  function getRoot() {
    let root = document.getElementById(ROOT_ID);
    if (!root) {
      root = document.createElement("section");
      root.id = ROOT_ID;
      const moveSection = findMoveSection();
      if (moveSection) moveSection.appendChild(root);
      else document.body.appendChild(root);
    }
    return root;
  }

  function findMoveSection() {
    const candidates = Array.from(document.querySelectorAll("section, main, div, article"));
    return candidates.find(el => {
      if (el.id === ROOT_ID) return false;
      const heading = el.querySelector("h1,h2,h3");
      return heading && /move|workout|fitness/i.test(heading.textContent || "");
    }) || null;
  }

  function injectStyles() {
    if (document.getElementById("bloomzy-move-styles")) return;
    const style = document.createElement("style");
    style.id = "bloomzy-move-styles";
    style.textContent = `
      #${ROOT_ID}{font-family:inherit;color:inherit;width:100%;margin:20px auto}
      #${ROOT_ID} *{box-sizing:border-box}
      #${ROOT_ID} .bm-shell{max-width:1000px;margin:auto}
      #${ROOT_ID} .bm-hero{padding:24px;border-radius:22px;background:linear-gradient(135deg,#f8e9f1,#edf4e9);color:#403442;margin-bottom:18px}
      #${ROOT_ID} .bm-hero h2{margin:0 0 8px;font-size:26px}
      #${ROOT_ID} .bm-muted{opacity:.75;font-size:14px}
      #${ROOT_ID} .bm-panel{background:var(--card-background, #fff);border:1px solid rgba(120,100,120,.18);border-radius:18px;padding:17px;margin:14px 0}
      #${ROOT_ID} .bm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}
      #${ROOT_ID} .bm-days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:7px}
      #${ROOT_ID} .bm-day{padding:10px 4px;border:1px solid #e6dce5;border-radius:12px;text-align:center;background:#fff;color:#403442;cursor:pointer;min-width:0}
      #${ROOT_ID} .bm-day strong{display:block;font-size:15px}
      #${ROOT_ID} .bm-day small{display:block;font-size:10px;margin-top:4px}
      #${ROOT_ID} .bm-day.selected{border:2px solid #b66b91;background:#fff2f8}
      #${ROOT_ID} .bm-day.today{box-shadow:inset 0 0 0 1px #8baf82}
      #${ROOT_ID} button,#${ROOT_ID} select,#${ROOT_ID} input{font:inherit}
      #${ROOT_ID} button{cursor:pointer}
      #${ROOT_ID} .bm-btn{border:0;border-radius:12px;padding:11px 16px;background:#a85f86;color:white;font-weight:650}
      #${ROOT_ID} .bm-btn.secondary{background:#eee5eb;color:#493b46}
      #${ROOT_ID} .bm-btn:disabled{opacity:.45;cursor:not-allowed}
      #${ROOT_ID} .bm-select,#${ROOT_ID} .bm-input{padding:10px;border:1px solid #d8cbd5;border-radius:10px;background:transparent;color:inherit;max-width:100%}
      #${ROOT_ID} .bm-exercise{display:grid;grid-template-columns:150px 1fr;gap:15px;align-items:start}
      #${ROOT_ID} .bm-photo{width:100%;height:130px;object-fit:cover;border-radius:13px;background:#f4edf1}
      #${ROOT_ID} .bm-photo-fallback{height:130px;border-radius:13px;background:#f7eff3;display:flex;align-items:center;justify-content:center;text-align:center;padding:12px;color:#76576a;font-size:13px}
      #${ROOT_ID} .bm-exercise h4{margin:0 0 7px}
      #${ROOT_ID} .bm-exercise p{margin:5px 0;font-size:14px;line-height:1.45}
      #${ROOT_ID} .bm-progress{height:12px;border-radius:99px;background:#eee7ec;overflow:hidden}
      #${ROOT_ID} .bm-progress span{height:100%;display:block;background:#8cac7c;border-radius:99px}
      #${ROOT_ID} .bm-rest{text-align:center;padding:28px 18px;background:#f0f5ed;border-radius:18px;color:#3e5540}
      #${ROOT_ID} .bm-rest .emoji{font-size:42px}
      #${ROOT_ID} .bm-actions{display:flex;flex-wrap:wrap;gap:9px;margin-top:12px}
      #${ROOT_ID} .bm-small{font-size:12px;opacity:.75}
      #${ROOT_ID} .bm-check{display:flex;gap:8px;align-items:center;font-size:13px;margin:8px 0}
      #${ROOT_ID} .bm-timer{font-size:28px;font-weight:700}
      @media(max-width:560px){#${ROOT_ID} .bm-days{grid-template-columns:repeat(4,minmax(0,1fr))}#${ROOT_ID} .bm-exercise{grid-template-columns:1fr}#${ROOT_ID} .bm-photo,#${ROOT_ID} .bm-photo-fallback{height:190px}}
    `;
    document.head.appendChild(style);
  }

  async function loadDatabase() {
    if (exerciseDB) return exerciseDB;
    try {
      const response = await fetch(DB_URL);
      if (!response.ok) throw new Error("Exercise photo database unavailable");
      exerciseDB = await response.json();
      return exerciseDB;
    } catch (error) {
      console.warn("Bloomzy exercise photos could not load:", error);
      exerciseDB = [];
      return exerciseDB;
    }
  }

  async function findPhoto(name) {
    const exercise = getExercise(name);
    const db = await loadDatabase();
    const wanted = (exercise.photoNames || []).map(normalise);
    const match = db.find(item => wanted.includes(normalise(item.name)));
    if (!match || !Array.isArray(match.images) || !match.images.length) return null;
    return IMAGE_BASE + match.images[0];
  }

  function imageMarkup(name) {
    return `<div class="bm-photo-fallback" data-photo-for="${safeText(name)}">Exercise photo<br>loading…</div>`;
  }

  async function attachPhotos(root) {
    const placeholders = root.querySelectorAll("[data-photo-for]");
    for (const placeholder of placeholders) {
      const name = placeholder.getAttribute("data-photo-for");
      const url = await findPhoto(name);
      if (!placeholder.isConnected) continue;
      if (!url) {
        placeholder.innerHTML = `${safeText(name)}<br><span class="bm-small">Photo not available</span>`;
        continue;
      }
      const img = document.createElement("img");
      img.className = "bm-photo";
      img.alt = `${name} exercise demonstration`;
      img.src = url;
      img.onerror = () => {
        const fallback = document.createElement("div");
        fallback.className = "bm-photo-fallback";
        fallback.textContent = `${name} — photo not available`;
        img.replaceWith(fallback);
      };
      placeholder.replaceWith(img);
    }
  }

  function render() {
    injectStyles();
    const root = getRoot();
    const dayIndex = activeDay === null ? currentDay() : activeDay;
    const day = DAYS[dayIndex];
    const isToday = dayIndex === currentDay();
    const completedToday = !!state.completed[dayIndex + ":" + todayKey()];
    const steps = Number(state.steps[todayKey()] || 0);
    const stepPercent = Math.min(100, Math.round(steps / state.stepGoal * 100));

    root.innerHTML = `
      <div class="bm-shell">
        <div class="bm-hero">
          <div class="bm-muted">BLOOMZY • MOVE</div>
          <h2>Your movement, your pace 🌸</h2>
          <p>Build strength, track your progress and give your body time to recover.</p>
          <div class="bm-grid">
            <label>Equipment<br>
              <select class="bm-select" id="bm-equipment">
                <option value="home" ${state.equipment === "home" ? "selected" : ""}>Home — no equipment</option>
                <option value="plus" ${state.equipment === "plus" ? "selected" : ""}>Home Plus — dumbbells, bands or bottles</option>
                <option value="gym" ${state.equipment === "gym" ? "selected" : ""}>Gym — mostly free weights</option>
              </select>
            </label>
            <label>Fitness level<br>
              <select class="bm-select" id="bm-level">
                ${["Beginner","Intermediate","Advanced"].map(level => `<option ${state.level === level ? "selected" : ""}>${level}</option>`).join("")}
              </select>
            </label>
          </div>
        </div>

        <div class="bm-panel">
          <h3>🗓️ Your 14-day workout plan</h3>
          <p class="bm-muted">The plan repeats automatically every 14 days. Select a day to view it.</p>
          <div class="bm-days">
            ${DAYS.map((item, index) => `
              <button class="bm-day ${dayIndex === index ? "selected" : ""} ${currentDay() === index ? "today" : ""}" data-day="${index}">
                <strong>Day ${index + 1}</strong><small>${item.type}</small>
              </button>
            `).join("")}
          </div>
          <p class="bm-muted">Today's cycle day: Day ${currentDay() + 1} of 14</p>
        </div>

        <div class="bm-panel">
          ${day.type === "Rest Day" ? renderRestDay(dayIndex) : renderWorkout(day, dayIndex, completedToday)}
        </div>

        <div class="bm-panel">
          <h3>👟 Daily step goal</h3>
          <p>Goal: <strong>${state.stepGoal.toLocaleString()} steps</strong></p>
          <div class="bm-progress"><span style="width:${stepPercent}%"></span></div>
          <p class="bm-muted">${steps.toLocaleString()} of ${state.stepGoal.toLocaleString()} steps • ${stepPercent}%</p>
          <div class="bm-actions">
            <label>Today's steps<br><input class="bm-input" id="bm-steps" type="number" min="0" max="100000" value="${steps}"></label>
            <label>Daily goal<br>
              <select class="bm-select" id="bm-goal">
                ${Array.from({length:59},(_,i)=>(i+2)*500).map(n=>`<option value="${n}" ${state.stepGoal === n ? "selected" : ""}>${n.toLocaleString()}</option>`).join("")}
              </select>
            </label>
          </div>
          <p class="bm-muted">Start gently. Your default goal is 8,000 steps. Adjust it to suit your ability and build gradually.</p>
        </div>

        <div class="bm-panel">
          <h3>📈 Your progress</h3>
          <p>Completed workouts: <strong>${Object.values(state.completed).filter(Boolean).length}</strong></p>
          <p class="bm-muted">Your weights, step entries and workout completion are saved in this browser.</p>
          <button class="bm-btn secondary" id="bm-reset-cycle">Restart 14-day plan from today</button>
        </div>
      </div>
    `;

    root.querySelectorAll("[data-day]").forEach(button => {
      button.addEventListener("click", () => {
        activeDay = Number(button.dataset.day);
        render();
      });
    });

    root.querySelector("#bm-equipment").addEventListener("change", event => {
      state.equipment = event.target.value; saveState(); render();
    });
    root.querySelector("#bm-level").addEventListener("change", event => {
      state.level = event.target.value; saveState(); render();
    });
    root.querySelector("#bm-steps").addEventListener("change", event => {
      state.steps[todayKey()] = Math.max(0, Number(event.target.value) || 0);
      saveState(); render();
    });
    root.querySelector("#bm-goal").addEventListener("change", event => {
      state.stepGoal = Math.max(1000, Math.min(30000, Number(event.target.value)));
      saveState(); render();
    });
    root.querySelector("#bm-reset-cycle").addEventListener("click", () => {
      if (confirm("Start your 14-day plan again from today? Your saved weights and step history will stay.")) {
        state.cycleStart = todayKey();
        activeDay = 0;
        saveState(); render();
      }
    });

    root.querySelectorAll("[data-weight]").forEach(input => {
      input.addEventListener("change", () => {
        const key = input.dataset.weight;
        state.weights[key] = Math.max(0, Number(input.value) || 0);
        saveState();
        const label = root.querySelector(`[data-weight-note="${CSS.escape(key)}"]`);
        if (label) label.textContent = "Weight saved.";
      });
    });

    root.querySelectorAll("[data-good-form]").forEach(box => {
      box.addEventListener("change", () => {
        const name = box.dataset.goodForm;
        const suggestion = root.querySelector(`[data-suggestion="${CSS.escape(name)}"]`);
        const current = Number(state.weights[name] || 0);
        if (suggestion) {
          suggestion.textContent = box.checked && current > 0
            ? `If all reps felt controlled and comfortable, consider trying ${Math.round((current + 0.5) * 10) / 10} kg next time. Only increase if your form stays good.`
            : "Only consider a small increase after completing all reps with good form.";
        }
      });
    });

    const start = root.querySelector("#bm-start");
    if (start) start.addEventListener("click", () => {
      root.querySelector("#bm-exercise-list").scrollIntoView({behavior:"smooth",block:"start"});
    });

    const done = root.querySelector("#bm-complete");
    if (done) done.addEventListener("click", () => {
      state.completed[dayIndex + ":" + todayKey()] = true;
      saveState(); render();
    });

    const back = root.querySelector("#bm-back");
    if (back) back.addEventListener("click", () => { activeDay = null; render(); });

    const timerButton = root.querySelector("#bm-timer-start");
    if (timerButton) timerButton.addEventListener("click", startTimer);

    attachPhotos(root);
  }

  function renderRestDay(dayIndex) {
    return `
      <div class="bm-rest">
        <div class="emoji">🌿</div>
        <h2>Day ${dayIndex + 1} — Rest and recover</h2>
        <p>Your muscles need recovery time to repair and grow stronger. Rest also helps manage tiredness and supports your next workout.</p>
        <p><strong>Today, try:</strong></p>
        <p>🚶 A gentle walk or comfortable movement<br>💧 Drink water regularly<br>😴 Get a good night's sleep<br>🧘 Gentle stretching if it feels good</p>
        <p>There is no workout to start today. Rest is part of your plan.</p>
      </div>`;
  }

  function renderWorkout(day, dayIndex, completed) {
    return `
      <div>
        <div class="bm-muted">DAY ${dayIndex + 1}</div>
        <h2>${day.type}</h2>
        <p class="bm-muted">${state.level} • ${state.equipment === "home" ? "Home" : state.equipment === "plus" ? "Home Plus" : "Gym"}</p>
        <div class="bm-actions">
          <button class="bm-btn" id="bm-start">Start workout</button>
          <button class="bm-btn secondary" id="bm-back">Back to today's plan</button>
        </div>
        <div id="bm-exercise-list">
          ${day.exercises.map(name => renderExercise(name)).join("")}
        </div>
        <div class="bm-panel">
          <h3>⏱️ Rest timer</h3>
          <div class="bm-timer" id="bm-timer-display">01:00</div>
          <button class="bm-btn secondary" id="bm-timer-start">Start 60-second rest</button>
        </div>
        <div class="bm-actions">
          <button class="bm-btn" id="bm-complete">${completed ? "Workout completed ✓" : "Mark workout complete"}</button>
        </div>
        <p class="bm-small">Only mark the workout complete when you have finished it. Take breaks whenever needed.</p>
      </div>`;
  }

  function renderExercise(name) {
    const ex = getExercise(name);
    const weight = Number(state.weights[name] || 0);
    return `
      <article class="bm-panel">
        <div class="bm-exercise">
          <div>${imageMarkup(name)}</div>
          <div>
            <h4>${safeText(name)}</h4>
            <p>${safeText(ex.instructions)}</p>
            <p><strong>${ex.sets} sets × ${safeText(ex.reps)} reps</strong></p>
            <p><strong>Your option:</strong> ${safeText(equipmentText(ex))}</p>
            <p><strong>No-equipment alternative:</strong> ${safeText(ex.alternative)}</p>
            <label class="bm-small">Weight used (kg)<br>
              <input class="bm-input" type="number" min="0" step="0.5" value="${weight || ""}" placeholder="Enter kg, or leave blank" data-weight="${safeText(name)}">
            </label>
            <div class="bm-small" data-weight-note="${safeText(name)}">${weight ? "Last saved weight: " + weight + " kg" : "No weight saved yet."}</div>
            <label class="bm-check"><input type="checkbox" data-good-form="${safeText(name)}"> I completed all reps with good form</label>
            <p class="bm-small" data-suggestion="${safeText(name)}">Only consider a small increase after completing all reps with good form.</p>
            <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(name + " exercise demonstration")}" target="_blank" rel="noopener">Watch exercise demonstration</a>
          </div>
        </div>
      </article>`;
  }

  function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    secondsLeft = 60;
    const display = document.querySelector(`#${ROOT_ID} #bm-timer-display`);
    if (!display) return;
    const update = () => {
      display.textContent = `00:${String(secondsLeft).padStart(2,"0")}`;
      if (secondsLeft <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        display.textContent = "Rest finished!";
        return;
      }
      secondsLeft--;
    };
    update();
    timerInterval = setInterval(update, 1000);
  }

  function boot() {
    render();
    // Re-render once the page has settled in case the MOVE section loads late.
    setTimeout(() => {
      if (!document.getElementById(ROOT_ID)) render();
    }, 1200);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();

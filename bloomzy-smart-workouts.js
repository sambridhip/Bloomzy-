

/* BLOOMZY MOVE — SMART WORKOUTS
   14-day repeating plan, exercise photos, equipment options,
   weight tracking, rest days and adjustable step goals.
*/
(function () {
  "use strict";

  const STORAGE_KEY = "bloomzySmartWorkouts";
  const OLD_BUTTON = "bloomzy-workout-button";
  const OLD_PANEL = "bloomzy-workout-panel";

  // Prevent duplicate widgets if this file loads more than once.
  document.getElementById(OLD_BUTTON)?.remove();
  document.getElementById(OLD_PANEL)?.remove();
  document.getElementById("bloomzy-workout-styles")?.remove();

  const schedule = [
    "Leg Day", "Rest Day", "Arm Day", "Rest Day",
    "Leg Day", "Rest Day", "Arm Day", "Rest Day",
    "Leg Day", "Rest Day", "Arm Day", "Rest Day",
    "Full Body", "Rest Day"
  ];

  const levels = {
    Beginner: {
      index: 0,
      description: "Start gently and build confidence."
    },
    Intermediate: {
      index: 1,
      description: "Build strength and endurance."
    },
    Advanced: {
      index: 2,
      description: "Challenge yourself while keeping good form."
    }
  };

  const exercises = {
    home: [
      {
        id: "squat", name: "Bodyweight squats", weighted: false,
        reps: ["2 × 10", "3 × 12", "3 × 15"],
        how: "Stand with feet shoulder-width apart. Push your hips back, bend your knees and keep your chest lifted. Stand up slowly.",
        easy: "Sit down and stand up from a sturdy chair.",
        hard: "Slow down the lowering movement."
      },
      {
        id: "reverse-lunge", name: "Reverse lunges", weighted: false,
        reps: ["2 × 8 each leg", "3 × 10 each leg", "3 × 12 each leg"],
        how: "Step one foot backwards. Bend both knees comfortably, then push back to standing.",
        easy: "Hold a sturdy chair for balance.",
        hard: "Take a slightly deeper step if comfortable."
      },
      {
        id: "bridge", name: "Glute bridges", weighted: false,
        reps: ["2 × 12", "3 × 15", "3 × 20"],
        how: "Lie on your back with knees bent. Lift your hips, squeeze your glutes and lower slowly.",
        easy: "Lift your hips only halfway.",
        hard: "Pause for two seconds at the top."
      },
      {
        id: "wall-pushup", name: "Wall push-ups", weighted: false,
        reps: ["2 × 10", "3 × 12", "3 × 15"],
        how: "Place your hands on a wall at chest height. Keep your body straight, bend your elbows and push away.",
        easy: "Stand closer to the wall.",
        hard: "Use a sturdy countertop."
      },
      {
        id: "bird-dog", name: "Bird dogs", weighted: false,
        reps: ["2 × 8 each side", "3 × 10 each side", "3 × 12 each side"],
        how: "Start on hands and knees. Extend your opposite arm and leg while keeping your back steady.",
        easy: "Move one arm or leg at a time.",
        hard: "Pause for three seconds."
      },
      {
        id: "march", name: "Marching in place", weighted: false,
        reps: ["2 × 30 sec", "3 × 45 sec", "3 × 60 sec"],
        how: "Stand tall and march on the spot. Lift your knees comfortably and swing your arms.",
        easy: "March slowly.",
        hard: "Increase your pace gently."
      },
      {
        id: "towel-row", name: "Towel self-resisted rows", weighted: false,
        reps: ["2 × 10", "3 × 12", "3 × 15"],
        how: "Hold a towel with both hands. Pull your elbows backwards while gently resisting the pull with the opposite hand.",
        easy: "Use gentle resistance.",
        hard: "Hold each pull for three seconds."
      },
      {
        id: "dead-bug", name: "Dead bugs", weighted: false,
        reps: ["2 × 8 each side", "3 × 10 each side", "3 × 12 each side"],
        how: "Lie on your back with arms raised and knees bent. Lower opposite arm and leg while keeping your back steady.",
        easy: "Move one limb at a time.",
        hard: "Extend your legs further."
      },
      {
        id: "step-up", name: "Low step-ups", weighted: false,
        reps: ["2 × 8 each leg", "3 × 10 each leg", "3 × 12 each leg"],
        how: "Use a stable, low step. Place your whole foot on it and step up and down with control.",
        easy: "Use a lower step or skip this exercise.",
        hard: "Increase repetitions gradually."
      },
      {
        id: "plank", name: "Plank", weighted: false,
        reps: ["2 × 15 sec", "3 × 20 sec", "3 × 35 sec"],
        how: "Rest on your forearms and toes or knees. Keep your body straight and tighten your stomach.",
        easy: "Plank on your knees.",
        hard: "Hold for a little longer."
      },
      {
        id: "floor-push", name: "Knee push-ups", weighted: false,
        reps: ["2 × 8", "3 × 10", "3 × 12"],
        how: "Start on your hands and knees. Keep your body aligned and lower your chest with control.",
        easy: "Use wall push-ups.",
        hard: "Try a full push-up if ready."
      },
      {
        id: "side-step", name: "Standing side steps", weighted: false,
        reps: ["2 × 30 sec", "3 × 45 sec", "3 × 60 sec"],
        how: "Stand with knees slightly bent. Step sideways, bring the other foot in and repeat.",
        easy: "Take smaller steps.",
        hard: "Move a little faster."
      }
    ],

    homeplus: [
      {
        id: "hp-goblet", name: "Dumbbell goblet squats", weighted: true,
        reps: ["2 × 10", "3 × 12", "3 × 15"],
        how: "Hold one dumbbell or filled water bottle close to your chest. Squat with control and stand.",
        easy: "Use a light water bottle or do bodyweight squats.",
        hard: "Increase the weight slightly when ready."
      },
      {
        id: "hp-rdl", name: "Romanian deadlift", weighted: true,
        reps: ["2 × 10", "3 × 12", "3 × 15"],
        how: "Hold light dumbbells or water bottles. Keep a soft bend in your knees, push your hips backwards and return to standing with a straight back.",
        easy: "Practise the hip-hinge movement without weights.",
        hard: "Increase weight gradually while keeping your back neutral."
      },
      {
        id: "hp-bridge", name: "Weighted glute bridges", weighted: true,
        reps: ["2 × 12", "3 × 15", "3 × 20"],
        how: "Lie on your back with knees bent. Place a securely held light weight across your hips. Lift and lower slowly.",
        easy: "Remove the weight and do regular glute bridges.",
        hard: "Increase weight gradually."
      },
      {
        id: "hp-band-walk", name: "Resistance band side walks", weighted: false,
        reps: ["2 × 30 sec", "3 × 45 sec", "3 × 60 sec"],
        how: "Place a resistance band around your legs. Bend your knees slightly and take controlled side steps.",
        easy: "Do standing side steps without a band.",
        hard: "Use a slightly stronger band."
      },
      {
        id: "hp-shoulder", name: "Dumbbell shoulder press", weighted: true,
        reps: ["2 × 10", "3 × 12", "3 × 12"],
        how: "Hold light weights at shoulder height. Press upwards without arching your back, then lower slowly.",
        easy: "Use water bottles or do gentle arm raises.",
        hard: "Increase weight gradually."
      },
      {
        id: "hp-curl", name: "Bicep curls", weighted: true,
        reps: ["2 × 10", "3 × 12", "3 × 15"],
        how: "Hold a weight in each hand. Keep elbows near your sides and curl towards your shoulders.",
        easy: "Use light water bottles or self-resisted curls.",
        hard: "Increase weight slightly when ready."
      },
      {
        id: "hp-tricep", name: "Overhead tricep extensions", weighted: true,
        reps: ["2 × 10", "3 × 12", "3 × 15"],
        how: "Hold one light weight with both hands overhead. Bend your elbows to lower it behind your head, then straighten.",
        easy: "Use a very light bottle or do arm extensions without weight.",
        hard: "Increase weight gradually."
      },
      {
        id: "hp-pullapart", name: "Resistance band pull-aparts", weighted: false,
        reps: ["2 × 10", "3 × 12", "3 × 15"],
        how: "Hold a light resistance band in front of your chest. Pull your hands apart and return slowly.",
        easy: "Practise the movement without a band.",
        hard: "Use a slightly stronger band."
      },
      {
        id: "hp-row", name: "Dumbbell or bottle rows", weighted: true,
        reps: ["2 × 10", "3 × 12", "3 × 15"],
        how: "Hinge forward with a straight back. Pull your elbows towards your hips and lower slowly.",
        easy: "Use light water bottles or towel self-resisted rows.",
        hard: "Increase weight gradually."
      }
    ],

    gym: [
      {
        id: "gym-goblet", name: "Dumbbell goblet squats", weighted: true,
        reps: ["2 × 10", "3 × 12", "3 × 15"],
        how: "Hold one dumbbell close to your chest. Squat with control and stand.",
        easy: "Use a lighter dumbbell.",
        hard: "Increase weight gradually."
      },
      {
        id: "gym-rdl", name: "Dumbbell Romanian deadlifts", weighted: true,
        reps: ["2 × 10", "3 × 12", "3 × 15"],
        how: "Hold dumbbells in front of your thighs. Push your hips back with a soft knee bend and a straight back.",
        easy: "Use lighter weights or practise without weights.",
        hard: "Increase weight only when your form is steady."
      },
      {
        id: "gym-split", name: "Dumbbell split squats", weighted: true,
        reps: ["2 × 8 each leg", "3 × 10 each leg", "3 × 12 each leg"],
        how: "Stand in a split stance. Bend both knees comfortably and push back up.",
        easy: "Use bodyweight and hold a support.",
        hard: "Hold light dumbbells."
      },
      {
        id: "gym-hip", name: "Dumbbell hip thrusts", weighted: true,
        reps: ["2 × 10", "3 × 12", "3 × 15"],
        how: "Rest your upper back against a stable bench. Place a padded dumbbell across your hips and lift with control.",
        easy: "Do glute bridges on the floor.",
        hard: "Increase weight gradually."
      },
      {
        id: "gym-calf", name: "Standing calf raises", weighted: true,
        reps: ["2 × 12", "3 × 15", "3 × 20"],
        how: "Stand tall and rise onto your toes. Lower slowly. Hold dumbbells only if comfortable.",
        easy: "Hold a support and use bodyweight.",
        hard: "Hold light dumbbells."
      },
      {
        id: "gym-chest", name: "Dumbbell chest press", weighted: true,
        reps: ["2 × 10", "3 × 12", "3 × 15"],
        how: "Lie on a bench with dumbbells above your chest. Lower with control and press upwards.",
        easy: "Use lighter dumbbells.",
        hard: "Increase weight gradually."
      },
      {
        id: "gym-row", name: "One-arm dumbbell rows", weighted: true,
        reps: ["2 × 10 each side", "3 × 12 each side", "3 × 15 each side"],
        how: "Support one hand on a bench. Pull the dumbbell towards your hip and lower slowly.",
        easy: "Use a lighter dumbbell.",
        hard: "Increase weight gradually."
      },
      {
        id: "gym-lateral", name: "Dumbbell lateral raises", weighted: true,
        reps: ["2 × 10", "3 × 12", "3 × 15"],
        how: "Hold light dumbbells at your sides. Raise your arms outwards to a comfortable height and lower slowly.",
        easy: "Use very light weights or no weights.",
        hard: "Increase repetitions before increasing weight."
      },
      {
        id: "gym-curl", name: "Hammer curls", weighted: true,
        reps: ["2 × 10", "3 × 12", "3 × 15"],
        how: "Hold dumbbells with palms facing each other. Curl towards your shoulders and lower slowly.",
        easy: "Use lighter dumbbells.",
        hard: "Increase weight gradually."
      },
      {
        id: "gym-tricep", name: "Dumbbell tricep extensions", weighted: true,
        reps: ["2 × 10", "3 × 12", "3 × 15"],
        how: "Hold one light dumbbell overhead with both hands. Bend your elbows and straighten slowly.",
        easy: "Use a lighter dumbbell.",
        hard: "Increase weight gradually."
      },
      {
        id: "gym-carry", name: "Farmer carries", weighted: true,
        reps: ["2 × 30 sec", "3 × 40 sec", "3 × 50 sec"],
        how: "Hold a dumbbell in each hand. Stand tall and walk slowly with controlled steps.",
        easy: "Use lighter weights.",
        hard: "Increase distance before increasing weight."
      },
      {
        id: "gym-thruster", name: "Dumbbell thrusters", weighted: true,
        reps: ["2 × 8", "3 × 10", "3 × 12"],
        how: "Hold light dumbbells at shoulder height. Squat, then stand and press the weights overhead.",
        easy: "Do bodyweight squats and separate light presses.",
        hard: "Increase weight only when the movement feels controlled."
      }
    ]
  };

  const workouts = {
    home: {
      "Leg Day": ["squat", "reverse-lunge", "bridge", "step-up", "side-step"],
      "Arm Day": ["wall-pushup", "towel-row", "floor-push", "bird-dog", "dead-bug"],
      "Full Body": ["squat", "bridge", "wall-pushup", "march", "towel-row", "plank"]
    },
    homeplus: {
      "Leg Day": ["hp-goblet", "hp-rdl", "hp-bridge", "hp-band-walk"],
      "Arm Day": ["hp-shoulder", "hp-curl", "hp-tricep", "hp-pullapart", "hp-row"],
      "Full Body": ["hp-goblet", "hp-rdl", "hp-shoulder", "hp-row", "hp-bridge"]
    },
    gym: {
      "Leg Day": ["gym-goblet", "gym-rdl", "gym-split", "gym-hip", "gym-calf"],
      "Arm Day": ["gym-chest", "gym-row", "gym-lateral", "gym-curl", "gym-tricep", "gym-carry"],
      "Full Body": ["gym-goblet", "gym-rdl", "gym-chest", "gym-row", "gym-lateral", "gym-thruster"]
    }
  };

  let data = {};
  try {
    data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch (error) {
    data = {};
  }

  data.level = levels[data.level] ? data.level : "Beginner";
  data.gear = ["home", "homeplus", "gym"].includes(data.gear) ? data.gear : "home";
  data.goal = Number(data.goal) || 8000;
  data.stepLogs = data.stepLogs || {};
  data.weights = data.weights || {};
  data.progress = data.progress || {};
  data.doneCycles = data.doneCycles || {};

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.warn("Bloomzy could not save workout data.", error);
    }
  }

  function localDate(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  if (!data.cycleStart) {
    data.cycleStart = localDate();
    save();
  }

  function cycleInfo() {
    const start = new Date(data.cycleStart + "T12:00:00");
    const today = new Date(localDate() + "T12:00:00");
    const days = Math.max(0, Math.floor((today - start) / 86400000));
    const cycleNumber = Math.floor(days / 14) + 1;
    const day = (days % 14) + 1;
    return { day, cycleNumber, key: data.cycleStart + "-" + cycleNumber };
  }

  function currentWorkout(day) {
    return schedule[day - 1];
  }

  const style = document.createElement("style");
  style.id = "bloomzy-workout-styles";
  style.textContent = `
    #${OLD_BUTTON} {
      display:block; margin:16px auto; width:calc(100% - 24px);
      max-width:440px; background:#7655a5; color:white; border:0;
      border-radius:18px; padding:15px; font-size:16px;
      font-weight:bold; cursor:pointer; box-shadow:0 3px 12px #0002;
    }
    #${OLD_PANEL} {
      position:fixed; inset:2%; z-index:99999; background:#fff;
      color:#292333; border-radius:20px; padding:18px;
      overflow:auto; box-shadow:0 5px 35px #0005;
      font-family:Arial,sans-serif; box-sizing:border-box;
    }
    #${OLD_PANEL}[hidden] {display:none;}
    #${OLD_PANEL} * {box-sizing:border-box;}
    #${OLD_PANEL} button {
      background:#7655a5; color:white; border:0; border-radius:12px;
      padding:11px 14px; margin:5px 3px; cursor:pointer; font-size:14px;
    }
    #${OLD_PANEL} button.selected {background:#43285f; outline:3px solid #d9c6ed;}
    #${OLD_PANEL} button:disabled {opacity:.55; cursor:default;}
    #${OLD_PANEL} h2 {color:#7655a5;}
    #${OLD_PANEL} p {line-height:1.5;}
    #${OLD_PANEL} .exercise {
      background:#f5f0fa; padding:14px; border-radius:14px; margin:12px 0;
    }
    #${OLD_PANEL} .rest-card {
      background:#eff8f1; border:1px solid #cfe7d3; padding:16px;
      border-radius:16px; margin:12px 0;
    }
    #${OLD_PANEL} .photo {
      display:block; width:100%; max-height:220px; object-fit:cover;
      border-radius:12px; background:#eee; margin:10px 0;
    }
    #${OLD_PANEL} .photo-note {font-size:12px;color:#666;}
    #${OLD_PANEL} .weight-input, #${OLD_PANEL} .step-input {
      width:100%; max-width:180px; padding:10px; border:1px solid #cbbbdc;
      border-radius:9px; font-size:16px; margin:5px 0;
    }
    #${OLD_PANEL} .progress-track {
      height:12px; background:#e5e0e9; border-radius:20px; overflow:hidden;
    }
    #${OLD_PANEL} .progress-fill {
      height:100%; background:#63a879; width:0;
    }
    #${OLD_PANEL} a {color:#67438e;font-weight:bold;}
    #${OLD_PANEL} label {display:block;margin:8px 0;}
    #${OLD_PANEL} .small {font-size:12px;color:#665d70;}
  `;
  document.head.appendChild(style);

  const button = document.createElement("button");
  button.id = OLD_BUTTON;
  button.textContent = "💪 Open Smart Workouts";

  const panel = document.createElement("div");
  panel.id = OLD_PANEL;
  panel.hidden = true;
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
    const headings = [...document.querySelectorAll("h1,h2,h3,h4")];
    const heading = headings.find(el => el.textContent.trim().toUpperCase() === "MOVE");
    return heading
      ? heading.closest("section, article") || heading.parentElement?.parentElement || heading.parentElement
      : document.body;
  }

  findMoveSection().appendChild(button);

  let timers = [];

  function stopTimers() {
    timers.forEach(clearInterval);
    timers = [];
  }

  function closePanel() {
    stopTimers();
    panel.hidden = true;
  }

  function getDone() {
    const info = cycleInfo();
    if (!Array.isArray(data.doneCycles[info.key])) data.doneCycles[info.key] = [];
    return data.doneCycles[info.key];
  }

  function addStepTracker() {
    const today = localDate();
    const steps = Number(data.stepLogs[today]) || 0;
    const goal = data.goal;
    const percent = Math.min(100, Math.round((steps / goal) * 100));

    const box = document.createElement("div");
    box.className = "exercise";
    box.innerHTML = `
      <h3>👟 My daily steps</h3>
      <p>Default daily goal: 8,000 steps. You can adjust your goal.</p>
      <label for="bw-step-goal">Daily step goal</label>
      <input id="bw-step-goal" class="step-input" type="number"
        min="1000" max="30000" step="500" value="${goal}">
      <label for="bw-step-count">Steps completed today</label>
      <input id="bw-step-count" class="step-input" type="number"
        min="0" max="100000" step="100" value="${steps}">
      <div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div>
      <p id="bw-step-status">${steps.toLocaleString()} / ${goal.toLocaleString()} steps (${percent}%)</p>
      <p class="small">Increase your goal gradually when your current goal feels comfortable. You can enter your step count from your phone or watch.</p>
    `;

    const goalInput = box.querySelector("#bw-step-goal");
    const countInput = box.querySelector("#bw-step-count");
    const status = box.querySelector("#bw-step-status");
    const fill = box.querySelector(".progress-fill");

    goalInput.addEventListener("change", () => {
      const value = Math.max(1000, Math.min(30000, Number(goalInput.value) || 8000));
      data.goal = Math.round(value / 500) * 500;
      goalInput.value = data.goal;
      save();
      update();
    });

    countInput.addEventListener("change", () => {
      const value = Math.max(0, Math.min(100000, Number(countInput.value) || 0));
      data.stepLogs[today] = value;
      countInput.value = value;
      save();
      update();
    });

    function update() {
      const current = Number(data.stepLogs[today]) || 0;
      const pct = Math.min(100, Math.round((current / data.goal) * 100));
      status.textContent = `${current.toLocaleString()} / ${data.goal.toLocaleString()} steps (${pct}%)`;
      fill.style.width = pct + "%";
    }

    panel.appendChild(box);
  }

  function showHome() {
    stopTimers();
    const info = cycleInfo();
    const todayType = currentWorkout(info.day);
    const done = getDone();

    panel.innerHTML = `
      <button id="bw-close">Close ✕</button>
      <h2>🌸 Bloomzy MOVE</h2>
      <p>Your repeating 14-day workout plan.</p>
      <h3>Choose your level</h3>
      <div>
        <button data-level="Beginner" class="${data.level === "Beginner" ? "selected" : ""}">🌱 Beginner</button>
        <button data-level="Intermediate" class="${data.level === "Intermediate" ? "selected" : ""}">🌸 Intermediate</button>
        <button data-level="Advanced" class="${data.level === "Advanced" ? "selected" : ""}">🔥 Advanced</button>
      </div>
      <p>${levels[data.level].description}</p>
      <h3>Choose equipment</h3>
      <div>
        <button data-gear="home" class="${data.gear === "home" ? "selected" : ""}">🏠 Home — no equipment</button>
        <button data-gear="homeplus" class="${data.gear === "homeplus" ? "selected" : ""}">🏡 Home Plus — weights / bands / bottles</button>
        <button data-gear="gym" class="${data.gear === "gym" ? "selected" : ""}">🏋️ Gym — mostly free weights</button>
      </div>
      <div class="exercise">
        <h3>📅 Cycle ${info.cycleNumber} · Today is Day ${info.day}</h3>
        <strong>${todayType}</strong>
        <p>${todayType === "Rest Day" ? "Today is for recovery and gentle movement." : "Your workout is ready when you are."}</p>
      </div>
      <h3>Your 14-day plan</h3>
      <div id="bw-plan"></div>
      <p><strong>Completed workouts this cycle: ${done.length}</strong></p>
      <p class="small">Your cycle advances automatically every day and repeats after Day 14. Your saved weights and step history stay on this device.</p>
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

    const plan = panel.querySelector("#bw-plan");

    schedule.forEach((workout, index) => {
      const day = index + 1;
      const item = document.createElement("div");
      item.className = workout === "Rest Day" ? "rest-card" : "exercise";

      const title = document.createElement("h3");
      title.textContent = workout === "Rest Day"
        ? `🌿 Day ${day} — Rest & Recover`
        : `Day ${day} — ${workout}`;

      item.appendChild(title);

      if (workout === "Rest Day") {
        const message = document.createElement("p");
        message.textContent =
          "Your muscles need time to repair and become stronger. Rest helps restore energy and reduce fatigue.";
        const movement = document.createElement("p");
        movement.textContent =
          "🚶 Keep moving gently: enjoy a relaxed walk and work towards your daily 8,000-step goal, or choose a goal that feels right for you.";
        item.append(message, movement);
      } else {
        const status = document.createElement("p");
        status.textContent = done.includes(day) ? "✓ Completed this cycle" : "Ready when you are";
        const start = document.createElement("button");
        start.textContent = done.includes(day) ? "View workout" : "Start workout";
        start.onclick = () => showWorkout(day);
        item.append(status, start);
      }

      plan.appendChild(item);
    });

    addStepTracker();
  }

  // Search Wikimedia Commons for a real exercise image.
  // If no image is found or the request fails, the exercise instructions
  // and demonstration link remain available.
  const photoCache = {};

  async function loadPhoto(ex, img, note) {
    if (photoCache[ex.id]) {
      img.src = photoCache[ex.id];
      note.textContent = "Exercise photo";
      return;
    }

    note.textContent = "Finding an exercise photo…";

    try {
      const query = encodeURIComponent(ex.name + " exercise");
      const url =
        "https://commons.wikimedia.org/w/api.php?action=query" +
        "&generator=search&gsrsearch=" + query +
        "&gsrnamespace=6&gsrlimit=8&prop=imageinfo" +
        "&iiprop=url&iiurlwidth=600&format=json&origin=*";

      const response = await fetch(url);
      if (!response.ok) throw new Error("Image search unavailable");

      const result = await response.json();
      const pages = result.query?.pages ? Object.values(result.query.pages) : [];
      const match = pages.find(page => {
        const info = page.imageinfo && page.imageinfo[0];
        return info && (info.thumburl || info.url) &&
          /\.(jpg|jpeg|png|webp)(\?|$)/i.test(info.thumburl || info.url);
      });

      if (!match) throw new Error("No suitable photo found");

      const imageUrl = match.imageinfo[0].thumburl || match.imageinfo[0].url;
      photoCache[ex.id] = imageUrl;
      img.src = imageUrl;
      note.textContent = "Photo: Wikimedia Commons";
    } catch (error) {
      note.textContent = "Photo unavailable. Use the demonstration link below.";
      img.hidden = true;
    }
  }

  function showWorkout(day) {
    stopTimers();
    const level = levels[data.level] ? data.level : "Beginner";
    const dayType = currentWorkout(day);
    const ids = workouts[data.gear]?.[dayType];

    if (!ids) {
      showHome();
      return;
    }

    const library = exercises[data.gear];
    const selected = ids.map(id => library.find(ex => ex.id === id)).filter(Boolean);

    panel.innerHTML = `
      <button id="bw-back">← Back to plan</button>
      <h2>Day ${day} — ${dayType}</h2>
      <p>${data.level} · ${data.gear === "home" ? "Home" : data.gear === "homeplus" ? "Home Plus" : "Gym"}</p>
      <p>Warm up gently before starting. Use a weight you can control. Stop if you feel pain, dizziness or unwell.</p>
    `;

    panel.querySelector("#bw-back").onclick = showHome;

    selected.forEach(ex => {
      const card = document.createElement("div");
      card.className = "exercise";

      const title = document.createElement("h3");
      title.textContent = ex.name;

      const photo = document.createElement("img");
      photo.className = "photo";
      photo.alt = "Photo showing " + ex.name;
      photo.loading = "lazy";

      const photoNote = document.createElement("p");
      photoNote.className = "photo-note";
      loadPhoto(ex, photo, photoNote);

      const reps = document.createElement("strong");
      reps.textContent = ex.reps[level.index];

      const how = document.createElement("p");
      how.textContent = "How to do it: " + ex.how;

      const easier = document.createElement("p");
      easier.textContent = "Easier option: " + ex.easy;

      const harder = document.createElement("p");
      harder.textContent = "Progression: " + ex.hard;

      const video = document.createElement("a");
      video.href = "https://www.youtube.com/results?search_query=" +
        encodeURIComponent(ex.name + " exercise demonstration proper form");
      video.target = "_blank";
      video.rel = "noopener noreferrer";
      video.textContent = "▶ Watch exercise demonstration";

      card.append(title, photo, photoNote, reps, how, easier, harder);

      if (ex.weighted) {
        const key = data.gear + ":" + ex.id;
        const savedWeight = data.weights[key] ?? "";
        const label = document.createElement("label");
        label.textContent = "Your weight (kg):";

        const input = document.createElement("input");
        input.className = "weight-input";
        input.type = "number";
        input.min = "0";
        input.max = "100";
        input.step = "0.5";
        input.placeholder = "Enter kg";
        input.value = savedWeight;

        input.addEventListener("change", () => {
          const value = Number(input.value);
          if (input.value !== "" && value >= 0 && value <= 100) {
            data.weights[key] = value;
            save();
          }
        });

        const goodLabel = document.createElement("label");
        const good = document.createElement("input");
        good.type = "checkbox";
        goodLabel.append(good, document.createTextNode(
          " I completed all reps with good form and no pain"
        ));

        const suggestion = document.createElement("p");
        suggestion.className = "small";
        const progress = data.progress[key];
        if (progress && progress.suggestion) {
          suggestion.textContent = progress.suggestion;
        } else {
          suggestion.textContent =
            "Start light. Increase weight only when all repetitions feel controlled.";
        }

        card.append(label, input, goodLabel, suggestion);
        card.dataset.weightKey = key;
        card._weightInput = input;
        card._goodForm = good;
      }

      const rest = document.createElement("button");
      rest.textContent = "Start 60-second rest";
      rest.onclick = () => {
        let seconds = 60;
        rest.disabled = true;
        rest.textContent = "Rest: 60 seconds";
        const timer = setInterval(() => {
          seconds--;
          rest.textContent = "Rest: " + seconds + " seconds";
          if (seconds <= 0) {
            clearInterval(timer);
            rest.disabled = false;
            rest.textContent = "Rest finished ✓";
          }
        }, 1000);
        timers.push(timer);
      };

      card.append(video, document.createElement("br"), rest);
      panel.appendChild(card);
    });

    const finish = document.createElement("button");
    finish.textContent = "✓ Complete workout";
    finish.onclick = () => {
      const info = cycleInfo();
      const done = getDone();

      panel.querySelectorAll("[data-weight-key]").forEach(card => {
        const key = card.dataset.weightKey;
        const input = card._weightInput;
        const good = card._goodForm;
        const value = Number(input.value);

        if (input.value !== "" && value >= 0 && value <= 100) {
          data.weights[key] = value;

          const previous = data.progress[key] || { goodCount: 0, lastWeight: null };
          if (good.checked) {
            if (previous.lastWeight === value) {
              previous.goodCount = (previous.goodCount || 0) + 1;
            } else {
              previous.goodCount = 1;
            }
            previous.lastWeight = value;

            if (previous.goodCount >= 2 && value > 0) {
              previous.suggestion =
                `You have completed sessions at ${value} kg with good form. If it now feels comfortable, consider trying ${value + 0.5} kg next time.`;
            } else {
              previous.suggestion =
                "Good work! Repeat this weight with good form before increasing it.";
            }
          } else {
            previous.goodCount = 0;
            previous.lastWeight = value;
            previous.suggestion =
              "Keep practising with a comfortable weight. Good form comes first.";
          }
          data.progress[key] = previous;
        }
      });

      if (!done.includes(day)) done.push(day);
      save();
      showHome();
    };

    panel.appendChild(finish);
  }

  button.onclick = () => {
    panel.hidden = false;
    showHome();
  };

  window.addEventListener("pagehide", stopTimers);

  save();
})();


/* BLOOMZY MOVE — SMART WORKOUTS */
(function () {
  "use strict";

  const exercises = [
    // HOME — BODYWEIGHT
    {
      name: "Squats",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Stand with feet shoulder-width apart. Push hips back, bend your knees and keep your chest lifted. Stand up slowly.",
      easy: "Sit down and stand up from a sturdy chair.",
      hard: "Add a pause at the bottom."
    },
    {
      name: "Reverse lunges",
      reps: ["2 × 8 each leg", "3 × 10 each leg", "3 × 12 each leg"],
      how: "Step one foot backwards, bend both knees and push through your front foot to return.",
      easy: "Hold a wall for balance.",
      hard: "Hold light dumbbells."
    },
    {
      name: "Glute bridges",
      reps: ["2 × 12", "3 × 15", "3 × 20"],
      how: "Lie on your back with knees bent. Lift your hips and squeeze your glutes.",
      easy: "Lift your hips halfway.",
      hard: "Try single-leg bridges."
    },
    {
      name: "Wall push-ups",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Place hands on a wall at chest height. Bend your elbows and push away.",
      easy: "Stand closer to the wall.",
      hard: "Use a sturdy lower surface."
    },
    {
      name: "Bird dogs",
      reps: ["2 × 8 each side", "3 × 10 each side", "3 × 12 each side"],
      how: "Start on hands and knees. Extend your opposite arm and leg while keeping your back steady.",
      easy: "Move one limb at a time.",
      hard: "Pause for three seconds."
    },
    {
      name: "Marching",
      reps: ["2 × 30 seconds", "3 × 45 seconds", "3 × 60 seconds"],
      how: "March on the spot, lift your knees comfortably and swing your arms.",
      easy: "March slowly.",
      hard: "Increase your pace."
    },
    {
      name: "Dumbbell rows",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Hinge forward with a straight back. Pull your elbows towards your hips and lower slowly.",
      easy: "Use light water bottles.",
      hard: "Increase the weight gradually."
    },
    {
      name: "Dead bugs",
      reps: ["2 × 8 each side", "3 × 10 each side", "3 × 12 each side"],
      how: "Lie on your back. Lower your opposite arm and leg while keeping your back steady.",
      easy: "Move one limb at a time.",
      hard: "Extend your legs further."
    },
    {
      name: "Step-ups",
      reps: ["2 × 8 each leg", "3 × 10 each leg", "3 × 12 each leg"],
      how: "Use a stable low step. Place your whole foot on it and step up and down with control.",
      easy: "Use a lower step.",
      hard: "Hold light dumbbells."
    },
    {
      name: "Plank",
      reps: ["2 × 15 seconds", "3 × 20 seconds", "3 × 35 seconds"],
      how: "Rest on your forearms and toes or knees. Keep your body straight and tighten your stomach.",
      easy: "Plank on your knees.",
      hard: "Hold for longer."
    },
    {
      name: "Floor press",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Lie on your back. Hold light weights above your chest, lower your elbows gently and press up.",
      easy: "Use very light weights.",
      hard: "Increase weight gradually."
    },
    {
      name: "Side steps",
      reps: ["2 × 30 seconds", "3 × 45 seconds", "3 × 60 seconds"],
      how: "Stand with knees slightly bent. Step sideways and bring the other foot in.",
      easy: "Take smaller steps.",
      hard: "Add a resistance band."
    },

    // HOME PLUS — DUMBBELLS AND BANDS
    {
      name: "Dumbbell goblet squats",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Hold one dumbbell close to your chest. Squat down with your chest lifted and stand.",
      easy: "Use a light dumbbell or no weight.",
      hard: "Increase weight gradually."
    },
    {
      name: "Dumbbell Romanian deadlifts",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Hold dumbbells in front of your thighs. Push your hips backwards with a straight back, then stand.",
      easy: "Use lighter weights and a smaller movement.",
      hard: "Increase weight while keeping good form."
    },
    {
      name: "Weighted glute bridges",
      reps: ["2 × 12", "3 × 15", "3 × 20"],
      how: "Place a light dumbbell securely across your hips. Lift your hips and squeeze your glutes.",
      easy: "Do regular glute bridges.",
      hard: "Increase weight gradually."
    },
    {
      name: "Resistance band side walks",
      reps: ["2 × 10 steps", "3 × 12 steps", "3 × 15 steps"],
      how: "Place a resistance band around your legs. Bend slightly and take controlled sideways steps.",
      easy: "Use a lighter band.",
      hard: "Use a stronger band."
    },
    {
      name: "Dumbbell shoulder press",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Hold dumbbells at shoulder height. Press upwards without arching your back.",
      easy: "Use lighter dumbbells.",
      hard: "Increase weight gradually."
    },
    {
      name: "Dumbbell bicep curls",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Keep elbows close to your body. Curl the weights towards your shoulders and lower slowly.",
      easy: "Use lighter weights.",
      hard: "Increase weight gradually."
    },
    {
      name: "Overhead tricep extensions",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Hold one light dumbbell overhead. Bend your elbows to lower it behind your head, then straighten.",
      easy: "Use a lighter weight.",
      hard: "Increase weight gradually."
    },
    {
      name: "Resistance band pull-aparts",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Hold a band in front of your chest. Pull your hands apart and squeeze your shoulder blades.",
      easy: "Use a lighter band.",
      hard: "Use a stronger band."
    },

    // GYM — MOSTLY FREE WEIGHTS
    {
      name: "Dumbbell goblet squats",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Hold a dumbbell close to your chest. Lower into a controlled squat, then stand.",
      easy: "Use a light dumbbell or bodyweight.",
      hard: "Increase weight gradually."
    },
    {
      name: "Dumbbell Romanian deadlifts",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Hold dumbbells in front of your thighs. Push hips backwards, keep your back neutral and stand.",
      easy: "Use light dumbbells and a smaller range.",
      hard: "Increase weight gradually."
    },
    {
      name: "Dumbbell split squats",
      reps: ["2 × 8 each leg", "3 × 10 each leg", "3 × 12 each leg"],
      how: "Stand in a split stance. Lower your back knee towards the floor and push back up.",
      easy: "Hold a support and use no weights.",
      hard: "Hold dumbbells at your sides."
    },
    {
      name: "Dumbbell hip thrusts",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Rest your upper back on a stable bench. Place a padded dumbbell across your hips and lift them.",
      easy: "Do glute bridges on the floor.",
      hard: "Increase weight gradually."
    },
    {
      name: "Standing dumbbell calf raises",
      reps: ["2 × 12", "3 × 15", "3 × 20"],
      how: "Hold light dumbbells at your sides. Rise onto your toes, pause and lower slowly.",
      easy: "Hold a support and use no weights.",
      hard: "Use heavier dumbbells."
    },
    {
      name: "Dumbbell chest press",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Lie on a bench with dumbbells above your chest. Lower with control and press upwards.",
      easy: "Use light dumbbells.",
      hard: "Increase weight gradually."
    },
    {
      name: "One-arm dumbbell rows",
      reps: ["2 × 10 each side", "3 × 12 each side", "3 × 15 each side"],
      how: "Support one hand on a bench. Pull the dumbbell towards your hip and lower slowly.",
      easy: "Use a lighter dumbbell.",
      hard: "Increase weight gradually."
    },
    {
      name: "Dumbbell lateral raises",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Hold light dumbbells at your sides. Raise your arms outwards to shoulder height and lower slowly.",
      easy: "Use very light weights.",
      hard: "Increase weight slightly while keeping control."
    },
    {
      name: "Hammer curls",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Hold dumbbells with palms facing each other. Curl towards your shoulders and lower slowly.",
      easy: "Use lighter weights.",
      hard: "Increase weight gradually."
    },
    {
      name: "Dumbbell tricep extensions",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Hold one dumbbell overhead. Bend your elbows and extend your arms again.",
      easy: "Use a lighter weight.",
      hard: "Increase weight gradually."
    },
    {
      name: "Dumbbell walking lunges",
      reps: ["2 × 8 each leg", "3 × 10 each leg", "3 × 12 each leg"],
      how: "Hold light dumbbells at your sides. Step forward, lower under control and alternate legs.",
      easy: "Do reverse lunges without weights.",
      hard: "Increase weight gradually."
    },
    {
      name: "Dumbbell thrusters",
      reps: ["2 × 8", "3 × 10", "3 × 12"],
      how: "Hold dumbbells at shoulder height. Squat, then stand and press the weights overhead.",
      easy: "Use light weights and a shallow squat.",
      hard: "Increase weight gradually."
    },
    {
      name: "Farmer carries",
      reps: ["2 × 20 seconds", "3 × 30 seconds", "3 × 45 seconds"],
      how: "Hold a dumbbell in each hand. Walk tall with your shoulders relaxed and your core braced.",
      easy: "Use lighter weights.",
      hard: "Walk for longer or increase weight."
    },
    {
      name: "Leg press machine",
      reps: ["2 × 10", "3 × 12", "3 × 15"],
      how: "Place feet about hip-width apart. Lower the platform with control and press without locking your knees.",
      easy: "Use a light load and a comfortable range.",
      hard: "Increase weight gradually."
    }
  ];

  const levels = {
    Beginner: {
      index: 0,
      description: "Start gently and build confidence, strength and fitness."
    },
    Intermediate: {
      index: 1,
      description: "Build strength, endurance and muscle definition."
    },
    Advanced: {
      index: 2,
      description: "Challenge yourself with controlled, progressive strength training."
    }
  };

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

  // Each equipment choice has its own exercise selection.
  const workouts = {
    "Leg Day": {
      home: [0, 1, 2, 8, 11],
      homeplus: [12, 13, 14, 15, 1],
      gym: [20, 21, 22, 23, 24, 32]
    },
    "Arm Day": {
      home: [3, 4, 6, 7, 9],
      homeplus: [16, 17, 18, 19, 6],
      gym: [25, 26, 27, 28, 29, 30]
    },
    "Full Body": {
      home: [0, 2, 3, 5, 7, 9],
      homeplus: [12, 13, 16, 17, 14, 15],
      gym: [20, 21, 25, 16, 31, 33]
    }
  };

  const storageKey = "bloomzySmartWorkouts";
  let data = {};

  try {
    data = JSON.parse(localStorage.getItem(storageKey) || "{}");
  } catch (e) {
    data = {};
  }

  if (!levels[data.level]) data.level = "Beginner";
  if (!["home", "homeplus", "gym"].includes(data.gear)) {
    data.gear = "home";
  }
  if (!Array.isArray(data.done)) data.done = [];
  if (!Number.isFinite(data.completed)) data.completed = 0;

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(data));
    } catch (e) {}
  }

  const style = document.createElement("style");
  style.textContent = `
    #bloomzy-workout-button {
      display: block;
      position: relative;
      margin: 16px auto;
      width: calc(100% - 24px);
      max-width: 420px;
      background: #7655a5;
      color: white;
      border: 0;
      border-radius: 18px;
      padding: 15px;
      font-size: 16px;
      font-weight: bold;
      cursor: pointer;
      box-shadow: 0 3px 12px #0002;
    }
    #bloomzy-workout-panel {
      position: fixed;
      inset: 3%;
      z-index: 99999;
      background: #fff;
      color: #292333;
      border-radius: 20px;
      padding: 20px;
      overflow: auto;
      box-shadow: 0 5px 35px #0005;
      font-family: Arial, sans-serif;
    }
    #bloomzy-workout-panel[hidden] { display: none; }
    #bloomzy-workout-panel button {
      background: #7655a5;
      color: white;
      border: 0;
      border-radius: 12px;
      padding: 11px 14px;
      margin: 5px 3px;
      cursor: pointer;
      font-size: 14px;
    }
    #bloomzy-workout-panel button.selected {
      background: #43285f;
      outline: 3px solid #d9c6ed;
    }
    #bloomzy-workout-panel button:disabled {
      opacity: .6;
      cursor: wait;
    }
    #bloomzy-workout-panel .exercise {
      background: #f5f0fa;
      padding: 15px;
      border-radius: 14px;
      margin: 12px 0;
    }
    #bloomzy-workout-panel p { line-height: 1.55; }
    #bloomzy-workout-panel a {
      display: inline-block;
      color: #67438e;
      font-weight: bold;
      margin: 8px 0;
    }
    #bloomzy-workout-panel h2 { color: #7655a5; }
  `;
  document.head.appendChild(style);

  function findMoveSection() {
    const selectors = [
      "#move",
      "#move-section",
      "#moveSection",
      '[data-section="move"]',
      ".move-section"
    ];

    for (const selector of selectors) {
      const found = document.querySelector(selector);
      if (found) return found;
    }

    const headings = [...document.querySelectorAll("h1,h2,h3,h4")];
    const heading = headings.find(el =>
      el.textContent.trim().toUpperCase() === "MOVE"
    );

    if (heading) {
      return heading.closest("section, article") ||
        heading.parentElement?.parentElement ||
        heading.parentElement;
    }

    return document.body;
  }

  const button = document.createElement("button");
  button.id = "bloomzy-workout-button";
  button.textContent = "💪 Open Smart Workouts";

  const panel = document.createElement("div");
  panel.id = "bloomzy-workout-panel";
  panel.hidden = true;

  document.body.appendChild(panel);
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

  function showHome() {
    stopTimers();

    const level = data.level;
    const gearNames = {
      home: "Home — no equipment",
      homeplus: "Home Plus — dumbbells and bands",
      gym: "Gym — free weights and dumbbells"
    };

    panel.innerHTML = `
      <button id="bw-close">Close ✕</button>
      <h2>🌸 Bloomzy MOVE</h2>
      <p>Your personalised 14-day workout plan.</p>

      <h3>Choose your level</h3>
      <button data-level="Beginner"
        class="${level === "Beginner" ? "selected" : ""}">
        🌱 Beginner
      </button>
      <button data-level="Intermediate"
        class="${level === "Intermediate" ? "selected" : ""}">
        🌸 Intermediate
      </button>
      <button data-level="Advanced"
        class="${level === "Advanced" ? "selected" : ""}">
        🔥 Advanced
      </button>

      <p>${levels[level].description}</p>

      <h3>Choose your equipment</h3>
      <button data-gear="home"
        class="${data.gear === "home" ? "selected" : ""}">
        Home — no equipment
      </button>
      <button data-gear="homeplus"
        class="${data.gear === "homeplus" ? "selected" : ""}">
        Home Plus — weights/bands
      </button>
      <button data-gear="gym"
        class="${data.gear === "gym" ? "selected" : ""}">
        Gym — free weights
      </button>

      <p><strong>Selected:</strong> ${gearNames[data.gear]}</p>

      <h3>Your 14-day plan</h3>
      <p>Workout days with recovery days between sessions.</p>
      <div id="bw-plan"></div>

      <p><strong>Completed workouts: ${data.completed}</strong></p>
      <button id="bw-new">Start a fresh 14-day cycle</button>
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
      data.cycle = (data.cycle || 0) + 1;
      data.completed = 0;
      data.done = [];
      save();
      showHome();
    };

    const plan = panel.querySelector("#bw-plan");

    schedule.forEach((workout, i) => {
      const day = i + 1;
      const completed = data.done.includes(day);
      const item = document.createElement("div");
      item.className = "exercise";

      const title = document.createElement("strong");
      title.textContent = `Day ${day} — ${workout}`;
      item.appendChild(title);

      const status = document.createElement("p");

      if (workout === "Rest Day") {
        status.textContent = "Rest and recover 🌿";
        item.appendChild(status);
      } else {
        status.textContent = completed ? "✓ Completed" : "Ready to start";
        item.appendChild(status);

        const start = document.createElement("button");
        start.textContent = completed ? "View workout" : "Start workout";
        start.onclick = () => showWorkout(day);
        item.appendChild(start);
      }

      plan.appendChild(item);
    });
  }

  function showWorkout(day) {
    stopTimers();

    const workout = schedule[day - 1];

    if (!workout || workout === "Rest Day") {
      showHome();
      return;
    }

    const level = levels[data.level];
    const gearWorkouts = workouts[workout];
    const selectedExercises = gearWorkouts[data.gear];

    panel.innerHTML = `
      <button id="bw-back">← Back to plan</button>
      <h2>🌸 Day ${day} — ${workout}</h2>
      <p>${data.gear === "gym"
        ? "Gym strength workout — mainly free weights and dumbbells."
        : data.gear === "homeplus"
          ? "Home workout using dumbbells and resistance bands."
          : "Bodyweight workout — no equipment needed."}</p>
      <p>Level: <strong>${data.level}</strong></p>
      <p>Choose a weight that lets you complete every repetition with good control. Stop if you feel pain.</p>
    `;

    panel.querySelector("#bw-back").onclick = showHome;

    selectedExercises.forEach(exerciseIndex => {
      const ex = exercises[exerciseIndex];
      if (!ex) return;

      const card = document.createElement("div");
      card.className = "exercise";

      const title = document.createElement("h3");
      title.textContent = ex.name;

      const reps = document.createElement("strong");
      reps.textContent = ex.reps[level.index];

      const how = document.createElement("p");
      how.textContent = "How to do it: " + ex.how;

      const easier = document.createElement("p");
      easier.textContent = "Easier option: " + ex.easy;

      const harder = document.createElement("p");
      harder.textContent = "Progression: " + ex.hard;

      const video = document.createElement("a");
      video.href =
        "https://www.youtube.com/results?search_query=" +
        encodeURIComponent(ex.name + " exercise demonstration proper form");
      video.target = "_blank";
      video.rel = "noopener noreferrer";
      video.textContent = "▶ Watch exercise demonstration";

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

      card.append(
        title, reps, how, easier, harder, video,
        document.createElement("br"), rest
      );

      panel.appendChild(card);
    });

    const finish = document.createElement("button");
    finish.textContent = "✓ Complete workout";

    finish.onclick = () => {
      if (!data.done.includes(day)) {
        data.done.push(day);
        data.completed = (data.completed || 0) + 1;
      }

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
})();

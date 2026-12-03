
/* BLOOMZY MOVE — CLEAN 14-DAY WORKOUT PLAN */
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

  const workouts = {
    "Leg Day": [0, 1, 2, 8, 11],
    "Arm Day": [3, 6, 10, 4, 7],
    "Full Body": [0, 2, 3, 5, 6, 8, 9]
  };

  const storageKey = "bloomzySmartWorkouts";
  let data = {};

  try {
    data = JSON.parse(localStorage.getItem(storageKey) || "{}");
  } catch (e) {
    data = {};
  }

  data.level = data.level || "Beginner";
  data.gear = data.gear || "home";
  data.done = data.done || [];

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(data));
    } catch (e) {}
  }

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

    #bloomzy-workout-panel[hidden] {
      display: none;
    }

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

    #bloomzy-workout-panel .exercise {
      background: #f5f0fa;
      padding: 15px;
      border-radius: 14px;
      margin: 12px 0;
    }

    #bloomzy-workout-panel p {
      line-height: 1.55;
    }

    #bloomzy-workout-panel a {
      display: inline-block;
      color: #67438e;
      font-weight: bold;
      margin: 8px 0;
    }

    #bloomzy-workout-panel h2 {
      color: #7655a5;
    }
  `;

  document.head.appendChild(style);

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

    const level = levels[data.level] ? data.level : "Beginner";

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

      <h3>Choose equipment</h3>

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
        Gym
      </button>

      <h3>Your 14-day plan</h3>
      <p>Workout days with recovery days between sessions.</p>
      <div id="bw-plan"></div>

      <p><strong>Completed workouts: ${data.completed || 0}</strong></p>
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

      const status = document.createElement("p");

      if (workout === "Rest Day") {
        status.textContent = "Rest and recover 🌿";
        item.append(title, status);
      } else {
        status.textContent = completed
          ? "✓ Completed"
          : "Ready to start";

        const start = document.createElement("button");
        start.textContent = completed ? "View workout" : "Start workout";
        start.onclick = () => showWorkout(day);

        item.append(title, status, start);
      }

      plan.appendChild(item);
    });
  }

  function showWorkout(day) {
    stopTimers();

    const level = levels[data.level] ? data.level : "Beginner";
    const dayType = schedule[day - 1];
    const selectedExercises = workouts[dayType];

    if (!selectedExercises) {
      showHome();
      return;
    }

    panel.innerHTML = `
      <button id="bw-back">← Back to plan</button>
      <h2>Day ${day} — ${dayType}</h2>
      <p>${level} level · ${data.gear === "home"
        ? "Home workout"
        : data.gear === "homeplus"
        ? "Home Plus"
        : "Gym"}</p>
      <p>Warm up gently before starting. Take breaks when needed.</p>
    `;

    panel.querySelector("#bw-back").onclick = showHome;

    selectedExercises.forEach(exerciseIndex => {
      const ex = exercises[exerciseIndex];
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
        title,
        reps,
        how,
        easier,
        harder,
        video,
        document.createElement("br"),
        rest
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


/* BLOOMZY MOVE — COMPLETE SMART WORKOUT SYSTEM */
(function () {
  "use strict";

  const KEY = "bloomzySmartWorkouts";
  const old = document.getElementById("bloomzy-workout-button");
  const oldPanel = document.getElementById("bloomzy-workout-panel");
  const oldStyle = document.getElementById("bloomzy-workout-style");
  if (old) old.remove();
  if (oldPanel) oldPanel.remove();
  if (oldStyle) oldStyle.remove();

  const schedule = [
    "Leg Day", "Rest Day", "Arm Day", "Rest Day",
    "Leg Day", "Rest Day", "Arm Day", "Rest Day",
    "Leg Day", "Rest Day", "Arm Day", "Rest Day",
    "Full Body", "Rest Day"
  ];

  const levels = {
    Beginner: 0,
    Intermediate: 1,
    Advanced: 2
  };

  const make = (name, reps, how, easy, hard) => ({
    name, reps, how, easy, hard
  });

  const exercises = {
    home: {
      "Leg Day": [
        make("Squats", ["2 × 10", "3 × 12", "3 × 15"],
          "Stand with feet shoulder-width apart. Push hips back, bend knees and stand up with control.",
          "Sit down and stand up from a sturdy chair.",
          "Pause briefly at the bottom."),
        make("Reverse lunges", ["2 × 8 each leg", "3 × 10 each leg", "3 × 12 each leg"],
          "Step backwards, bend both knees comfortably and push through your front foot to stand.",
          "Hold a wall for balance or do smaller steps.",
          "Slow down each repetition."),
        make("Glute bridges", ["2 × 12", "3 × 15", "3 × 20"],
          "Lie on your back with knees bent. Lift hips and squeeze your glutes.",
          "Lift your hips halfway.",
          "Try single-leg bridges if comfortable."),
        make("Step-ups", ["2 × 8 each leg", "3 × 10 each leg", "3 × 12 each leg"],
          "Use a stable low step. Place your whole foot on it and step up carefully.",
          "Use a lower step or hold support.",
          "Slowly increase repetitions."),
        make("Calf raises", ["2 × 12", "3 × 15", "3 × 20"],
          "Stand tall, rise onto your toes, pause and lower slowly.",
          "Hold a wall or chair for balance.",
          "Pause longer at the top.")
      ],
      "Arm Day": [
        make("Wall push-ups", ["2 × 10", "3 × 12", "3 × 15"],
          "Place hands on a wall at chest height. Bend elbows and push away.",
          "Stand closer to the wall.",
          "Use a sturdy lower surface."),
        make("Arm circles", ["2 × 20 seconds", "3 × 30 seconds", "3 × 45 seconds"],
          "Extend arms sideways and make small controlled circles.",
          "Make smaller circles.",
          "Gradually make the circles larger."),
        make("Bird dogs", ["2 × 8 each side", "3 × 10 each side", "3 × 12 each side"],
          "On hands and knees, extend opposite arm and leg while keeping your back steady.",
          "Move one limb at a time.",
          "Pause for three seconds."),
        make("Plank", ["2 × 15 seconds", "3 × 20 seconds", "3 × 35 seconds"],
          "Rest on forearms and toes or knees. Keep your body straight.",
          "Plank on your knees.",
          "Hold for longer with good form."),
        make("Dead bugs", ["2 × 8 each side", "3 × 10 each side", "3 × 12 each side"],
          "Lie on your back. Lower opposite arm and leg while keeping your back steady.",
          "Move one limb at a time.",
          "Extend your legs further.")
      ],
      "Full Body": [
        make("Squats", ["2 × 10", "3 × 12", "3 × 15"],
          "Bend your knees and hips, then stand up with control.",
          "Use a chair for support.",
          "Pause at the bottom."),
        make("Glute bridges", ["2 × 12", "3 × 15", "3 × 20"],
          "Lie on your back and lift your hips.",
          "Lift halfway.",
          "Try single-leg bridges."),
        make("Wall push-ups", ["2 × 10", "3 × 12", "3 × 15"],
          "Push your body away from a wall.",
          "Stand closer to the wall.",
          "Use a lower sturdy surface."),
        make("Marching", ["2 × 30 seconds", "3 × 45 seconds", "3 × 60 seconds"],
          "March on the spot, lifting your knees comfortably.",
          "March slowly.",
          "Increase your pace."),
        make("Bird dogs", ["2 × 8 each side", "3 × 10 each side", "3 × 12 each side"],
          "Extend opposite arm and leg from hands and knees.",
          "Move one limb at a time.",
          "Pause for three seconds.")
      ]
    },

    homeplus: {
      "Leg Day": [
        make("Dumbbell goblet squats", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold one dumbbell close to your chest and squat with control.",
          "No equipment: do regular bodyweight squats.",
          "Increase weight gradually."),
        make("Dumbbell Romanian deadlifts", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold dumbbells in front of thighs. Push hips backwards with a straight back, then stand.",
          "No equipment: practise the same hip-hinge movement without weights.",
          "Increase weight only when your form is comfortable."),
        make("Weighted glute bridges", ["2 × 12", "3 × 15", "3 × 20"],
          "Place a securely held light dumbbell across your hips and lift.",
          "No equipment: do regular glute bridges.",
          "Increase weight gradually."),
        make("Resistance band side walks", ["2 × 10 steps", "3 × 12 steps", "3 × 15 steps"],
          "Place a band around your legs and take controlled sideways steps.",
          "No equipment: do side steps without a band.",
          "Use a stronger band."),
        make("Calf raises", ["2 × 12", "3 × 15", "3 × 20"],
          "Rise onto your toes and lower slowly.",
          "No equipment needed; hold a chair for balance.",
          "Hold a water bottle in each hand.")
      ],
      "Arm Day": [
        make("Dumbbell shoulder press", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold weights at shoulder height and press upwards without arching your back.",
          "No equipment: do controlled arm raises without weights.",
          "Increase weight gradually."),
        make("Dumbbell bicep curls", ["2 × 10", "3 × 12", "3 × 15"],
          "Keep elbows close to your body and curl weights towards shoulders.",
          "No equipment: use water bottles or do slow arm curls without weight.",
          "Increase weight gradually."),
        make("Overhead tricep extensions", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold one light weight overhead. Bend elbows and straighten again.",
          "No equipment: do slow tricep extensions without weight.",
          "Increase weight gradually."),
        make("Resistance band pull-aparts", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold a band in front of your chest and pull hands apart.",
          "No equipment: squeeze shoulder blades together.",
          "Use a stronger band."),
        make("Wall push-ups", ["2 × 10", "3 × 12", "3 × 15"],
          "Push away from a wall with controlled movement.",
          "Stand closer to the wall.",
          "Use a sturdy lower surface.")
      ],
      "Full Body": [
        make("Dumbbell goblet squats", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold one dumbbell close to your chest and squat.",
          "No equipment: bodyweight squats.",
          "Increase weight gradually."),
        make("Dumbbell Romanian deadlifts", ["2 × 10", "3 × 12", "3 × 15"],
          "Push hips backwards while holding weights, then stand.",
          "No equipment: practise the hip hinge without weights.",
          "Increase weight gradually."),
        make("Dumbbell shoulder press", ["2 × 10", "3 × 12", "3 × 15"],
          "Press weights overhead with control.",
          "No equipment: controlled arm raises.",
          "Increase weight gradually."),
        make("Dumbbell bicep curls", ["2 × 10", "3 × 12", "3 × 15"],
          "Curl weights towards your shoulders.",
          "No equipment: use water bottles or no weight.",
          "Increase weight gradually."),
        make("Glute bridges", ["2 × 12", "3 × 15", "3 × 20"],
          "Lie down and lift your hips.",
          "Lift halfway.",
          "Add a light weight only if comfortable.")
      ]
    },

    gym: {
      "Leg Day": [
        make("Dumbbell goblet squats", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold a dumbbell at your chest and squat with control.",
          "Use bodyweight or a lighter dumbbell.",
          "Increase weight gradually."),
        make("Dumbbell Romanian deadlifts", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold dumbbells in front of your thighs. Push hips backwards and stand.",
          "Use lighter weights and a smaller movement.",
          "Increase weight while maintaining good form."),
        make("Dumbbell split squats", ["2 × 8 each leg", "3 × 10 each leg", "3 × 12 each leg"],
          "Stand in a split stance and lower your back knee towards the floor.",
          "Hold a support and use no weights.",
          "Hold dumbbells at your sides."),
        make("Dumbbell hip thrusts", ["2 × 10", "3 × 12", "3 × 15"],
          "Rest upper back on a stable bench and lift hips with a securely positioned weight.",
          "Do glute bridges on the floor.",
          "Increase weight gradually."),
        make("Standing dumbbell calf raises", ["2 × 12", "3 × 15", "3 × 20"],
          "Rise onto your toes while holding dumbbells.",
          "Use no weights and hold a support.",
          "Increase weight gradually.")
      ],
      "Arm Day": [
        make("Dumbbell chest press", ["2 × 10", "3 × 12", "3 × 15"],
          "Lie on a bench, lower dumbbells with control and press upwards.",
          "Use lighter dumbbells.",
          "Increase weight gradually."),
        make("One-arm dumbbell rows", ["2 × 10 each side", "3 × 12 each side", "3 × 15 each side"],
          "Support one hand on a bench and pull the dumbbell towards your hip.",
          "Use a lighter dumbbell.",
          "Increase weight gradually."),
        make("Dumbbell lateral raises", ["2 × 10", "3 × 12", "3 × 15"],
          "Raise light dumbbells outwards to shoulder height.",
          "Use very light weights or no weights.",
          "Increase weight slightly with control."),
        make("Hammer curls", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold dumbbells with palms facing each other and curl towards shoulders.",
          "Use lighter dumbbells.",
          "Increase weight gradually."),
        make("Dumbbell tricep extensions", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold one dumbbell overhead, bend elbows and extend again.",
          "Use a lighter weight.",
          "Increase weight gradually.")
      ],
      "Full Body": [
        make("Dumbbell goblet squats", ["2 × 10", "3 × 12", "3 × 15"],
          "Hold a dumbbell close to your chest and squat.",
          "Use bodyweight or a lighter dumbbell.",
          "Increase weight gradually."),
        make("Dumbbell Romanian deadlifts", ["2 × 10", "3 × 12", "3 × 15"],
          "Push hips backwards while holding dumbbells, then stand.",
          "Use lighter weights.",
          "Increase weight gradually."),
        make("Dumbbell chest press", ["2 × 10", "3 × 12", "3 × 15"],
          "Lie on a bench and press dumbbells upwards.",
          "Use lighter dumbbells.",
          "Increase weight gradually."),
        make("One-arm dumbbell rows", ["2 × 10 each side", "3 × 12 each side", "3 × 15 each side"],
          "Pull a dumbbell towards your hip while supporting yourself on a bench.",
          "Use a lighter dumbbell.",
          "Increase weight gradually."),
        make("Farmer carries", ["2 × 20 seconds", "3 × 30 seconds", "3 × 45 seconds"],
          "Hold dumbbells at your sides and walk tall with your core braced.",
          "Use lighter dumbbells.",
          "Walk for longer or increase weight.")
      ]
    }
  };

  let data = {};
  try {
    data = JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch (e) {}

  const todayKey = () => {
    const d = new Date();
    return d.getFullYear() + "-" +
      String(d.getMonth() + 1).padStart(2, "0") + "-" +
      String(d.getDate()).padStart(2, "0");
  };

  if (!data.cycleStart) data.cycleStart = todayKey();
  if (!levels[data.level]) data.level = "Beginner";
  if (!["home", "homeplus", "gym"].includes(data.gear)) data.gear = "home";
  if (!data.done || typeof data.done !== "object") data.done = {};
  if (!data.weights || typeof data.weights !== "object") data.weights = {};
  if (!data.goodSessions || typeof data.goodSessions !== "object") data.goodSessions = {};
  if (!data.steps || typeof data.steps !== "object") data.steps = {};
  if (!Number.isFinite(data.stepGoal)) data.stepGoal = 8000;

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function getCycleDay() {
    const start = new Date(data.cycleStart + "T12:00:00");
    const now = new Date(todayKey() + "T12:00:00");
    const days = Math.floor((now - start) / 86400000);
    return ((days % 14) + 14) % 14 + 1;
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;",
      '"': "&quot;", "'": "&#39;"
    })[c]);
  }

  const style = document.createElement("style");
  style.id = "bloomzy-workout-style";
  style.textContent = `
    #bloomzy-workout-button {
      display:block; margin:16px auto; width:calc(100% - 24px);
      max-width:420px; padding:15px; border:0; border-radius:18px;
      background:#7655a5; color:white; font-size:16px;
      font-weight:bold; cursor:pointer;
    }
    #bloomzy-workout-panel {
      position:fixed; inset:3%; z-index:999999; background:#fff;
      color:#292333; border-radius:20px; padding:20px;
      overflow:auto; box-shadow:0 5px 35px #0005;
      font-family:Arial,sans-serif;
    }
    #bloomzy-workout-panel[hidden]{display:none}
    #bloomzy-workout-panel button {
      background:#7655a5; color:white; border:0; border-radius:12px;
      padding:11px 14px; margin:5px 3px; cursor:pointer;
    }
    #bloomzy-workout-panel button.selected{background:#43285f}
    #bloomzy-workout-panel button:disabled{opacity:.6}
    #bloomzy-workout-panel .exercise {
      background:#f5f0fa; padding:15px; border-radius:14px; margin:12px 0;
    }
    #bloomzy-workout-panel h2{color:#7655a5}
    #bloomzy-workout-panel p{line-height:1.55}
    #bloomzy-workout-panel input {
      padding:10px; border:1px solid #cbbbdc; border-radius:9px;
      max-width:120px; margin:5px;
    }
    #bloomzy-workout-panel a{color:#67438e;font-weight:bold}
    #bloomzy-workout-panel .exercise-photo {
      display:block; width:100%; max-width:420px; max-height:220px;
      object-fit:cover; border-radius:12px; margin:10px 0;
    }
    #bloomzy-workout-panel .progress-track {
      height:13px;background:#e8e0ef;border-radius:20px;overflow:hidden;
    }
    #bloomzy-workout-panel .progress-fill {
      height:100%;background:#7655a5;border-radius:20px;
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
    const heading = headings.find(el =>
      el.textContent.trim().toUpperCase() === "MOVE"
    );
    return heading
      ? heading.closest("section,article") || heading.parentElement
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

  function addSteps(container) {
    const count = Number(data.steps[todayKey()] || 0);
    const percent = Math.min(100, Math.round(count / data.stepGoal * 100));
    const box = document.createElement("div");
    box.className = "exercise";
    box.innerHTML = `
      <h3>🚶 Your daily steps</h3>
      <p>Today's goal: <strong>${data.stepGoal.toLocaleString()} steps</strong></p>
      <p>Steps completed: <strong>${count.toLocaleString()}</strong></p>
      <div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div>
      <p>${percent}% of your daily goal</p>
      <label>Enter today's steps:
        <input id="bw-steps" type="number" min="0" max="100000" value="${count}">
      </label>
      <button id="bw-save-steps">Save steps</button>
      <p>Change your daily goal:</p>
      <button id="bw-goal-down">− 500</button>
      <strong>${data.stepGoal.toLocaleString()}</strong>
      <button id="bw-goal-up">+ 500</button>
    `;
    container.appendChild(box);

    box.querySelector("#bw-save-steps").onclick = () => {
      const value = Number(box.querySelector("#bw-steps").value);
      if (!Number.isFinite(value) || value < 0 || value > 100000) {
        alert("Please enter a valid step count.");
        return;
      }
      data.steps[todayKey()] = Math.floor(value);
      save();
      showHome();
    };

    box.querySelector("#bw-goal-down").onclick = () => {
      data.stepGoal = Math.max(1000, data.stepGoal - 500);
      save();
      showHome();
    };
    box.querySelector("#bw-goal-up").onclick = () => {
      data.stepGoal = Math.min(30000, data.stepGoal + 500);
      save();
      showHome();
    };
  }

  function showHome() {
    stopTimers();
    const currentDay = getCycleDay();
    const gearNames = {
      home: "Home — no equipment",
      homeplus: "Home Plus — dumbbells, bands or water bottles",
      gym: "Gym — mainly free weights and dumbbells"
    };

    panel.innerHTML = `
      <button id="bw-close">Close ✕</button>
      <h2>🌸 Bloomzy MOVE</h2>
      <p>Your repeating 14-day workout plan.</p>
      <p><strong>Today is Day ${currentDay}: ${schedule[currentDay - 1]}</strong></p>
      <h3>Choose your level</h3>
      ${Object.keys(levels).map(level =>
        `<button data-level="${level}" class="${data.level === level ? "selected" : ""}">${level}</button>`
      ).join("")}
      <h3>Choose your equipment</h3>
      <button data-gear="home" class="${data.gear === "home" ? "selected" : ""}">Home</button>
      <button data-gear="homeplus" class="${data.gear === "homeplus" ? "selected" : ""}">Home Plus</button>
      <button data-gear="gym" class="${data.gear === "gym" ? "selected" : ""}">Gym</button>
      <p><strong>Selected:</strong> ${gearNames[data.gear]}</p>
      <h3>Your 14-day plan</h3>
      <div id="bw-plan"></div>
      <p><strong>Completed workouts this cycle:</strong> ${Object.values(data.done).filter(Boolean).length}</p>
      <p><small>The cycle moves forward automatically each day. It repeats after Day 14.</small></p>
      <div id="bw-steps-area"></div>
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
      item.className = "exercise";
      const isRest = workout === "Rest Day";
      const completed = !!data.done[data.cycleStart + "-day-" + day];

      item.innerHTML = `
        <strong>Day ${day} — ${workout}</strong>
        <p>${isRest
          ? "🌿 Rest and recover. Your muscles repair and rebuild during recovery."
          : completed ? "✓ Workout completed" : "Ready when you are!"}</p>
      `;

      if (isRest) {
        item.innerHTML += `
          <p>Rest is part of getting stronger. Your body uses recovery time to repair muscle tissue and reduce fatigue.</p>
          <p>Try a gentle walk, drink water and aim for a good night's sleep. You do not need to do a hard workout today.</p>
        `;
      } else {
        const start = document.createElement("button");
        start.textContent = completed ? "View workout" : "Start workout";
        start.onclick = () => showWorkout(day);
        item.appendChild(start);
      }
      plan.appendChild(item);
    });

    addSteps(panel.querySelector("#bw-steps-area"));
  }

  function loadExercisePhoto(name, image, fallback) {
    const query = encodeURIComponent(name + " exercise fitness demonstration");
    const url = "https://commons.wikimedia.org/w/api.php?action=query" +
      "&generator=search&gsrsearch=" + query +
      "&gsrnamespace=6&gsrlimit=1&prop=imageinfo&iiprop=url&iiurlwidth=700" +
      "&format=json&origin=*";

    fetch(url)
      .then(response => response.json())
      .then(result => {
        const pages = result.query && result.query.pages
          ? Object.values(result.query.pages) : [];
        const info = pages[0] && pages[0].imageinfo && pages[0].imageinfo[0];
        if (info && (info.thumburl || info.url)) {
          image.src = info.thumburl || info.url;
          image.hidden = false;
          fallback.hidden = true;
        } else {
          fallback.hidden = false;
        }
      })
      .catch(() => {
        fallback.hidden = false;
      });
  }

  function showWorkout(day) {
    stopTimers();
    const workout = schedule[day - 1];
    if (!workout || workout === "Rest Day") {
      showHome();
      return;
    }

    const list = exercises[data.gear][workout];
    const levelIndex = levels[data.level];

    panel.innerHTML = `
      <button id="bw-back">← Back to plan</button>
      <h2>🌸 Day ${day} — ${workout}</h2>
      <p>${data.gear === "home"
        ? "Bodyweight workout — no equipment needed."
        : data.gear === "homeplus"
          ? "Use dumbbells, bands or water bottles. Every exercise has a no-equipment alternative."
          : "Gym strength workout using mainly free weights and dumbbells."}</p>
      <p>Level: <strong>${data.level}</strong></p>
      <p>Choose a manageable weight and focus on good form. Stop if you feel pain.</p>
      <div id="bw-exercises"></div>
    `;

    panel.querySelector("#bw-back").onclick = showHome;
    const area = panel.querySelector("#bw-exercises");

    list.forEach(ex => {
      const card = document.createElement("div");
      card.className = "exercise";
      const previous = data.weights[ex.name];
      const savedWeight = previous && Number.isFinite(previous.weight)
        ? previous.weight : "";

      card.innerHTML = `
        <h3>${escapeHTML(ex.name)}</h3>
        <img class="exercise-photo" alt="${escapeHTML(ex.name)} demonstration photo" hidden>
        <p class="photo-fallback" hidden>Photo unavailable right now. Use the instructions below.</p>
        <p><strong>${ex.reps[levelIndex]}</strong></p>
        <p><strong>How to do it:</strong> ${escapeHTML(ex.how)}</p>
        <p><strong>Easier option:</strong> ${escapeHTML(ex.easy)}</p>
        <p><strong>Progression:</strong> ${escapeHTML(ex.hard)}</p>
        <p><a target="_blank" rel="noopener noreferrer"
          href="https://www.youtube.com/results?search_query=${encodeURIComponent(ex.name + " exercise proper form")}">
          ▶ Watch exercise demonstration</a></p>
        ${data.gear === "home" ? "" : `
          <label>Weight used (kg):
            <input class="bw-weight" type="number" min="0" max="500" step="0.5"
              value="${savedWeight}" placeholder="e.g. 2">
          </label>
          <p class="bw-previous">${savedWeight !== "" ? "Previous weight: " + savedWeight + " kg" : "No weight saved yet."}</p>
        `}
        <label><input class="bw-good" type="checkbox">
          I completed the reps with good form and no pain.</label>
        <button class="bw-rest">Start 60-second rest</button>
      `;

      const image = card.querySelector(".exercise-photo");
      const fallback = card.querySelector(".photo-fallback");
      loadExercisePhoto(ex.name, image, fallback);

      card.querySelector(".bw-rest").onclick = event => {
        const rest = event.currentTarget;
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

      area.appendChild(card);
    });

    const finish = document.createElement("button");
    finish.textContent = "✓ Complete workout";
    finish.onclick = () => {
      const cards = [...area.querySelectorAll(".exercise")];
      cards.forEach((card, index) => {
        const ex = list[index];
        const good = card.querySelector(".bw-good").checked;
        const weightInput = card.querySelector(".bw-weight");

        if (weightInput && weightInput.value !== "") {
          const weight = Number(weightInput.value);
          if (Number.isFinite(weight) && weight >= 0 && weight <= 500) {
            const previous = data.weights[ex.name] || { weight: 0, goodCount: 0 };
            const sameOrHigher = weight >= previous.weight;
            const goodCount = good && sameOrHigher ? (previous.goodCount || 0) + 1 : 0;
            data.weights[ex.name] = { weight, goodCount };

            if (goodCount >= 2 && weight > 0) {
              data.weights[ex.name].suggestion =
                "You've completed two good sessions. Consider a small increase of 0.5 kg if it still feels controlled.";
            } else {
              data.weights[ex.name].suggestion = "";
            }
          }
        } else if (good) {
          const previous = data.goodSessions[ex.name] || 0;
          data.goodSessions[ex.name] = previous + 1;
        }
      });

      data.done[data.cycleStart + "-day-" + day] = true;
      save();
      stopTimers();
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

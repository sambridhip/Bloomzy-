
/* BLOOMZY MOVE — CLEAN WORKOUT PLANNER */
(() => {
  "use strict";

  const STORE = "bloomzyMoveComplete_v2";

  const plan = [
    ["Leg Day", ["Glute Bridges", "Squats", "Reverse Lunges", "Calf Raises"]],
    ["Rest Day", []],
    ["Arm Day", ["Push-Ups", "Shoulder Press", "Bicep Curls", "Tricep Dips"]],
    ["Rest Day", []],
    ["Leg Day", ["Glute Bridges", "Romanian Deadlifts", "Step-Ups", "Squats"]],
    ["Rest Day", []],
    ["Arm Day", ["Push-Ups", "Dumbbell Rows", "Lateral Raises", "Tricep Extensions"]],
    ["Rest Day", []],
    ["Leg Day", ["Glute Bridges", "Sumo Squats", "Reverse Lunges", "Donkey Kicks"]],
    ["Rest Day", []],
    ["Arm Day", ["Shoulder Press", "Bicep Curls", "Tricep Dips", "Dumbbell Rows"]],
    ["Rest Day", []],
    ["Full Body", ["Squats", "Glute Bridges", "Push-Ups", "Dumbbell Rows", "Plank"]],
    ["Rest Day", []]
  ];

  const exercises = {
    "Glute Bridges": ["Lie on your back with knees bent. Lift your hips and lower slowly.", "3 × 15", "Bodyweight glute bridge", "Dumbbell, band or bottle glute bridge", "Weighted hip thrust"],
    "Squats": ["Stand with feet shoulder-width apart. Bend your knees and hips, then stand tall.", "3 × 12", "Bodyweight squat", "Goblet squat with dumbbell or bottle", "Dumbbell squat"],
    "Reverse Lunges": ["Step one foot backwards, bend both knees comfortably and return to standing. Change legs.", "3 × 10 each leg", "Bodyweight lunges", "Light dumbbells or bottles", "Dumbbell reverse lunge"],
    "Calf Raises": ["Rise onto the balls of your feet, pause and lower slowly.", "3 × 15", "Bodyweight calf raises", "Light dumbbells or bottles", "Standing dumbbell calf raise"],
    "Romanian Deadlifts": ["Push your hips backwards with a neutral back, then stand tall.", "3 × 12", "Practice hip hinges without weight", "Dumbbells or bottles", "Dumbbell Romanian deadlift"],
    "Step-Ups": ["Step onto a stable low step, stand up and step down carefully.", "3 × 10 each leg", "Bodyweight step-ups", "Light dumbbells or bottles", "Dumbbell step-up"],
    "Sumo Squats": ["Stand with feet wide and toes slightly out. Bend your knees and stand again.", "3 × 12", "Bodyweight sumo squat", "Hold a dumbbell or bottle", "Dumbbell sumo squat"],
    "Donkey Kicks": ["On hands and knees, lift one bent leg behind you without arching your back.", "3 × 12 each leg", "Bodyweight donkey kicks", "Resistance-band donkey kicks", "Cable kickbacks"],
    "Push-Ups": ["Keep your body straight and lower your chest with control. Use your knees or a wall if needed.", "3 × 8–12", "Wall or knee push-ups", "Wall or floor push-ups", "Floor push-ups"],
    "Shoulder Press": ["Hold weights near your shoulders. Press upwards and lower slowly.", "3 × 10–12", "Unweighted shoulder presses", "Dumbbells, bands or bottles", "Dumbbell shoulder press"],
    "Bicep Curls": ["Keep elbows by your sides. Lift weights by bending your elbows, then lower slowly.", "3 × 10–12", "Self-resisted curls", "Dumbbells, bands or bottles", "Dumbbell biceps curl"],
    "Tricep Dips": ["Use a stable support only if comfortable. Bend elbows gently and press back up.", "2 × 8–10", "Close-grip wall push-ups", "Wall push-ups or supported dips", "Close-grip push-ups"],
    "Dumbbell Rows": ["Hinge forward with a neutral back. Pull your elbows towards your hips.", "3 × 10–12", "Prone reverse arm raises", "Dumbbells or resistance bands", "One-arm dumbbell row"],
    "Lateral Raises": ["Raise light weights out to the sides, then lower slowly.", "3 × 12", "Unweighted lateral raises", "Light dumbbells or bottles", "Dumbbell lateral raise"],
    "Tricep Extensions": ["Hold a light weight overhead. Bend and straighten your elbows carefully.", "3 × 10–12", "Close-grip wall push-ups", "Dumbbell or band extensions", "Dumbbell triceps extension"],
    "Plank": ["Keep your body straight, brace your middle and breathe normally. Knees are fine.", "3 × 20–30 seconds", "Knee plank", "Knee or forearm plank", "Forearm plank"]
  };

  function today() {
    const d = new Date();
    return d.getFullYear() + "-" +
      String(d.getMonth() + 1).padStart(2, "0") + "-" +
      String(d.getDate()).padStart(2, "0");
  }

  const defaults = {
    start: today(),
    equipment: "home",
    level: "Beginner",
    weights: {},
    steps: {},
    goal: 8000,
    completed: {},
    history: {}
  };

  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(STORE) || "{}");
  } catch (error) {}

  const state = {
    ...defaults,
    ...saved,
    weights: saved.weights || {},
    steps: saved.steps || {},
    completed: saved.completed || {},
    history: saved.history || {}
  };

  let selectedDay = null;
  let timer = null;

  function save() {
    try {
      localStorage.setItem(STORE, JSON.stringify(state));
    } catch (error) {
      console.warn("Could not save workout data", error);
    }
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[character]));
  }

  function cycleDay() {
    const start = new Date(state.start + "T12:00:00");
    const now = new Date(today() + "T12:00:00");
    const days = Math.floor((now - start) / 86400000);
    return ((days % 14) + 14) % 14;
  }

  function getMove() {
    return document.getElementById("move");
  }

  function setup() {
    const move = getMove();
    if (!move) return false;

    if (document.getElementById("bloomzy-smart-launcher")) return true;

    const button = document.createElement("button");
    button.id = "bloomzy-smart-launcher";
    button.type = "button";
    button.textContent = "🌸 Open Smart Workouts";
    button.style.cssText = "width:100%;margin:12px 0;padding:15px;background:#8956b5;color:white;border:0;border-radius:14px;font-weight:bold;font-size:16px;cursor:pointer;";

    const app = document.createElement("div");
    app.id = "bloomzy-smart-app";
    app.hidden = true;

    move.appendChild(button);
    move.appendChild(app);

    button.addEventListener("click", () => {
      app.hidden = !app.hidden;
      button.textContent = app.hidden ? "🌸 Open Smart Workouts" : "✕ Close Smart Workouts";
      if (!app.hidden) render();
    });

    return true;
  }

  function exerciseCard(name) {
    const data = exercises[name];
    const weight = state.weights[name] ?? "";
    const option = state.equipment === "gym" ? data[4] :
      state.equipment === "plus" ? data[3] : data[2];

    return `
      <article style="padding:14px;border:1px solid #f0e5f2;border-radius:15px;margin:12px 0;background:#fff;">
        <h3 style="color:#8956b5;">${escapeHTML(name)}</h3>
        <div style="height:110px;border-radius:12px;background:#fce8f2;display:grid;place-items:center;font-size:40px;">🌸</div>
        <p>${escapeHTML(data[0])}</p>
        <p><strong>${escapeHTML(data[1])}</strong></p>
        <p><strong>Your equipment:</strong> ${escapeHTML(option)}</p>
        <label>Weight used (kg)
          <input type="number" min="0" step="0.5" data-weight="${escapeHTML(name)}" value="${weight}" style="display:block;width:100%;padding:10px;margin-top:5px;border:1px solid #eadcf0;border-radius:10px;">
        </label>
        <p data-note="${escapeHTML(name)}">${weight ? "Saved weight: " + weight + " kg" : "No weight saved yet."}</p>
        <label><input type="checkbox" data-form="${escapeHTML(name)}"> Completed all reps with good form</label>
        <p data-tip="${escapeHTML(name)}">Increase weight only when all reps feel controlled and comfortable.</p>
        <a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(name + " exercise demonstration")}">Watch exercise demonstration</a>
      </article>`;
  }

  function renderWeightHistory() {
    const entries = Object.entries(state.history).filter(([, records]) => Array.isArray(records) && records.length);

    if (!entries.length) {
      return `<div style="padding:16px;background:#fff;border-radius:16px;margin:12px 0;"><h3>📈 My Weight Progress</h3><p>Your exercise history will appear here as you record workouts.</p></div>`;
    }

    return `
      <div style="padding:16px;background:#fff;border-radius:16px;margin:12px 0;">
        <h3>📈 My Weight Progress</h3>
        ${entries.map(([name, records]) => `
          <div style="padding:12px;margin:10px 0;background:#fce8f2;border-radius:12px;">
            <strong>${escapeHTML(name)}</strong>
            ${[...records].sort((a,b) => String(b.date).localeCompare(String(a.date))).slice(0,5).map(record => `
              <p>${escapeHTML(record.date)} — ${Number(record.weight)} kg ${record.goodForm ? "✓ Good form" : ""}</p>
            `).join("")}
          </div>`).join("")}
      </div>`;
  }

  function saveExerciseHistory(name, goodForm) {
    const weight = Number(state.weights[name] || 0);
    if (!weight) return;

    if (!Array.isArray(state.history[name])) state.history[name] = [];

    const record = { date: today(), weight, goodForm: Boolean(goodForm) };
    const records = state.history[name];
    const index = records.findIndex(item => item.date === record.date);

    if (index >= 0) records[index] = record;
    else records.push(record);

    save();
  }

  function startTimer() {
    if (timer) clearInterval(timer);
    let remaining = 60;
    const clock = document.getElementById("bm-clock");
    if (!clock) return;

    clock.textContent = "60 seconds";
    timer = setInterval(() => {
      remaining--;
      if (!clock.isConnected) {
        clearInterval(timer);
        timer = null;
        return;
      }
      clock.textContent = remaining > 0 ? remaining + " seconds" : "Rest finished! 🌸";
      if (remaining <= 0) {
        clearInterval(timer);
        timer = null;
      }
    }, 1000);
  }
async function loadPhotos(app) {
  const boxes = app.querySelectorAll("[data-photo]");
  if (!boxes.length) return;

  try {
    const response = await fetch(
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json"
    );

    if (!response.ok) throw new Error("Photo library unavailable");

    const database = await response.json();

    const aliases = {
      "Glute Bridges": "glute bridge",
      "Squats": "bodyweight squat",
      "Reverse Lunges": "reverse lunge",
      "Calf Raises": "calf raise",
      "Romanian Deadlifts": "romanian deadlift",
      "Step-Ups": "step up",
      "Sumo Squats": "sumo squat",
      "Donkey Kicks": "donkey kick",
      "Push-Ups": "push up",
      "Shoulder Press": "shoulder press",
      "Bicep Curls": "biceps curl",
      "Tricep Dips": "bench dip",
      "Dumbbell Rows": "dumbbell row",
      "Lateral Raises": "lateral raise",
      "Tricep Extensions": "triceps extension",
      "Plank": "plank"
    };

    const normalize = value =>
      value.toLowerCase().replace(/[^a-z0-9]/g, "");

    boxes.forEach(box => {
      const search = normalize(aliases[box.dataset.photo] || box.dataset.photo);

      const match = database.find(item =>
        normalize(item.name) === search
      ) || database.find(item =>
        normalize(item.name).includes(search)
      );

      if (!match || !match.images || !match.images.length) {
        box.textContent = "Photo unavailable — see exercise demonstration.";
        return;
      }

      const img = document.createElement("img");
      img.src = "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/" + match.images[0];
      img.alt = box.dataset.photo;
      img.loading = "lazy";
      img.style.cssText = "width:100%;height:150px;object-fit:contain;border-radius:12px;";

      img.onerror = () => {
        box.textContent = "Photo unavailable — see exercise demonstration.";
      };

      box.replaceWith(img);
    });

  } catch (error) {
    boxes.forEach(box => {
      box.textContent = "Photos could not load. Exercise instructions are available below.";
    });
  }
}
  function render() {
    const app = document.getElementById("bloomzy-smart-app");
    if (!app) return;

    if (timer) {
      clearInterval(timer);
      timer = null;
    }

    const day = selectedDay === null ? cycleDay() : selectedDay;
    const [type, names] = plan[day];
    const steps = Number(state.steps[today()] || 0);
    const percent = Math.min(100, Math.round(steps / state.goal * 100));

    app.innerHTML = `
      <div style="border-radius:18px;padding:16px;margin:12px 0;background:#fff;">
        <h3>🌷 Your 14-day workout plan</h3>
        <p>Choose a day to see its workout.</p>
        <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;">
          ${plan.map((item,index) => `
            <button type="button" data-day="${index}" style="padding:10px 3px;background:${index === day ? "#fce8f2" : "#f0e8fa"};color:#8956b5;border-radius:10px;font-size:12px;">
              Day ${index + 1}<br>${item[0]}
            </button>`).join("")}
        </div>
      </div>

      <div style="padding:16px;border-radius:18px;background:#fff;">
        <h3>Day ${day + 1} — ${type}</h3>
        <label>Equipment
          <select id="bm-equipment">
            <option value="home" ${state.equipment === "home" ? "selected" : ""}>Home — no equipment</option>
            <option value="plus" ${state.equipment === "plus" ? "selected" : ""}>Home Plus — dumbbells, bands or bottles</option>
            <option value="gym" ${state.equipment === "gym" ? "selected" : ""}>Gym — mostly free weights</option>
          </select>
        </label>
        <br>
        <label>Fitness level
          <select id="bm-level">
            ${["Beginner","Intermediate","Advanced"].map(level => `<option value="${level}" ${state.level === level ? "selected" : ""}>${level}</option>`).join("")}
          </select>
        </label>

        ${type === "Rest Day" ? `
          <div style="padding:22px;text-align:center;background:#e8f6f0;border-radius:16px;">
            <div style="font-size:38px;">🌿</div>
            <h3>Rest and recover</h3>
            <p>Your muscles need time to repair and grow stronger.</p>
            <p>Enjoy a gentle walk, drink water, stretch comfortably and get enough sleep.</p>
            <p>No workout is scheduled today. Rest is part of your progress.</p>
          </div>
        ` : `
          ${names.map(exerciseCard).join("")}
          <div style="padding:14px;background:#f0e8fa;border-radius:14px;">
            <h3>⏱️ Rest timer</h3>
            <strong id="bm-clock">60 seconds</strong><br>
            <button type="button" id="bm-timer">Start 60-second rest</button>
          </div>
          <button type="button" id="bm-done">${state.completed[day + ":" + today()] ? "Workout completed ✓" : "Mark workout complete"}</button>
        `}
        <button type="button" id="bm-back" style="margin:8px;">Back to today's plan</button>
      </div>

      <div style="padding:16px;border-radius:18px;background:#fff;margin-top:12px;">
        <h3>👟 Daily step goal</h3>
        <p>${steps.toLocaleString()} / ${state.goal.toLocaleString()} steps (${percent}%)</p>
        <div style="height:12px;background:#f0e8fa;border-radius:20px;overflow:hidden;">
          <div style="height:100%;width:${percent}%;background:#8cac7c;"></div>
        </div>
        <label>Enter today's steps
          <input id="bm-steps" type="number" min="0" value="${steps}">
        </label>
        <br>
        <label>Daily step goal
          <select id="bm-goal">
            ${Array.from({length:59},(_,i)=>(i+2)*500).map(value => `<option value="${value}" ${value === state.goal ? "selected" : ""}>${value.toLocaleString()}</option>`).join("")}
          </select>
        </label>
      </div>
      ${renderWeightHistory()}
      <p>Your workout weights and progress are saved on this device.</p>
    `;

    app.querySelectorAll("[data-day]").forEach(button => {
      button.addEventListener("click", () => {
        selectedDay = Number(button.dataset.day);
        render()  
async function loadPhotos(app) {
  const boxes = app.querySelectorAll("[data-photo]");
  if (!boxes.length) return;

  try {
    const response = await fetch(
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json"
    );

    if (!response.ok) throw new Error("Photo library unavailable");

    const database = await response.json();

    const aliases = {
      "Glute Bridges": "glute bridge",
      "Squats": "bodyweight squat",
      "Reverse Lunges": "reverse lunge",
      "Calf Raises": "calf raise",
      "Romanian Deadlifts": "romanian deadlift",
      "Step-Ups": "step up",
      "Sumo Squats": "sumo squat",
      "Donkey Kicks": "donkey kick",
      "Push-Ups": "push up",
      "Shoulder Press": "shoulder press",
      "Bicep Curls": "biceps curl",
      "Tricep Dips": "bench dip",
      "Dumbbell Rows": "dumbbell row",
      "Lateral Raises": "lateral raise",
      "Tricep Extensions": "triceps extension",
      "Plank": "plank"
    };

    const normalize = value =>
      value.toLowerCase().replace(/[^a-z0-9]/g, "");

    boxes.forEach(box => {
      const search = normalize(
        aliases[box.dataset.photo] || box.dataset.photo
      );

      const match = database.find(item =>
        normalize(item.name) === search
      ) || database.find(item =>
        normalize(item.name).includes(search)
      );

      if (!match || !match.images || !match.images.length) {
        box.textContent = "Photo unavailable — see exercise demonstration.";
        return;
      }

      const img = document.createElement("img");
      img.src = "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/" + match.images[0];
      img.alt = box.dataset.photo;
      img.loading = "lazy";
      img.style.cssText = "width:100%;height:150px;object-fit:contain;border-radius:12px;";

      img.onerror = () => {
        box.textContent = "Photo unavailable — see exercise demonstration.";
      };

      box.replaceWith(img);
    });

  } catch (error) {
    boxes.forEach(box => {
      box.textContent = "Photos could not load. Exercise instructions are available below.";
    });
  }
}
;
      });
    });

    app.querySelector("#bm-equipment").addEventListener("change", event => {
      state.equipment = event.target.value;
      save();
      render();
    });

    app.querySelector("#bm-level").addEventListener("change", event => {
      state.level = event.target.value;
      save();
      render();
    });

    app.querySelector("#bm-back").addEventListener("click", () => {
      selectedDay = null;
      render();
    });

    app.querySelector("#bm-steps").addEventListener("change", event => {
      state.steps[today()] = Math.max(0, Number(event.target.value) || 0);
      save();
      render();
    });

    app.querySelector("#bm-goal").addEventListener("change", event => {
      state.goal = Math.max(1000, Math.min(30000, Number(event.target.value) || 8000));
      save();
      render();
    });

    app.querySelectorAll("[data-weight]").forEach(input => {
      input.addEventListener("change", () => {
        const name = input.dataset.weight;
        state.weights[name] = Math.max(0, Number(input.value) || 0);
        save();

        const note = Array.from(app.querySelectorAll("[data-note]")).find(el => el.dataset.note === name);
        if (note) note.textContent = state.weights[name] ? "Saved weight: " + state.weights[name] + " kg" : "No weight saved yet.";
      });
    });

    app.querySelectorAll("[data-form]").forEach(box => {
      box.addEventListener("change", () => {
        const name = box.dataset.form;
        const weight = Number(state.weights[name] || 0);
        const suggestion = Array.from(app.querySelectorAll("[data-tip]")).find(el => el.dataset.tip === name);
        saveExerciseHistory(name, box.checked);

        if (suggestion) {
          suggestion.textContent = box.checked && weight > 0
            ? `If all reps felt controlled, you may try ${weight + 0.5} kg next time.`
            : "Increase weight only when all reps feel controlled and comfortable.";
        }
      });
    });

    const timerButton = app.querySelector("#bm-timer");
    if (timerButton) timerButton.addEventListener("click", startTimer);

    const doneButton = app.querySelector("#bm-done");
    if (doneButton) {
      doneButton.addEventListener("click", () => {
        state.completed[day + ":" + today()] = true;
        save();
            render();
      });
    }

    loadPhotos(app);
  }

  function boot() {
    if (setup()) return;

    const observer = new MutationObserver(() => {
      if (setup()) observer.disconnect();
    });

    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(() => observer.disconnect(), 30000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();


(() => {
  "use strict";

  const STORAGE_KEY = "bloomzySmartWorkouts";
  const DB_URL = "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json";
  const IMAGE_BASE = "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/";

  const defaultData = {
    cycleStart: new Date().toISOString().slice(0, 10),
    equipment: "home",
    stepGoal: 8000,
    steps: {},
    weights: {},
    history: {},
    completed: {}
  };

  let data;
  try {
    data = {
      ...defaultData,
      ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}")
    };
  } catch {
    data = { ...defaultData };
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  const plan = [
    "Leg Day", "Rest Day", "Arm Day", "Rest Day",
    "Leg Day", "Rest Day", "Arm Day", "Rest Day",
    "Leg Day", "Rest Day", "Arm Day", "Rest Day",
    "Full Body", "Rest Day"
  ];

  const workouts = {
    "Leg Day": {
      home: [
        ["Squats", "3 sets × 12 reps", "Bodyweight Squat"],
        ["Reverse Lunges", "3 sets × 10 each leg", "Reverse Lunge"],
        ["Glute Bridges", "3 sets × 15 reps", "Glute Bridge"],
        ["Calf Raises", "3 sets × 15 reps", "Standing Calf Raise"],
        ["Wall Sit", "3 sets × 30 seconds", "Wall Sit"]
      ],
      homeplus: [
        ["Goblet Squats", "3 sets × 12 reps", "Goblet Squat"],
        ["Dumbbell Lunges", "3 sets × 10 each leg", "Dumbbell Lunge"],
        ["Dumbbell Romanian Deadlifts", "3 sets × 12 reps", "Dumbbell Romanian Deadlift"],
        ["Glute Bridges", "3 sets × 15 reps", "Glute Bridge"],
        ["Calf Raises", "3 sets × 15 reps", "Standing Calf Raise"]
      ],
      gym: [
        ["Dumbbell Squats", "3 sets × 12 reps", "Dumbbell Squat"],
        ["Romanian Deadlifts", "3 sets × 10 reps", "Romanian Deadlift"],
        ["Walking Lunges", "3 sets × 10 each leg", "Walking Lunge"],
        ["Hip Thrusts", "3 sets × 12 reps", "Barbell Hip Thrust"],
        ["Calf Raises", "3 sets × 15 reps", "Standing Calf Raise"]
      ]
    },

    "Arm Day": {
      home: [
        ["Push-ups", "3 sets × 10 reps", "Push Up"],
        ["Arm Circles", "3 sets × 30 seconds", "Arm Circle"],
        ["Tricep Dips", "3 sets × 10 reps", "Bench Dip"],
        ["Plank Shoulder Taps", "3 sets × 12 reps", "Plank"],
        ["Superman Hold", "3 sets × 20 seconds", "Superman"]
      ],
      homeplus: [
        ["Dumbbell Bicep Curls", "3 sets × 12 reps", "Dumbbell Biceps Curl"],
        ["Dumbbell Shoulder Press", "3 sets × 10 reps", "Dumbbell Shoulder Press"],
        ["Resistance Band Rows", "3 sets × 12 reps", "Band Row"],
        ["Dumbbell Tricep Extensions", "3 sets × 12 reps", "Dumbbell Triceps Extension"],
        ["Lateral Raises", "3 sets × 12 reps", "Dumbbell Lateral Raise"]
      ],
      gym: [
        ["Dumbbell Bicep Curls", "3 sets × 12 reps", "Dumbbell Biceps Curl"],
        ["Shoulder Press", "3 sets × 10 reps", "Dumbbell Shoulder Press"],
        ["Dumbbell Rows", "3 sets × 12 reps", "Dumbbell Row"],
        ["Tricep Extensions", "3 sets × 12 reps", "Dumbbell Triceps Extension"],
        ["Lateral Raises", "3 sets × 12 reps", "Dumbbell Lateral Raise"]
      ]
    },

    "Full Body": {
      home: [
        ["Squats", "3 sets × 12 reps", "Bodyweight Squat"],
        ["Push-ups", "3 sets × 10 reps", "Push Up"],
        ["Reverse Lunges", "3 sets × 10 each leg", "Reverse Lunge"],
        ["Glute Bridges", "3 sets × 15 reps", "Glute Bridge"],
        ["Plank", "3 sets × 30 seconds", "Plank"]
      ],
      homeplus: [
        ["Goblet Squats", "3 sets × 12 reps", "Goblet Squat"],
        ["Dumbbell Rows", "3 sets × 12 reps", "Dumbbell Row"],
        ["Dumbbell Lunges", "3 sets × 10 each leg", "Dumbbell Lunge"],
        ["Dumbbell Shoulder Press", "3 sets × 10 reps", "Dumbbell Shoulder Press"],
        ["Plank", "3 sets × 30 seconds", "Plank"]
      ],
      gym: [
        ["Dumbbell Squats", "3 sets × 12 reps", "Dumbbell Squat"],
        ["Romanian Deadlifts", "3 sets × 10 reps", "Romanian Deadlift"],
        ["Dumbbell Bench Press", "3 sets × 10 reps", "Dumbbell Bench Press"],
        ["Dumbbell Rows", "3 sets × 12 reps", "Dumbbell Row"],
        ["Plank", "3 sets × 30 seconds", "Plank"]
      ]
    }
  };

  const today = new Date();
  const todayKey = today.toISOString().slice(0, 10);

  function getCycleDay() {
    const start = new Date(data.cycleStart + "T12:00:00");
    const current = new Date(todayKey + "T12:00:00");
    const difference = Math.floor((current - start) / 86400000);
    return ((difference % 14) + 14) % 14;
  }

  const cycleDay = getCycleDay();
  const todayWorkout = plan[cycleDay];
  let exerciseDatabase = null;

  const style = document.createElement("style");
  style.textContent = `
    #bloomzy-smart-workouts {
      font-family: inherit;
      color: inherit;
      width: 100%;
      box-sizing: border-box;
    }
    #bloomzy-smart-workouts * { box-sizing: border-box; }
    #bloomzy-smart-workouts .bw-card {
      background: var(--card-background, #fff);
      border: 1px solid #eadfea;
      border-radius: 18px;
      padding: 18px;
      margin: 14px 0;
    }
    #bloomzy-smart-workouts .bw-title {
      font-size: 23px;
      font-weight: 800;
      margin-bottom: 8px;
    }
    #bloomzy-smart-workouts .bw-muted {
      opacity: .75;
      font-size: 14px;
    }
    #bloomzy-smart-workouts button,
    #bloomzy-smart-workouts select,
    #bloomzy-smart-workouts input {
      font: inherit;
    }
    #bloomzy-smart-workouts button {
      border: 0;
      border-radius: 12px;
      padding: 11px 16px;
      cursor: pointer;
      background: #e9c5e8;
      color: #38243b;
      font-weight: 700;
      margin: 4px;
    }
    #bloomzy-smart-workouts button:disabled {
      opacity: .45;
      cursor: not-allowed;
    }
    #bloomzy-smart-workouts input,
    #bloomzy-smart-workouts select {
      padding: 10px;
      border: 1px solid #d9cbd9;
      border-radius: 10px;
      max-width: 100%;
    }
    #bloomzy-smart-workouts .bw-exercise {
      display: grid;
      grid-template-columns: 105px 1fr;
      gap: 14px;
      align-items: center;
      margin: 14px 0;
      padding: 12px;
      border: 1px solid #eee4ee;
      border-radius: 14px;
    }
    #bloomzy-smart-workouts .bw-photo {
      width: 105px;
      height: 105px;
      object-fit: cover;
      border-radius: 12px;
      background: #f3edf3;
    }
    #bloomzy-smart-workouts .bw-progress {
      height: 13px;
      border-radius: 20px;
      background: #eee5ee;
      overflow: hidden;
      margin: 10px 0;
    }
    #bloomzy-smart-workouts .bw-progress span {
      display: block;
      height: 100%;
      background: #bd83bd;
      width: 0;
    }
    #bloomzy-smart-workouts .bw-field {
      display: inline-flex;
      flex-direction: column;
      gap: 5px;
      margin: 5px;
    }
    #bloomzy-smart-workouts .bw-rest {
      text-align: center;
      padding: 25px 12px;
      background: #f8eff8;
      color: #49364c;
      border-radius: 18px;
    }
    #bloomzy-smart-workouts .bw-rest-icon {
      font-size: 48px;
    }
    @media(max-width:480px) {
      #bloomzy-smart-workouts .bw-exercise {
        grid-template-columns: 85px 1fr;
        gap: 9px;
        padding: 8px;
      }
      #bloomzy-smart-workouts .bw-photo {
        width: 85px;
        height: 85px;
      }
    }
  `;
  document.head.appendChild(style);

  const root = document.createElement("section");
  root.id = "bloomzy-smart-workouts";

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function render() {
    const isRest = todayWorkout === "Rest Day";
    const savedSteps = Number(data.steps[todayKey] || 0);
    const stepPercent = Math.min(100, Math.round(savedSteps / data.stepGoal * 100));

    root.innerHTML = `
      <div class="bw-card">
        <div class="bw-title">🌸 Bloomzy MOVE</div>
        <p>Your strength journey, one day at a time.</p>
        <strong>Day ${cycleDay + 1} of 14 · ${todayWorkout}</strong>
        <p class="bw-muted">Your workout plan repeats every 14 days.</p>
      </div>

      <div class="bw-card">
        <h3>Choose your equipment</h3>
        <select id="bw-equipment">
          <option value="home" ${data.equipment === "home" ? "selected" : ""}>Home – no equipment</option>
          <option value="homeplus" ${data.equipment === "homeplus" ? "selected" : ""}>Home Plus – dumbbells and bands</option>
          <option value="gym" ${data.equipment === "gym" ? "selected" : ""}>Gym – weights and free weights</option>
        </select>
      </div>

      ${isRest ? `
        <div class="bw-rest">
          <div class="bw-rest-icon">🌿</div>
          <h2>Rest and recover</h2>
          <p>Your muscles repair and grow stronger during recovery.</p>
          <p>Rest helps reduce fatigue and prepares your body for your next workout.</p>
          <p>Try a gentle walk, drink water and get enough sleep.</p>
          <strong>No workout today. Your body deserves a break!</strong>
        </div>
      ` : `
        <div class="bw-card">
          <h3>Today's workout: ${todayWorkout}</h3>
          <p class="bw-muted">Take your time. Focus on good technique.</p>
          <div id="bw-exercises">
            ${workouts[todayWorkout][data.equipment].map((exercise, index) => {
              const [name, reps, photoName] = exercise;
              const key = todayWorkout + "-" + data.equipment + "-" + name;
              const weight = data.weights[key] || "";
              return `
                <div class="bw-exercise">
                  <img class="bw-photo"
                    data-photo="${escapeHTML(photoName)}"
                    alt="${escapeHTML(name)} demonstration"
                    src=""
                    loading="lazy">
                  <div>
                    <strong>${escapeHTML(name)}</strong>
                    <p class="bw-muted">${escapeHTML(reps)}</p>
                    <label class="bw-field">
                      Weight (kg)
                      <input type="number" min="0" max="500" step="0.5"
                        data-weight="${escapeHTML(key)}"
                        value="${escapeHTML(weight)}"
                        placeholder="Optional">
                    </label>
                    <label>
                      <input type="checkbox" data-done="${index}">
                      Completed
                    </label>
                    <p class="bw-muted" data-suggestion="${index}"></p>
                    <a target="_blank" rel="noopener noreferrer"
                      href="https://www.youtube.com/results?search_query=${encodeURIComponent(name + " exercise demonstration")}">
                      Watch exercise demo
                    </a>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
          <button id="bw-complete">Finish workout</button>
          <p id="bw-workout-message" aria-live="polite"></p>
        </div>
      `}

      <div class="bw-card">
        <h3>👟 Daily step goal</h3>
        <label class="bw-field">
          Your daily goal
          <input id="bw-goal" type="number" min="1000" max="30000"
            step="500" value="${data.stepGoal}">
        </label>
        <label class="bw-field">
          Steps today
          <input id="bw-steps" type="number" min="0" max="100000"
            step="1" value="${savedSteps}">
        </label>
        <div class="bw-progress"><span style="width:${stepPercent}%"></span></div>
        <strong>${savedSteps.toLocaleString()} / ${data.stepGoal.toLocaleString()} steps (${stepPercent}%)</strong>
        <p class="bw-muted">Your default goal is 8,000 steps. Increase it gradually if it feels comfortable.</p>
      </div>

      <div class="bw-card">
        <h3>📅 Your 14-day plan</h3>
        <div>
          ${plan.map((day, index) => `
            <div style="padding:8px;border-bottom:1px solid #eee">
              <strong>Day ${index + 1}:</strong> ${day}
              ${index === cycleDay ? " ← Today" : ""}
            </div>
          `).join("")}
        </div>
      </div>

      <div class="bw-card">
        <h3>💗 Your progress</h3>
        <p>Completed workouts: ${Object.keys(data.completed).length}</p>
        <p class="bw-muted">Your weights and workout history are saved in this browser.</p>
      </div>
    `;

    root.querySelector("#bw-equipment").addEventListener("change", event => {
      data.equipment = event.target.value;
      save();
      render();
    });

    root.querySelector("#bw-goal").addEventListener("change", event => {
      const value = Number(event.target.value);
      data.stepGoal = Math.min(30000, Math.max(1000, Math.round(value / 500) * 500));
      save();
      render();
    });

    root.querySelector("#bw-steps").addEventListener("change", event => {
      data.steps[todayKey] = Math.max(0, Number(event.target.value) || 0);
      save();
      render();
    });

    root.querySelectorAll("[data-weight]").forEach(input => {
      input.addEventListener("change", () => {
        const value = input.value;
        if (value === "") delete data.weights[input.dataset.weight];
        else data.weights[input.dataset.weight] = Number(value);
        save();
      });
    });

    if (!isRest) {
      root.querySelector("#bw-complete").addEventListener("click", () => {
        const boxes = [...root.querySelectorAll("[data-done]")];
        if (!boxes.every(box => box.checked)) {
          root.querySelector("#bw-workout-message").textContent =
            "Please tick each exercise when you have completed it.";
          return;
        }

        data.completed[todayKey] = true;
        save();
        root.querySelector("#bw-workout-message").textContent =
          "Amazing work! Your workout has been saved. 🌸";
        root.querySelector("#bw-complete").disabled = true;
      });
    }

    loadPhotos();
  }

  async function loadPhotos() {
    const images = [...root.querySelectorAll("[data-photo]")];

    if (!exerciseDatabase) {
      try {
        const response = await fetch(DB_URL);
        if (!response.ok) throw new Error("Exercise database unavailable");
        exerciseDatabase = await response.json();
      } catch {
        images.forEach(img => {
          img.alt = "Exercise photo unavailable. Use the exercise demo link.";
        });
        return;
      }
    }

    images.forEach(img => {
      const searchName = img.dataset.photo.toLowerCase();
      const match = exerciseDatabase.find(item =>
        item.name && item.name.toLowerCase() === searchName
      );

      if (!match || !match.images || !match.images.length) {
        img.alt = "Photo unavailable. Use the exercise demo link.";
        return;
      }

      img.src = IMAGE_BASE + match.images[0];
      img.onerror = () => {
        img.removeAttribute("src");
        img.alt = "Photo unavailable. Use the exercise demo link.";
      };
    });
  }

  function mount() {
    const targets = [
      document.querySelector("#move"),
      document.querySelector("#move-section"),
      document.querySelector('[data-section="move"]'),
      document.querySelector("main")
    ];

    const target = targets.find(Boolean) || document.body;
    target.appendChild(root);
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();

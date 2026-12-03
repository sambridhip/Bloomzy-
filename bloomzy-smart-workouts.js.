/* BLOOMZY SMART WORKOUTS */
(function () {
  const exercises = [
    { name: "Squats", reps: "3 × 12", how: "Stand with feet shoulder-width apart. Push hips back and bend knees. Keep your chest lifted. Push through your feet to stand. Breathe in as you lower and out as you rise.", easy: "Sit-to-stand from a chair", hard: "Hold a dumbbell" },
    { name: "Reverse lunges", reps: "3 × 10 each leg", how: "Stand tall. Step one foot backwards and bend both knees. Keep your front knee aligned with your foot. Push back to standing. Breathe in down, out up.", easy: "Hold a wall for balance", hard: "Hold dumbbells" },
    { name: "Glute bridges", reps: "3 × 15", how: "Lie on your back with knees bent and feet flat. Tighten your stomach and lift your hips. Squeeze your glutes, then lower slowly. Breathe out as you lift.", easy: "Lift your hips halfway", hard: "Use one leg" },
    { name: "Wall push-ups", reps: "3 × 12", how: "Place hands on a wall at chest height. Keep your body straight. Bend elbows to bring your chest towards the wall, then push away. Breathe in down and out up.", easy: "Stand closer to the wall", hard: "Use a lower surface" },
    { name: "Bird dogs", reps: "3 × 10 each side", how: "Start on hands and knees. Extend your opposite arm and leg. Keep your back steady and hips level. Return slowly and switch sides. Breathe normally.", easy: "Move only one arm or leg", hard: "Pause for three seconds" },
    { name: "Marching", reps: "3 × 45 seconds", how: "Stand tall and march on the spot. Lift your knees comfortably and swing your arms. Keep your stomach gently engaged. Breathe steadily.", easy: "March slowly", hard: "Lift knees higher" },
    { name: "Dumbbell rows", reps: "3 × 12", how: "Hold dumbbells and hinge forward with a straight back. Pull elbows towards your hips. Lower slowly. Breathe out as you pull.", easy: "Use lighter weights", hard: "Increase weight gradually" },
    { name: "Dead bugs", reps: "3 × 10 each side", how: "Lie on your back with arms up and knees bent. Slowly lower the opposite arm and leg while keeping your lower back steady. Return and switch. Breathe steadily.", easy: "Move one limb at a time", hard: "Extend legs further" },
    { name: "Step-ups", reps: "3 × 10 each leg", how: "Use a stable low step. Place one whole foot on it and step up. Step down with control. Keep your knee aligned with your foot.", easy: "Use a lower step", hard: "Hold light dumbbells" },
    { name: "Plank", reps: "3 × 20 seconds", how: "Rest on forearms and toes, or knees. Keep your body in a straight line. Tighten your stomach and breathe normally.", easy: "Plank on your knees", hard: "Hold for longer" },
    { name: "Dumbbell floor press", reps: "3 × 12", how: "Lie on your back with knees bent and dumbbells above your chest. Lower elbows gently to the floor, then press up. Breathe in down and out up.", easy: "Use lighter weights", hard: "Increase weight gradually" },
    { name: "Side steps", reps: "3 × 45 seconds", how: "Stand with knees slightly bent. Step sideways, bring the other foot in, and repeat. Keep your chest up and move with control.", easy: "Take smaller steps", hard: "Add a resistance band" }
  ];

  const key = "bloomzySmartWorkouts";
  let data = {};
  try { data = JSON.parse(localStorage.getItem(key) || "{}"); } catch (e) {}

  const style = document.createElement("style");
  style.textContent = `
    #bloomzy-workout-button{position:fixed;bottom:22px;right:20px;z-index:9998;background:#7655a5;color:white;border:0;border-radius:25px;padding:14px 20px;font-size:15px;cursor:pointer;box-shadow:0 3px 12px #0003}
    #bloomzy-workout-panel{position:fixed;inset:4%;z-index:9999;background:#fff;color:#292333;border-radius:18px;padding:22px;overflow:auto;box-shadow:0 5px 35px #0005;font-family:Arial,sans-serif}
    #bloomzy-workout-panel button{background:#7655a5;color:white;border:0;border-radius:10px;padding:10px 14px;margin:5px;cursor:pointer}
    #bloomzy-workout-panel .exercise{background:#f5f0fa;padding:14px;border-radius:12px;margin:12px 0}
    #bloomzy-workout-panel p{line-height:1.5}
  `;
  document.head.appendChild(style);

  const button = document.createElement("button");
  button.id = "bloomzy-workout-button";
  button.textContent = "💪 Smart Workouts";
  document.body.appendChild(button);

  const panel = document.createElement("div");
  panel.id = "bloomzy-workout-panel";
  panel.hidden = true;
  document.body.appendChild(panel);

  function save() { localStorage.setItem(key, JSON.stringify(data)); }

  function showHome() {
    panel.innerHTML = `
      <button id="bw-close">Close ✕</button>
      <h2>🌸 Bloomzy Smart Workouts</h2>
      <p>Your 14-day plan for weight loss and muscle toning.</p>
      <p>Choose your equipment:</p>
      <button data-gear="home">Home — no equipment</button>
      <button data-gear="homeplus">Home Plus — dumbbells/bands</button>
      <button data-gear="gym">Gym — full equipment</button>
      <p>Choose your level:</p>
      <button data-level="Beginner">Beginner</button>
      <button data-level="Intermediate">Intermediate</button>
      <button data-level="Advanced">Advanced</button>
      <h3>Your plan</h3>
      <p>Four workout days each week, with recovery days between sessions.</p>
      <div id="bw-plan"></div>
      <p>Completed workouts: ${data.completed || 0}</p>
      <button id="bw-new">Start a fresh 14-day cycle</button>
    `;

    panel.querySelector("#bw-close").onclick = () => panel.hidden = true;
    panel.querySelectorAll("[data-gear]").forEach(b => b.onclick = () => {
      data.gear = b.dataset.gear; save(); showHome();
    });
    panel.querySelectorAll("[data-level]").forEach(b => b.onclick = () => {
      data.level = b.dataset.level; save(); showHome();
    });
    panel.querySelector("#bw-new").onclick = () => {
      data.cycle = (data.cycle || 0) + 1;
      data.completed = 0;
      data.done = [];
      save(); showHome();
    };

    const plan = panel.querySelector("#bw-plan");
    const days = [1, 3, 5, 7, 9, 11, 13, 14];
    days.forEach((day, i) => {
      const item = document.createElement("div");
      item.className = "exercise";
      item.innerHTML = `<strong>Day ${day} — Workout ${i + 1}</strong><br>${data.done?.includes(day) ? "✓ Completed" : "Ready to start"}`;
      const start = document.createElement("button");
      start.textContent = data.done?.includes(day) ? "View workout" : "Start workout";
      start.onclick = () => showWorkout(day, i);
      item.appendChild(start);
      plan.appendChild(item);
    });
  }

  function showWorkout(day, index) {
    const chosen = [];
    for (let j = 0; j < 4; j++) {
      chosen.push(exercises[(index * 3 + j * 2 + (data.cycle || 0)) % exercises.length]);
    }
    panel.innerHTML = `<button id="bw-back">← Back</button><h2>Day ${day} workout</h2><p>Take breaks when needed. Stop if you feel pain.</p>`;
    panel.querySelector("#bw-back").onclick = showHome;

    chosen.forEach(ex => {
      const card = document.createElement("div");
      card.className = "exercise";
      const title = document.createElement("h3");
      title.textContent = ex.name;
      const reps = document.createElement("strong");
      reps.textContent = ex.reps;
      const how = document.createElement("p");
      how.textContent = "How to do it: " + ex.how;
      const easier = document.createElement("p");
      easier.textContent = "Easier: " + ex.easy;
      const harder = document.createElement("p");
      harder.textContent = "Harder: " + ex.hard;
      const rest = document.createElement("button");
      rest.textContent = "Start 60-second rest";
      rest.onclick = () => {
        let seconds = 60;
        rest.textContent = "Rest: " + seconds + " seconds";
        const timer = setInterval(() => {
          seconds--;
          rest.textContent = "Rest: " + seconds + " seconds";
          if (seconds <= 0) {
            clearInterval(timer);
            rest.textContent = "Rest finished!";
          }
        }, 1000);
      };
      card.append(title, reps, how, easier, harder, rest);
      panel.appendChild(card);
    });

    const finish = document.createElement("button");
    finish.textContent = "✓ Complete workout";
    finish.onclick = () => {
      data.done = data.done || [];
      if (!data.done.includes(day)) {
        data.done.push(day);
        data.completed = (data.completed || 0) + 1;
      }
      save();
      showHome();
    };
    panel.appendChild(finish);
  }

  button.onclick = () => { panel.hidden = false; showHome(); };
})();

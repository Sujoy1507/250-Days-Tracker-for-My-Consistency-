const monthYear = document.getElementById("monthYear");
const daysContainer = document.getElementById("days");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const dayCount = document.getElementById("dayCount");

const modal = document.getElementById("exerciseModal");
const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");
const submitBtn = document.getElementById("submitAnswer");
const cancelBtn = document.getElementById("cancel");
const feedbackEl = document.getElementById("feedback");

let date = new Date();
let trackedDays = new Set(JSON.parse(localStorage.getItem("trackedDays")) || []);
let currentDayKey = null;
let correctAnswer = 0;

function renderCalendar() {
  const year = date.getFullYear();
  const month = date.getMonth();

  monthYear.textContent = date.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  daysContainer.innerHTML = "";

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  const today = new Date();
  const todayKey = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const yesterdayKey = `${yesterday.getFullYear()}-${yesterday.getMonth()}-${yesterday.getDate()}`;

  for (let i = 0; i < firstDay; i++) {
    daysContainer.innerHTML += `<div></div>`;
  }

  for (let d = 1; d <= lastDate; d++) {
    const day = document.createElement("div");
    day.textContent = d;

    const key = `${year}-${month}-${d}`;
    if (trackedDays.has(key)) day.classList.add("tracked");

    // ✅ Allow marking only today or yesterday
    if (key === todayKey || key === yesterdayKey) {
      day.addEventListener("click", () => {
        currentDayKey = key;
        showExercise();
      });
    } else {
      // 🚫 Disable other days
      day.style.opacity = "0.5";
      day.style.cursor = "not-allowed";
    }

    daysContainer.appendChild(day);
  }

  updateCount();
}

function updateCount() {
  dayCount.textContent = trackedDays.size;
}

function showExercise() {
  const num1 = Math.floor(Math.random() * 10) + 1;
  const num2 = Math.floor(Math.random() * 10) + 1;
  correctAnswer = num1 + num2;
  questionEl.textContent = `Solve: ${num1} + ${num2} = ?`;
  answerEl.value = "";
  feedbackEl.textContent = "";
  modal.style.display = "flex";
  answerEl.focus();
}

submitBtn.addEventListener("click", () => {
  const userAnswer = parseInt(answerEl.value, 10);
  if (userAnswer === correctAnswer) {
    if (trackedDays.has(currentDayKey)) {
      trackedDays.delete(currentDayKey); // unmark
    } else {
      trackedDays.add(currentDayKey); // mark
    }
    localStorage.setItem("trackedDays", JSON.stringify([...trackedDays]));
    modal.style.display = "none";
    renderCalendar();
  } else {
    feedbackEl.textContent = "❌ Wrong answer, try again!";
  }
});

// Allow pressing Enter
answerEl.addEventListener("keypress", (e) => {
  if (e.key === "Enter") submitBtn.click();
});

cancelBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

prevBtn.addEventListener("click", () => {
  date.setMonth(date.getMonth() - 1);
  renderCalendar();
});

nextBtn.addEventListener("click", () => {
  date.setMonth(date.getMonth() + 1);
  renderCalendar();
});

renderCalendar();

function setTopText(message) {
  document.getElementById("topText").textContent = message;
}

setTopText("🚀 Stay consistent, one day at a time!");

const root = document.documentElement,
  theme = document.querySelector("#theme");
let saved;
try {
  saved = localStorage.getItem("gtm-compass-theme");
} catch {}
function applyTheme(t) {
  root.dataset.theme = t;
  theme.textContent = t === "dark" ? "☀" : "☾";
  theme.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
}
applyTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
theme.onclick = () => {
  const t = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(t);
  try {
    localStorage.setItem("gtm-compass-theme", t);
  } catch {}
};
const stages = {
  discover: ["Explore your idea", "Understand who needs your idea, what problem it solves, and whether it is worth pursuing."],
  validate: ["Validate your product", "Identify your strongest customer segment and test whether there is real demand."],
  launch: ["Prepare to launch", "Assess your launch readiness, positioning, and strategy for reaching customers."],
  review: ["Find growth opportunities", "Understand what is driving or limiting growth and prioritize what to test next."],
};
const promptField = document.querySelector("#prompt");
const feedback = document.querySelector("#status");
function updateRecommendation() {
  const stage = document.querySelector("input[name=stage]:checked").value;
  const [skill, description] = stages[stage];
  const tasks = {
    discover: "Help me understand who needs my idea, what problem it solves, and whether it is worth pursuing.",
    validate: "Help me identify my strongest customer segment and test whether there is real demand for my product.",
    launch: "Help me assess my launch readiness, positioning, and strategy for reaching customers.",
    review: "Help me understand what is driving or limiting growth and prioritize what to test next.",
  };
  document.querySelector("#skill").textContent = skill;
  document.querySelector("#description").textContent = description;
  promptField.value = `Act as my product marketing thinking partner. ${tasks[stage]}\n\nUse GTM Compass: https://github.com/andy-park/gtm-compass.\n\nRead AGENTS.md, INDEX.md, and skills/${stage}/SKILL.md. Follow the operating instructions and load supporting resources only as needed.\n\nConfirm which files you accessed. If access fails, tell me exactly which files to download and attach.\n\nAsk one question at a time when additional context is needed.`;
  feedback.textContent = "";
}
document
  .querySelectorAll("input[name=stage]")
  .forEach((input) => input.addEventListener("change", updateRecommendation));
updateRecommendation();
function showCopyStatus(message) {
  feedback.textContent = message;
  if (matchMedia("(max-width: 850px)").matches) {
    feedback.scrollIntoView({ block: "nearest" });
  }
}

document.querySelector("#copy").addEventListener("click", async () => {
  const text = promptField.value;
  feedback.textContent = "";
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    if (promptField.value !== text) return;
    promptField.focus();
    promptField.select();
    showCopyStatus("Select and copy the prompt manually.");
    return;
  }
  if (promptField.value === text) showCopyStatus("Copied.");
});

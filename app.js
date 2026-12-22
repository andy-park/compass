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
  discover: ["Customer discovery", "Identify your target customer and validate the problem."],
  validate: ["Demand validation", "Test demand and identify your strongest customer segment."],
  launch: ["Launch readiness", "Assess availability, dependencies, messaging, and measurement."],
  review: ["Performance review", "Diagnose performance before increasing spend."],
};
const promptField = document.querySelector("#prompt");
const feedback = document.querySelector("#status");
function updateRecommendation() {
  const stage = document.querySelector("input[name=stage]:checked").value;
  const [skill, description] = stages[stage];
  document.querySelector("#skill").textContent = skill;
  document.querySelector("#description").textContent = description;
  promptField.value = `Act as my product marketing thinking partner. Help me with ${skill}. ${description} Use GTM Compass as a GTM reference. Read AGENTS.md, INDEX.md and skills/${stage}/SKILL.md from https://github.com/andy-park/gtm-compass. Confirm which files you accessed. If inaccessible, ask me to import them. Ask one question at a time, separate evidence from assumptions, and recommend three next actions with validation criteria.`;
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

const questions = [
  {
    short: "Release date",
    query: "When is the production release?",
    answer: "Beacon releases Tuesday, August 4, 2026 at 14:00 UTC.",
  },
  {
    short: "Release owner",
    query: "Who owns release coordination?",
    answer: "Luis Ortega is the current release DRI, and Priya Shah is the backup.",
  },
  {
    short: "Cache TTL",
    query: "What cache TTL was approved?",
    answer: "The approved feature-flag cache TTL is 6 hours.",
  },
  {
    short: "Update format",
    query: "How should release updates be written?",
    answer: "Use Markdown, with at most five bullets and no tables.",
  },
];

const corrections = [
  {
    label: "Cache TTL",
    old: "24 hours",
    current: "6 hours",
    when: "Corrected during session 06",
    path: "archive/state-history/adk-app-decision-feature-flag-cache-ttl-03ccade6027b.md",
  },
  {
    label: "Release date",
    old: "July 31, 2026 · 14:00 UTC",
    current: "August 4, 2026 · 14:00 UTC",
    when: "Corrected during session 02",
    path: "archive/state-history/adk-app-goal-release-window-09e080e30701.md",
  },
  {
    label: "Release owner",
    old: "Maya Chen",
    current: "Luis Ortega · Priya Shah backup",
    when: "Corrected during session 05",
    path: "archive/state-history/adk-app-relationship-release-ownership-3d60036341e2.md",
  },
];

const okf = [
  "---",
  "{",
  '  \"description\": \"The approved Beacon production feature-flag cache TTL is 6 hours so the flag can be unwound on the same shift.\",',
  '  \"resource\": \"google-adk://sqlite/.../app/decision.feature_flag_cache_ttl\",',
  '  \"status\": \"stable\",',
  '  \"title\": \"Feature flag cache ttl\",',
  '  \"type\": \"decision\",',
  '  \"x_google_adk\": { \"distinct_values\": 2, \"state_updates\": 2 },',
  '  \"x_memanto\": { \"confidence\": 0.9, \"status\": \"active\" }',
  "}",
  "---",
  "",
  "# Feature flag cache TTL",
  "",
  "The approved Beacon production feature-flag cache TTL is 6 hours so the flag can be unwound on the same shift.",
  "",
  "## Provenance",
  "",
  "- ADK scope: app",
  "- State key: decision.feature_flag_cache_ttl",
  "- Current value captured from SqliteSessionService",
  "- Superseded value retained only in archive/state-history/",
].join("\n");

const questionList = document.querySelector(".question-list");
const query = document.querySelector(".query");
const sourceAnswer = document.querySelector(".source-answer");
const okfAnswer = document.querySelector(".okf-answer");

function selectQuestion(index) {
  const item = questions[index];
  query.textContent = item.query;
  sourceAnswer.textContent = item.answer;
  okfAnswer.textContent = item.answer;
  [...questionList.children].forEach((button, buttonIndex) => {
    button.setAttribute("aria-pressed", String(buttonIndex === index));
  });
}

questions.forEach((item, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent =
    String(index + 1).padStart(2, "0") + "  " + item.short;
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => selectQuestion(index));
  questionList.append(button);
});

const timelineTabs = document.querySelector(".timeline-tabs");
const timelinePanel = document.querySelector(".timeline-panel");

function selectCorrection(index) {
  const item = corrections[index];
  timelinePanel.innerHTML =
    '<article class="version old">' +
    "<label>Superseded · audit only</label>" +
    "<strong>" + item.old + "</strong>" +
    "<small>" + item.when + "</small>" +
    "</article>" +
    '<div class="arrow" aria-hidden="true">→</div>' +
    '<article class="version current">' +
    "<label>Current · imported memory</label>" +
    "<strong>" + item.current + "</strong>" +
    "<small>Only this value enters <code>memories/</code></small>" +
    "</article>" +
    '<div class="archive-note"><b>Archived, not erased:</b> ' +
    item.path +
    "</div>";
  [...timelineTabs.children].forEach((button, buttonIndex) => {
    const selected = buttonIndex === index;
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
}

corrections.forEach((item, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("role", "tab");
  button.textContent = item.label;
  button.setAttribute("aria-selected", "false");
  button.addEventListener("click", () => selectCorrection(index));
  timelineTabs.append(button);
});

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    const original = button.textContent;
    button.textContent = "Copied";
    setTimeout(() => {
      button.textContent = original;
    }, 1200);
  } catch {
    button.textContent = "Select text";
  }
}

document.querySelector("#okf-code").textContent = okf;
document.querySelector(".copy").addEventListener("click", (event) => {
  copyText(okf, event.currentTarget);
});

const command = document.querySelector(".command code").textContent;
document.querySelector(".copy-command").addEventListener("click", (event) => {
  copyText(command, event.currentTarget);
});

selectQuestion(0);
selectCorrection(0);

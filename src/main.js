
const workspace = document.createElement("section");

workspace.className = "research-workspace";
workspace.id = "workspace";

workspace.innerHTML = `
  <div class="workspace-heading">
    <p class="eyebrow">NEXORA / RESEARCH WORKSPACE</p>
    <h2>Good research starts with a question.</h2>
    <p>Enter a question and explore how our research pipeline is designed to work.</p>
  </div>

  <div class="research-console">
    <label for="research-question">Your research question</label>

    <textarea
      id="research-question"
      placeholder="What would you like NEXORA to investigate?"
      rows="3"
    ></textarea>

    <div class="console-footer">
      <span>Demonstration mode · No live search</span>
      <button id="run-research" type="button">
        Run research demo ↗
      </button>
    </div>
  </div>

  <div class="agent-workflow">
    <div class="agent-heading">
      <h3>Research pipeline</h3>
      <span id="pipeline-status">AWAITING INPUT</span>
    </div>

    <div class="agent-list">
      <article class="agent-card" id="agent-research">
        <span class="agent-number">01 / DISCOVERY</span>
        <h3>Research Agent</h3>
        <p>Finds relevant material and organises evidence.</p>
        <span class="agent-status">Waiting</span>
      </article>

      <article class="agent-card" id="agent-verify">
        <span class="agent-number">02 / VALIDATION</span>
        <h3>Verification Agent</h3>
        <p>Checks claims against their supporting evidence.</p>
        <span class="agent-status">Waiting</span>
      </article>

      <article class="agent-card" id="agent-synthesis">
        <span class="agent-number">03 / SYNTHESIS</span>
        <h3>Synthesis Agent</h3>
        <p>Organises the findings into a readable report.</p>
        <span class="agent-status">Waiting</span>
      </article>
    </div>
  </div>

  <div id="research-result" class="research-result" hidden>
    <p class="eyebrow">DEMONSTRATION OUTPUT</p>
    <h3>Pipeline demonstration completed.</h3>
    <p id="result-question"></p>
    <p>
      This is a simulated workflow. No sources were searched,
      no claims were verified, and no AI model was called.
    </p>
  </div>
`;

const sampleSection = document.querySelector("#sample");

sampleSection.before(workspace);

const runButton = document.querySelector("#run-research");
const questionInput = document.querySelector("#research-question");
const result = document.querySelector("#research-result");

const agents = [
  "agent-research",
  "agent-verify",
  "agent-synthesis"
];

runButton.addEventListener("click", async () => {
  const question = questionInput.value.trim();

  if (!question) {
    questionInput.focus();
    questionInput.placeholder = "Please enter a research question first.";
    return;
  }

  runButton.disabled = true;
  result.hidden = true;

  document.querySelector("#pipeline-status").textContent =
    "DEMONSTRATION RUNNING";

  agents.forEach((id) => {
    const card = document.getElementById(id);
    card.classList.remove("active", "completed");
    card.querySelector(".agent-status").textContent = "Waiting";
  });

  for (const id of agents) {
    const card = document.getElementById(id);

    card.classList.add("active");
    card.querySelector(".agent-status").textContent = "Simulating...";

    await new Promise((resolve) => setTimeout(resolve, 900));

    card.classList.remove("active");
    card.classList.add("completed");
    card.querySelector(".agent-status").textContent = "Demo complete";
  }

  document.querySelector("#pipeline-status").textContent =
    "DEMONSTRATION FINISHED";

  document.querySelector("#result-question").textContent =
    "Your question: " + question;

  result.hidden = false;
  runButton.disabled = false;
});

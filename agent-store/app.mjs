import { categories, filterAgents, getAgent } from "./catalog.mjs";

const searchInput = document.getElementById("agent-search");
const categoryFilters = document.getElementById("category-filters");
const agentGrid = document.getElementById("agent-grid");
const resultCount = document.getElementById("result-count");
const dialog = document.getElementById("agent-dialog");
const dialogContent = document.getElementById("dialog-content");
const closeDialog = document.getElementById("close-dialog");

const state = {
  query: "",
  category: "All",
};

function escapeHtml(value) {
  const entities = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };

  return String(value).replace(/[&<>"']/g, (character) => entities[character]);
}

function agentCard(agent) {
  const capabilities = agent.capabilities
    .slice(0, 2)
    .map((capability) => `<span>${escapeHtml(capability)}</span>`)
    .join("");

  return `
    <article class="agent-card">
      <div class="agent-card-top">
        <span class="agent-icon accent-${escapeHtml(agent.accent)}" aria-hidden="true">${escapeHtml(agent.icon)}</span>
        <span class="price-badge">${escapeHtml(agent.price)}</span>
      </div>
      <p class="agent-publisher">${escapeHtml(agent.publisher)}</p>
      <h3>${escapeHtml(agent.name)}</h3>
      <p class="agent-tagline">${escapeHtml(agent.tagline)}</p>
      <div class="capability-list">${capabilities}</div>
      <div class="agent-card-footer">
        <span class="rating" aria-label="Rated ${agent.rating} out of 5">★ ${agent.rating} <span>(${agent.reviews.toLocaleString("en-US")})</span></span>
        <button class="button button-secondary" type="button" data-agent-id="${escapeHtml(agent.id)}">View agent</button>
      </div>
    </article>`;
}

function renderCategories() {
  categoryFilters.innerHTML = categories
    .map(
      (category) => `
        <button
          class="category-chip${state.category === category ? " active" : ""}"
          type="button"
          data-category="${escapeHtml(category)}"
          aria-pressed="${state.category === category}"
        >${escapeHtml(category)}</button>`,
    )
    .join("");
}

function renderAgents() {
  const filteredAgents = filterAgents(state);
  resultCount.textContent = `${filteredAgents.length} ${filteredAgents.length === 1 ? "agent" : "agents"}`;

  if (filteredAgents.length === 0) {
    agentGrid.innerHTML = `
      <div class="empty-state">
        <h3>No agents found</h3>
        <p>Try another search or category.</p>
        <button class="button button-primary" type="button" data-clear-filters>Clear filters</button>
      </div>`;
    return;
  }

  agentGrid.innerHTML = filteredAgents.map(agentCard).join("");
}

function appendMessage(role, text, agentName) {
  const messages = document.getElementById("chat-messages");
  if (!messages) {
    return;
  }

  const message = document.createElement("div");
  message.className = `chat-message ${role}`;

  const label = document.createElement("span");
  label.className = "message-label";
  label.textContent = role === "user" ? "You" : agentName;

  const body = document.createElement("p");
  body.textContent = text;

  message.append(label, body);
  messages.append(message);
  messages.scrollTop = messages.scrollHeight;
}

function openAgent(id) {
  const agent = getAgent(id);
  if (!agent) {
    return;
  }

  const capabilities = agent.capabilities
    .map((capability) => `<li>${escapeHtml(capability)}</li>`)
    .join("");

  dialogContent.innerHTML = `
    <div class="dialog-hero">
      <span class="agent-icon agent-icon-large accent-${escapeHtml(agent.accent)}" aria-hidden="true">${escapeHtml(agent.icon)}</span>
      <div>
        <p class="agent-publisher">${escapeHtml(agent.publisher)}</p>
        <h2 id="dialog-title">${escapeHtml(agent.name)}</h2>
        <p>${escapeHtml(agent.tagline)}</p>
      </div>
    </div>
    <div class="dialog-body">
      <p class="dialog-description">${escapeHtml(agent.description)}</p>
      <div class="detail-meta">
        <span>${escapeHtml(agent.category)}</span>
        <span>★ ${agent.rating} (${agent.reviews.toLocaleString("en-US")})</span>
        <span>${escapeHtml(agent.price)}</span>
      </div>
      <h3>What it can do</h3>
      <ul class="detail-capabilities">${capabilities}</ul>
      <section class="demo-chat" aria-labelledby="demo-chat-title">
        <div class="demo-chat-header">
          <div>
            <p class="eyebrow">Interactive demo</p>
            <h3 id="demo-chat-title">Chat with ${escapeHtml(agent.name)}</h3>
          </div>
          <span class="demo-badge">Simulated</span>
        </div>
        <div id="chat-messages" class="chat-messages" aria-live="polite"></div>
        <form id="chat-form" class="chat-form">
          <label class="sr-only" for="chat-input">Message ${escapeHtml(agent.name)}</label>
          <input id="chat-input" name="message" type="text" placeholder="Ask ${escapeHtml(agent.name)} something" autocomplete="off" required>
          <button class="button button-primary" type="submit">Send</button>
        </form>
        <p class="demo-note">Demo only. Responses are simulated locally; no data is sent to a model.</p>
      </section>
    </div>`;

  dialog.showModal();
  appendMessage(
    "assistant",
    `Hi! I’m ${agent.name}. Send a message to see a simulated response.`,
    agent.name,
  );

  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");

  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = chatInput.value.trim();
    if (!message) {
      return;
    }

    appendMessage("user", message, agent.name);
    chatInput.value = "";
    window.setTimeout(() => appendMessage("assistant", agent.demoReply, agent.name), 350);
  });
}

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderAgents();
});

categoryFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) {
    return;
  }

  state.category = button.dataset.category;
  renderCategories();
  renderAgents();
});

agentGrid.addEventListener("click", (event) => {
  const agentButton = event.target.closest("[data-agent-id]");
  if (agentButton) {
    openAgent(agentButton.dataset.agentId);
    return;
  }

  if (event.target.closest("[data-clear-filters]")) {
    state.query = "";
    state.category = "All";
    searchInput.value = "";
    renderCategories();
    renderAgents();
  }
});

closeDialog.addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

dialog.addEventListener("close", () => {
  dialogContent.innerHTML = "";
});

renderCategories();
renderAgents();

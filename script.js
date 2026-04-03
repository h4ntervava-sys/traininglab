const PRESETS = [
  {
    id: "arena-ready",
    name: "Arena Ready",
    summary: "Equilibrio entre aim, edit e fight para entrar competitivo.",
    blocks: [
      { title: "Warmup inicial", duration: 8 * 60, tag: "Build", goal: "Ajustar mao e movimentacao", description: "Corra, pule, edite estruturas simples e acerte tiros curtos para entrar no ritmo." },
      { title: "Treino de mira", duration: 10 * 60, tag: "Aim", goal: "Ganhar consistencia no flick e tracking", description: "Trabalhe alvo pequeno, spray controlado e reacao em mudancas de direcao." },
      { title: "Edicao e retake", duration: 8 * 60, tag: "Edit", goal: "Aumentar velocidade com limpeza", description: "Repita edit reset, cone flip, wall replace e retakes sem perder precisao." },
      { title: "Build fight final", duration: 10 * 60, tag: "Fight", goal: "Aplicar sob pressao", description: "Simule trocas intensas, jogue por altura e finalize com decisao." }
    ]
  },
  {
    id: "mechanics-burst",
    name: "Mechanics Burst",
    summary: "Sessao curta e agressiva para dias de treino rapido.",
    blocks: [
      { title: "Micro warmup", duration: 5 * 60, tag: "Mental", goal: "Entrar focado e leve", description: "Respire, alinhe postura e solte a mao sem buscar velocidade maxima." },
      { title: "Edit race", duration: 12 * 60, tag: "Edit", goal: "Explodir consistencia de edicao", description: "Treine sequencias limpas, sem spam, mantendo o reset com controle." },
      { title: "Piece control", duration: 12 * 60, tag: "Build", goal: "Dominar angulos e caixas", description: "Pratique entradas, cones, paredes e right hand peek em fluxo." }
    ]
  },
  {
    id: "clutch-endgame",
    name: "Clutch Endgame",
    summary: "Foco em tomada de decisao e sobrevivencia nos momentos finais.",
    blocks: [
      { title: "Rotacao aquecida", duration: 6 * 60, tag: "Mental", goal: "Ler o mapa e o ritmo", description: "Treine rotacao limpa, economia de material e posicionamento seguro." },
      { title: "Pressure aim", duration: 10 * 60, tag: "Aim", goal: "Atirar com calma no caos", description: "Trabalhe mira em alvo movel imaginando pressao de endgame." },
      { title: "Box fight reset", duration: 10 * 60, tag: "Fight", goal: "Resetar e punir rapido", description: "Pratique troca curta, reset e punish em janelas pequenas." },
      { title: "Endgame execution", duration: 10 * 60, tag: "Build", goal: "Fechar partida vivo", description: "Combine tarp, layer control e finalizacao sem afobacao." }
    ]
  }
];

const DEFAULT_CUSTOMIZATION = {
  appName: "H4nter Training Lab",
  subtitle: "Training planner for Fortnite players",
  heroTitle: "Treino estruturado para evoluir com consistencia.",
  heroDescription: "Organize sua rotina, acompanhe o desempenho e registre cada sessao em uma interface mais limpa, objetiva e pronta para publicacao.",
  accentColor: "#7dd3c7"
};

const STORAGE_KEY = "h4nter-training-lab-state";

const state = {
  presetId: PRESETS[0].id,
  routine: cloneBlocks(PRESETS[0].blocks),
  currentIndex: 0,
  secondsLeft: PRESETS[0].blocks[0].duration,
  isRunning: true,
  sessions: [],
  streak: 0,
  customization: { ...DEFAULT_CUSTOMIZATION }
};

const presetGrid = document.getElementById("preset-grid");
const routineList = document.getElementById("routine-list");
const historyList = document.getElementById("history-list");
const totalTimePill = document.getElementById("total-time-pill");
const progressPill = document.getElementById("progress-pill");
const timerDisplay = document.getElementById("timer-display");
const timerLabel = document.getElementById("timer-label");
const timerPhase = document.getElementById("timer-phase");
const goalTitle = document.getElementById("goal-title");
const goalText = document.getElementById("goal-text");
const energyLevel = document.getElementById("energy-level");
const currentBlockName = document.getElementById("current-block-name");
const sessionsCount = document.getElementById("sessions-count");
const trainedTime = document.getElementById("trained-time");
const streakCount = document.getElementById("streak-count");
const activePresetLabel = document.getElementById("active-preset-label");
const toggleTimerButton = document.getElementById("toggle-timer");
const skipBlockButton = document.getElementById("skip-block");
const startRoutineButton = document.getElementById("start-routine");
const focusModeButton = document.getElementById("focus-mode");
const resetDataButton = document.getElementById("reset-data");
const customBlockForm = document.getElementById("custom-block-form");
const restorePresetButton = document.getElementById("restore-preset");
const sessionForm = document.getElementById("session-form");
const sessionScore = document.getElementById("session-score");
const sessionScoreLabel = document.getElementById("session-score-label");
const sessionNote = document.getElementById("session-note");
const customizationForm = document.getElementById("customization-form");
const resetCustomizationButton = document.getElementById("reset-customization");

const brandName = document.getElementById("brand-name");
const brandSubtitle = document.getElementById("brand-subtitle");
const brandMark = document.getElementById("brand-mark");
const heroEyebrow = document.getElementById("hero-eyebrow");
const heroTitle = document.getElementById("hero-title");
const heroDescription = document.getElementById("hero-description");
const footerCopy = document.getElementById("footer-copy");
const sidebarLinks = Array.from(document.querySelectorAll(".sidebar-link"));

const customizationInputs = {
  appName: document.getElementById("custom-app-name"),
  subtitle: document.getElementById("custom-subtitle"),
  heroTitle: document.getElementById("custom-hero-title"),
  heroDescription: document.getElementById("custom-hero-description"),
  accentColor: document.getElementById("custom-accent")
};

let timerId;

function cloneBlocks(blocks) {
  return blocks.map((block) => ({ ...block }));
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function formatMinutes(totalSeconds) {
  return `${Math.round(totalSeconds / 60)} min`;
}

function getPresetDuration(blocks) {
  return blocks.reduce((sum, block) => sum + block.duration, 0);
}

function getActivePreset() {
  return PRESETS.find((preset) => preset.id === state.presetId) ?? PRESETS[0];
}

function getCurrentBlock() {
  return state.routine[state.currentIndex] ?? null;
}

function getEnergyLabel() {
  const block = getCurrentBlock();
  if (!block) return "Fim";
  const ratio = state.secondsLeft / block.duration;
  if (ratio > 0.66) return "Alta";
  if (ratio > 0.33) return "Media";
  return "Clutch";
}

function setCustomizationInputs() {
  customizationInputs.appName.value = state.customization.appName;
  customizationInputs.subtitle.value = state.customization.subtitle;
  customizationInputs.heroTitle.value = state.customization.heroTitle;
  customizationInputs.heroDescription.value = state.customization.heroDescription;
  customizationInputs.accentColor.value = state.customization.accentColor;
}

function applyCustomization() {
  const { appName, subtitle, heroTitle: heroMain, heroDescription: heroText, accentColor } = state.customization;
  document.title = appName;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute("content", `${appName} organiza rotinas de treino de Fortnite com sessao guiada, historico e controle de desempenho.`);
  }

  brandName.textContent = appName;
  brandSubtitle.textContent = subtitle;
  brandMark.textContent = appName.trim().charAt(0).toUpperCase() || "H";
  heroEyebrow.textContent = appName;
  heroTitle.textContent = heroMain;
  heroDescription.textContent = heroText;
  if (footerCopy) {
    footerCopy.textContent = `${appName} foi preparado para deploy estatico gratuito e pode ser publicado sem backend.`;
  }
  document.documentElement.style.setProperty("--brand-accent", accentColor);
  document.documentElement.style.setProperty("--brand-accent-strong", accentColor);
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    presetId: state.presetId,
    routine: state.routine,
    sessions: state.sessions,
    streak: state.streak,
    customization: state.customization
  }));
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;

  try {
    const parsed = JSON.parse(raw);
    if (parsed.presetId) state.presetId = parsed.presetId;
    if (Array.isArray(parsed.routine) && parsed.routine.length > 0) state.routine = parsed.routine;
    if (Array.isArray(parsed.sessions)) state.sessions = parsed.sessions;
    if (typeof parsed.streak === "number") state.streak = parsed.streak;
    if (parsed.customization) {
      state.customization = { ...DEFAULT_CUSTOMIZATION, ...parsed.customization };
    }
    state.currentIndex = 0;
    state.secondsLeft = state.routine[0]?.duration ?? 0;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function renderPresets() {
  presetGrid.innerHTML = "";

  PRESETS.forEach((preset) => {
    const card = document.createElement("article");
    card.className = `preset-card${preset.id === state.presetId ? " active" : ""}`;
    card.innerHTML = `
      <h3>${preset.name}</h3>
      <p>${preset.summary}</p>
      <small>${preset.blocks.length} blocos - ${formatMinutes(getPresetDuration(preset.blocks))}</small>
    `;
    card.addEventListener("click", () => applyPreset(preset.id));
    presetGrid.appendChild(card);
  });
}

function renderRoutine() {
  routineList.innerHTML = "";

  if (state.routine.length === 0) {
    routineList.innerHTML = '<div class="empty-state">Adicione um bloco para montar sua rotina.</div>';
    return;
  }

  state.routine.forEach((block, index) => {
    const card = document.createElement("article");
    const isActive = index === state.currentIndex;
    const isCompleted = index < state.currentIndex;
    card.className = `routine-card${isActive ? " active" : ""}${isCompleted ? " completed" : ""}`;
    card.innerHTML = `
      <button class="routine-card__remove" type="button" aria-label="Remover bloco">x</button>
      <div class="routine-card__top">
        <h3 class="routine-card__title">${block.title}</h3>
        <span class="routine-card__duration">${formatMinutes(block.duration)}</span>
      </div>
      <span class="routine-card__tag">${block.tag}</span>
      <p class="routine-card__text">${block.description}</p>
    `;

    card.addEventListener("click", () => {
      state.currentIndex = index;
      state.secondsLeft = state.routine[state.currentIndex].duration;
      state.isRunning = true;
      toggleTimerButton.textContent = "Pausar";
      syncUI();
    });

    card.querySelector(".routine-card__remove").addEventListener("click", (event) => {
      event.stopPropagation();
      removeBlock(index);
    });

    routineList.appendChild(card);
  });
}

function renderHistory() {
  historyList.innerHTML = "";

  if (state.sessions.length === 0) {
    historyList.innerHTML = '<div class="empty-state">Ainda nao ha sessoes salvas. Termine uma rotina e registre seu resultado.</div>';
    return;
  }

  state.sessions.slice(0, 5).forEach((session) => {
    const card = document.createElement("article");
    card.className = "history-card";
    card.innerHTML = `
      <div class="history-card__top">
        <strong>${session.dateLabel}</strong>
        <span class="history-card__score">${session.score}/10</span>
      </div>
      <p>${session.note || "Sem anotacoes nesta sessao."}</p>
      <small>${session.presetName} - ${session.durationLabel}</small>
    `;
    historyList.appendChild(card);
  });
}

function updateSummaryStats() {
  const totalSeconds = state.sessions.reduce((sum, session) => sum + session.totalDuration, 0);
  sessionsCount.textContent = String(state.sessions.length);
  trainedTime.textContent = formatMinutes(totalSeconds);
  streakCount.textContent = `${state.streak} dias`;
  activePresetLabel.textContent = getActivePreset().name;
}

function syncUI() {
  const block = getCurrentBlock();
  const totalDuration = getPresetDuration(state.routine);
  const progressBlock = state.routine.length === 0 ? 0 : Math.min(state.currentIndex + 1, state.routine.length);

  applyCustomization();
  totalTimePill.textContent = `${formatMinutes(totalDuration)} totais`;
  progressPill.textContent = `${progressBlock} / ${state.routine.length} blocos`;
  renderPresets();
  renderRoutine();
  renderHistory();
  updateSummaryStats();

  if (!block) {
    timerLabel.textContent = "Sem blocos";
    timerDisplay.textContent = "00:00";
    timerPhase.textContent = "Monte uma rotina";
    goalTitle.textContent = "Adicione um bloco";
    goalText.textContent = "Use o criador para montar sua propria sessao ou restaure um preset.";
    energyLevel.textContent = "Nula";
    currentBlockName.textContent = "Nenhum";
    document.querySelector(".timer-ring").style.setProperty("--progress", "0%");
    saveState();
    return;
  }

  const progress = ((block.duration - state.secondsLeft) / block.duration) * 100;
  timerLabel.textContent = block.title;
  timerDisplay.textContent = formatTime(state.secondsLeft);
  timerPhase.textContent = state.isRunning ? "Treino em andamento" : "Sessao pausada";
  goalTitle.textContent = block.goal;
  goalText.textContent = block.description;
  energyLevel.textContent = getEnergyLabel();
  currentBlockName.textContent = block.title;
  document.querySelector(".timer-ring").style.setProperty("--progress", `${Math.max(progress, 0)}%`);
  saveState();
}

function applyPreset(presetId) {
  const preset = PRESETS.find((item) => item.id === presetId);
  if (!preset) return;
  state.presetId = preset.id;
  state.routine = cloneBlocks(preset.blocks);
  state.currentIndex = 0;
  state.secondsLeft = state.routine[0].duration;
  state.isRunning = true;
  toggleTimerButton.textContent = "Pausar";
  syncUI();
}

function removeBlock(index) {
  state.routine.splice(index, 1);

  if (state.routine.length === 0) {
    state.currentIndex = 0;
    state.secondsLeft = 0;
    state.isRunning = false;
    toggleTimerButton.textContent = "Iniciar";
    syncUI();
    return;
  }

  if (state.currentIndex >= state.routine.length) {
    state.currentIndex = state.routine.length - 1;
  }

  state.secondsLeft = state.routine[state.currentIndex].duration;
  syncUI();
}

function moveToNextBlock() {
  if (state.currentIndex < state.routine.length - 1) {
    state.currentIndex += 1;
    state.secondsLeft = state.routine[state.currentIndex].duration;
    syncUI();
    return;
  }

  state.isRunning = false;
  timerLabel.textContent = "Rotina concluida";
  timerDisplay.textContent = "GG";
  timerPhase.textContent = "Pronto para registrar";
  goalTitle.textContent = "Sessao finalizada";
  goalText.textContent = "Preencha a nota abaixo para salvar essa sessao no historico.";
  toggleTimerButton.textContent = "Reiniciar";
  document.querySelector(".timer-ring").style.setProperty("--progress", "100%");
}

function tick() {
  if (!state.isRunning) return;
  const block = getCurrentBlock();
  if (!block) return;

  if (state.secondsLeft > 0) {
    state.secondsLeft -= 1;
    syncUI();
    return;
  }

  moveToNextBlock();
}

function ensureTimer() {
  clearInterval(timerId);
  timerId = setInterval(tick, 1000);
}

function getTodayLabel() {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short" }).format(new Date());
}

function calculateStreak() {
  if (state.sessions.length === 0) return 1;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const lastDate = new Date(state.sessions[0].dateIso);
  lastDate.setHours(0, 0, 0, 0);

  const diffDays = Math.round((today - lastDate) / 86400000);
  if (diffDays === 0) return state.streak;
  if (diffDays === 1) return state.streak + 1;
  return 1;
}

function addCustomBlock(event) {
  event.preventDefault();

  const title = document.getElementById("block-title").value.trim();
  const tag = document.getElementById("block-tag").value;
  const duration = Number(document.getElementById("block-duration").value);
  const goal = document.getElementById("block-goal").value.trim();
  const description = document.getElementById("block-description").value.trim();

  if (!title || !goal || !description) return;

  state.routine.push({ title, tag, duration, goal, description });
  customBlockForm.reset();
  document.getElementById("block-duration").value = "600";
  syncUI();
}

function saveSession(event) {
  event.preventDefault();

  const score = Number(sessionScore.value);
  const note = sessionNote.value.trim();
  const totalDuration = getPresetDuration(state.routine);
  state.streak = calculateStreak();
  state.sessions.unshift({
    score,
    note,
    totalDuration,
    durationLabel: formatMinutes(totalDuration),
    dateLabel: getTodayLabel(),
    dateIso: new Date().toISOString(),
    presetName: getActivePreset().name
  });
  state.sessions = state.sessions.slice(0, 12);
  sessionForm.reset();
  sessionScore.value = "8";
  sessionScoreLabel.textContent = "8/10";
  syncUI();
}

function saveCustomization(event) {
  event.preventDefault();

  state.customization = {
    appName: customizationInputs.appName.value.trim() || DEFAULT_CUSTOMIZATION.appName,
    subtitle: customizationInputs.subtitle.value.trim() || DEFAULT_CUSTOMIZATION.subtitle,
    heroTitle: customizationInputs.heroTitle.value.trim() || DEFAULT_CUSTOMIZATION.heroTitle,
    heroDescription: customizationInputs.heroDescription.value.trim() || DEFAULT_CUSTOMIZATION.heroDescription,
    accentColor: customizationInputs.accentColor.value || DEFAULT_CUSTOMIZATION.accentColor
  };

  syncUI();
}

function resetCustomization() {
  state.customization = { ...DEFAULT_CUSTOMIZATION };
  setCustomizationInputs();
  syncUI();
}

toggleTimerButton.addEventListener("click", () => {
  if (toggleTimerButton.textContent === "Reiniciar") {
    state.currentIndex = 0;
    state.secondsLeft = state.routine[0]?.duration ?? 0;
    state.isRunning = true;
    toggleTimerButton.textContent = "Pausar";
    syncUI();
    ensureTimer();
    return;
  }

  if (!getCurrentBlock()) return;

  state.isRunning = !state.isRunning;
  toggleTimerButton.textContent = state.isRunning ? "Pausar" : "Continuar";
  syncUI();
});

skipBlockButton.addEventListener("click", moveToNextBlock);

startRoutineButton.addEventListener("click", () => {
  if (!getCurrentBlock()) return;
  state.currentIndex = 0;
  state.secondsLeft = state.routine[0].duration;
  state.isRunning = true;
  toggleTimerButton.textContent = "Pausar";
  syncUI();
  ensureTimer();
});

focusModeButton.addEventListener("click", () => {
  document.body.classList.toggle("focus-mode");
  focusModeButton.textContent = document.body.classList.contains("focus-mode") ? "Sair do foco" : "Modo foco";
});

resetDataButton.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  state.presetId = PRESETS[0].id;
  state.routine = cloneBlocks(PRESETS[0].blocks);
  state.currentIndex = 0;
  state.secondsLeft = state.routine[0].duration;
  state.isRunning = true;
  state.sessions = [];
  state.streak = 0;
  state.customization = { ...DEFAULT_CUSTOMIZATION };
  toggleTimerButton.textContent = "Pausar";
  setCustomizationInputs();
  syncUI();
});

restorePresetButton.addEventListener("click", () => applyPreset(state.presetId));
customBlockForm.addEventListener("submit", addCustomBlock);
sessionForm.addEventListener("submit", saveSession);
customizationForm.addEventListener("submit", saveCustomization);
resetCustomizationButton.addEventListener("click", resetCustomization);

sessionScore.addEventListener("input", () => {
  sessionScoreLabel.textContent = `${sessionScore.value}/10`;
});

sidebarLinks.forEach((link) => {
  link.addEventListener("click", () => {
    sidebarLinks.forEach((item) => item.classList.remove("sidebar-link--active"));
    link.classList.add("sidebar-link--active");
  });
});

loadState();
setCustomizationInputs();
syncUI();
ensureTimer();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {
      // Ignora falha silenciosamente para manter o app leve em ambiente local.
    });
  });
}

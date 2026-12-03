const STORAGE_KEY = "it-compass-state-v1";

const ROUTES = {
  explore: { label: "สำรวจเส้นทาง", title: "ต้นไม่อาชีพ" },
  skills: { label: "แผนที่ทักษะ", title: "Skill constellation" },
  roadmap: { label: "เส้นทางเรียนรู้", title: "Learning roadmap" },
  saved: { label: "อาชีพที่บันทึก", title: "Your shortlist" }
};

const DEFAULT_STATE = {
  path: ["it-career"],
  selectedCareer: null,
  skillCareer: "frontend",
  roadmapCareer: "frontend",
  saved: [],
  completed: {},
  hours: 10,
  compareA: "frontend",
  compareB: "data-scientist"
};

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!stored || typeof stored !== "object") return { ...DEFAULT_STATE };
    const next = { ...DEFAULT_STATE, ...stored };
    const pathIds = Array.isArray(next.path) ? next.path : DEFAULT_STATE.path;
    const lastId = pathIds[pathIds.length - 1];
    next.path = TREE_INDEX[lastId] ? TREE_INDEX[lastId].path.map(node => node.id) : [...DEFAULT_STATE.path];
    next.saved = Array.isArray(next.saved) ? next.saved.filter(id => CAREERS[id]) : [];
    next.completed = next.completed && typeof next.completed === "object" ? next.completed : {};
    next.skillCareer = CAREERS[next.skillCareer] ? next.skillCareer : DEFAULT_STATE.skillCareer;
    next.roadmapCareer = CAREERS[next.roadmapCareer] ? next.roadmapCareer : DEFAULT_STATE.roadmapCareer;
    next.compareA = CAREERS[next.compareA] ? next.compareA : DEFAULT_STATE.compareA;
    next.compareB = CAREERS[next.compareB] ? next.compareB : DEFAULT_STATE.compareB;
    next.hours = Math.min(20, Math.max(4, Number(next.hours) || 10));
    next.selectedCareer = CAREERS[next.selectedCareer] ? next.selectedCareer : null;
    return next;
  } catch {
    return { ...DEFAULT_STATE };
  }
}

const state = loadState();
let currentView = "explore";
let activeCareerFilter = "all";
let showAllCareers = false;
let selectedSkillIndex = 0;
let treeZoom = 1;
let toastTimer = null;

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

function icon(name, className = "") {
  return `<svg class="icon ${className}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function categoryVars(categoryKey, prefix = "career") {
  const category = getCategory(categoryKey);
  return `--${prefix}-color:${category.color};--${prefix}-text:${category.text};--${prefix}-soft:${category.soft}`;
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    return;
  }
}

function getRoute() {
  const route = window.location.hash.replace("#", "");
  return ROUTES[route] ? route : "explore";
}

function navigate(route) {
  if (!ROUTES[route]) route = "explore";
  if (window.location.hash === `#${route}`) {
    handleRoute();
  } else {
    window.location.hash = route;
  }
}

function handleRoute() {
  currentView = getRoute();
  $$(".view").forEach(view => view.classList.toggle("active", view.dataset.view === currentView));
  $$(".nav-item").forEach(item => {
    const active = item.dataset.route === currentView;
    item.classList.toggle("active", active);
    if (active) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
  $("#breadcrumbCurrent").textContent = ROUTES[currentView].label;
  document.title = `${ROUTES[currentView].label} · IT Compass`;
  closeMobileMenu();
  if (currentView === "skills") renderSkills();
  if (currentView === "roadmap") renderRoadmap();
  if (currentView === "saved") renderSaved();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openMobileMenu() {
  $("#sidebar").classList.add("open");
  $("#mobileBackdrop").classList.add("show");
}

function closeMobileMenu() {
  $("#sidebar").classList.remove("open");
  $("#mobileBackdrop").classList.remove("show");
}

function showToast(message) {
  const toast = $("#toast");
  toast.innerHTML = `${icon("check")}<span>${escapeHtml(message)}</span>`;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function goToNode(nodeId) {
  const item = TREE_INDEX[nodeId];
  if (!item) return;
  state.path = item.path.map(node => node.id);
  state.selectedCareer = item.node.children ? null : nodeId;
  saveState();
  renderDecision();
  renderTree();
  updateSidebar();
}

function selectCareer(careerId, options = {}) {
  if (!CAREERS[careerId]) return;
  state.path = getCareerPath(careerId);
  state.selectedCareer = careerId;
  state.skillCareer = careerId;
  state.roadmapCareer = careerId;
  selectedSkillIndex = 0;
  saveState();
  renderAll();
  if (!options.keepView) navigate("explore");
  if (options.scroll !== false) {
    requestAnimationFrame(() => {
      $("#explorer")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
}

function resetPath() {
  state.path = ["it-career"];
  state.selectedCareer = null;
  saveState();
  renderDecision();
  renderTree();
  updateSidebar();
  showToast("เริ่มเส้นทางใหม่แล้ว");
}

function toggleSave(careerId) {
  if (!CAREERS[careerId]) return;
  const index = state.saved.indexOf(careerId);
  if (index >= 0) {
    state.saved.splice(index, 1);
    showToast(`นำ ${CAREERS[careerId].name} ออกจากรายการโปรดแล้ว`);
  } else {
    state.saved.push(careerId);
    showToast(`บันทึก ${CAREERS[careerId].name} แล้ว`);
  }
  saveState();
  renderDecision();
  renderCareerGrid();
  renderSaved();
  updateSidebar();
}

function renderDecision() {
  const currentId = state.path[state.path.length - 1];
  const item = TREE_INDEX[currentId];
  if (!item) return;
  const node = item.node;
  const isLeaf = !node.children || node.children.length === 0;
  const category = getCategory(node.category);

  $("#stepNumber").textContent = Math.min(item.level + 1, 3);
  $("#decisionTitle").textContent = isLeaf ? "พบเส้นทางที่ใช่ของคุณ" : "เลือกหมวดที่อยากสำรวจ";
  $("#backButton").disabled = state.path.length === 1;

  $("#decisionBreadcrumbs").innerHTML = item.path.map((pathNode, index) => {
    const separator = index > 0 ? '<span class="crumb-separator">›</span>' : "";
    const current = index === item.path.length - 1 ? "current" : "";
    return `${separator}<button class="crumb ${current}" data-crumb="${pathNode.id}" title="${escapeHtml(pathNode.th)}">${escapeHtml(pathNode.name)}</button>`;
  }).join("");

  $$("#decisionBreadcrumbs [data-crumb]").forEach(button => {
    button.addEventListener("click", () => goToNode(button.dataset.crumb));
  });

  const content = $("#decisionContent");
  if (!isLeaf) {
    content.innerHTML = `
      <div class="question-label">${icon("sparkles")} LEVEL ${item.level} · คำถามสำหรับคุณ</div>
      <h4 class="decision-question">${escapeHtml(node.question)}</h4>
      <p class="decision-description">${escapeHtml(node.description)}</p>
      <div class="choices">
        ${node.children.map((child, index) => {
          const childCategory = getCategory(child.category);
          return `
            <button class="choice" data-choice="${child.id}" style="--choice-color:${childCategory.color};--choice-text:${childCategory.text};--choice-soft:${childCategory.soft}">
              <span class="choice-letter">${String.fromCharCode(65 + index)}</span>
              <span class="choice-copy">
                <strong>${escapeHtml(child.name)}</strong>
                <small>${escapeHtml(child.th)} — ${escapeHtml(child.description)}</small>
              </span>
              ${icon("arrow-right")}
            </button>
          `;
        }).join("")}
      </div>
      <div class="decision-tip">${icon("sparkles")}<span>ไม่มีคำตอบที่ผิด เพียงเลือกสิ่งที่อยากลองก่อน แล้วกลับมาดูได้ทุกเมื่อ</span></div>
    `;
    $$("#decisionContent [data-choice]").forEach(button => {
      button.addEventListener("click", () => goToNode(button.dataset.choice));
    });
    return;
  }

  const career = CAREERS[node.id];
  if (!career) return;
  const saved = state.saved.includes(career.id);
  content.innerHTML = `
    <div class="career-result" style="--result-color:${category.color};--result-text:${category.text};--result-soft:${category.soft}">
      <div class="result-top">
        <span class="result-icon">${icon(career.icon)}</span>
        <div><span class="result-label">CAREER MATCH · ${escapeHtml(category.label)}</span><h4>${escapeHtml(career.name)}</h4></div>
      </div>
      <p class="result-thai">${escapeHtml(career.th)}</p>
      <p class="result-description">${escapeHtml(career.description)}</p>
      <div class="result-metrics">
        <div class="result-metric"><small>เงินเดือนประมาณการ</small><strong>${escapeHtml(career.salary)} / เดือน</strong></div>
        <div class="result-metric"><small>ความต้องการในตลาด</small><strong>${escapeHtml(career.demand)}</strong></div>
      </div>
      <div class="result-tags">${career.tags.map(tag => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
      <div class="result-actions">
        <button class="button button-primary" data-action="roadmap">ดูเส้นทางเรียนรู้ ${icon("arrow-right")}</button>
        <button class="button button-outline save-career ${saved ? "is-saved" : ""}" data-action="save" aria-label="${saved ? "นำออกจากรายการโปรด" : "บันทึกอาชีพ"}">${icon("bookmark")}</button>
      </div>
      <button class="text-button" data-action="skills" style="margin-top:9px">ดูแผนที่ทักษะของสายนี้ →</button>
    </div>
  `;
  $$("#decisionContent [data-action]").forEach(button => {
    button.addEventListener("click", () => {
      if (button.dataset.action === "save") toggleSave(career.id);
      if (button.dataset.action === "roadmap") {
        state.roadmapCareer = career.id;
        saveState();
        navigate("roadmap");
      }
      if (button.dataset.action === "skills") {
        state.skillCareer = career.id;
        selectedSkillIndex = 0;
        saveState();
        navigate("skills");
      }
    });
  });
}

const TREE_LAYOUT = (() => {
  const positions = {};
  const xByLevel = [82, 305, 555, 895];
  TREE_LEAVES.forEach((leaf, index) => {
    positions[leaf.node.id] = { x: xByLevel[leaf.level], y: 66 + index * 50 };
  });
  function place(node) {
    if (positions[node.id]) return positions[node.id];
    const children = node.children || [];
    children.forEach(place);
    const childPositions = children.map(child => positions[child.id]);
    const minY = Math.min(...childPositions.map(position => position.y));
    const maxY = Math.max(...childPositions.map(position => position.y));
    positions[node.id] = { x: xByLevel[TREE_INDEX[node.id].level], y: (minY + maxY) / 2 };
    return positions[node.id];
  }
  place(TREE);
  return positions;
})();

function nodeDimensions(item) {
  if (item.level === 0) return { width: 150, height: 46 };
  if (item.level === 1) return { width: 172, height: 46 };
  if (item.level === 2) return { width: 150, height: 46 };
  return { width: 206, height: 46 };
}

function renderTree() {
  const svg = $("#careerTree");
  const pathIds = new Set(state.path);
  const currentId = state.path[state.path.length - 1];
  const levelNames = ["ROOT", "CATEGORY", "SPECIALTY", "CAREER"];

  const levels = [0, 1, 2, 3].map(level => {
    const item = TREE_NODES.find(entry => entry.level === level);
    const x = TREE_LAYOUT[item.node.id].x;
    return `
      <text class="tree-level-label" x="${x}" y="17" text-anchor="middle">LEVEL ${level}</text>
      <text class="tree-level-sub" x="${x}" y="31" text-anchor="middle">${levelNames[level]}</text>
    `;
  }).join("");

  const edges = TREE_NODES.flatMap(item => {
    if (!item.node.children) return [];
    const from = TREE_LAYOUT[item.node.id];
    const fromSize = nodeDimensions(item);
    return item.node.children.map(child => {
      const to = TREE_LAYOUT[child.id];
      const toItem = TREE_INDEX[child.id];
      const toSize = nodeDimensions(toItem);
      const x1 = from.x + fromSize.width / 2;
      const y1 = from.y;
      const x2 = to.x - toSize.width / 2;
      const y2 = to.y;
      const middle = (x1 + x2) / 2;
      const active = pathIds.has(item.node.id) && pathIds.has(child.id);
      return `<path class="tree-edge ${active ? "active" : ""}" d="M${x1},${y1} C${middle},${y1} ${middle},${y2} ${x2},${y2}"/>`;
    });
  }).join("");

  const nodes = TREE_NODES.map(item => {
    const node = item.node;
    const position = TREE_LAYOUT[node.id];
    const size = nodeDimensions(item);
    const isLeaf = !node.children;
    const isRoot = item.level === 0;
    const isCurrent = node.id === currentId;
    const inPath = pathIds.has(node.id);
    const classes = [
      "tree-node",
      isRoot ? "root" : "",
      isLeaf ? "leaf" : "",
      inPath ? "in-path" : "",
      isCurrent ? "current" : ""
    ].filter(Boolean).join(" ");
    const labelSize = isLeaf ? 9.2 : 10.2;
    return `
      <g class="${classes}" data-node="${node.id}" transform="translate(${position.x},${position.y})" tabindex="0" role="button" aria-label="${escapeHtml(node.name)} — ${escapeHtml(node.th)}">
        <rect x="${-size.width / 2}" y="${-size.height / 2}" width="${size.width}" height="${size.height}" rx="10"/>
        <text class="node-name" x="0" y="-2" text-anchor="middle" style="font-size:${labelSize}px">${escapeHtml(node.name)}</text>
        <text class="node-thai" x="0" y="11" text-anchor="middle">${escapeHtml(node.th)}</text>
      </g>
    `;
  }).join("");

  svg.innerHTML = `
    <defs>
      <filter id="nodeShadow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#24324d" flood-opacity="0.08"/>
      </filter>
    </defs>
    <g id="treeScene" transform="translate(550 350) scale(${treeZoom}) translate(-550 -350)">
      ${levels}
      <g filter="url(#nodeShadow)">${edges}</g>
      ${nodes}
    </g>
  `;

  $$("#careerTree [data-node]").forEach(node => {
    const activate = () => goToNode(node.dataset.node);
    node.addEventListener("click", activate);
    node.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activate();
      }
    });
  });
}

function updateTreeZoom(nextZoom) {
  treeZoom = Math.min(1.5, Math.max(0.7, nextZoom));
  const scene = $("#treeScene");
  if (scene) scene.setAttribute("transform", `translate(550 350) scale(${treeZoom}) translate(-550 -350)`);
}

function careerCard(career) {
  const category = getCategory(career.category);
  const saved = state.saved.includes(career.id);
  return `
    <article class="career-card" data-career="${career.id}" style="${categoryVars(career.category)}">
      <div class="career-card-top">
        <span class="career-icon">${icon(career.icon)}</span>
        <button class="bookmark-button ${saved ? "saved" : ""}" data-save="${career.id}" aria-label="${saved ? "นำออกจากรายการโปรด" : "บันทึกอาชีพ"}">${icon("bookmark")}</button>
      </div>
      <h3><button class="career-title-button" data-open-career="${career.id}" aria-label="เปิดเส้นทาง ${escapeHtml(career.name)}">${escapeHtml(career.name)}</button></h3>
      <span class="career-thai">${escapeHtml(career.th)}</span>
      <p>${escapeHtml(career.description)}</p>
      <div class="career-tags">${career.tags.slice(0, 3).map(tag => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
      <div class="career-card-footer">
        <div class="salary"><strong>${escapeHtml(career.salary)}</strong>ต่อเดือน (ประมาณการ)</div>
        <div class="demand">
          <span class="demand-bars">${[1, 2, 3, 4, 5].map(level => `<i class="${level <= career.demandLevel ? "filled" : ""}"></i>`).join("")}</span>
          ${escapeHtml(career.demand)}
        </div>
      </div>
    </article>
  `;
}

function visibleCareers() {
  if (activeCareerFilter === "all") {
    return showAllCareers ? CAREER_LIST : FEATURED_CAREERS.map(id => CAREERS[id]);
  }
  return CAREER_LIST.filter(career => career.category === activeCareerFilter);
}

function renderCareerGrid() {
  const careers = visibleCareers();
  $("#careerGrid").innerHTML = careers.map(careerCard).join("");
  $$("#careerFilters .chip").forEach(chip => {
    chip.classList.toggle("active", chip.dataset.filter === activeCareerFilter);
  });
}

function bindCareerCards(container) {
  container.addEventListener("click", event => {
    const saveButton = event.target.closest("[data-save]");
    if (saveButton) {
      event.stopPropagation();
      toggleSave(saveButton.dataset.save);
      return;
    }
    const card = event.target.closest("[data-career]");
    if (card) selectCareer(card.dataset.career);
  });
}

function populateCareerSelects() {
  const options = CAREER_LIST.map(career => `<option value="${career.id}">${escapeHtml(career.name)} — ${escapeHtml(career.th)}</option>`).join("");
  $("#skillCareerSelect").innerHTML = options;
  $("#roadmapCareerSelect").innerHTML = options;
  $("#compareA").innerHTML = options;
  $("#compareB").innerHTML = options;
}

function currentSkillCareer() {
  return CAREERS[state.skillCareer] || CAREERS.frontend;
}

function wrapLabel(label, maxChars = 15) {
  const words = label.split(" ");
  const lines = [];
  let line = "";
  words.forEach(word => {
    if (`${line} ${word}`.trim().length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = `${line} ${word}`.trim();
    }
  });
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

function renderSkills() {
  const career = currentSkillCareer();
  const category = getCategory(career.category);
  state.skillCareer = career.id;
  $("#skillCareerSelect").value = career.id;
  selectedSkillIndex = Math.min(selectedSkillIndex, career.skills.length - 1);

  $("#skillCareerSummary").innerHTML = `
    <div class="summary-icon" style="${categoryVars(career.category, "summary")}">${icon(career.icon)}</div>
    <div class="summary-copy">
      <h2>${escapeHtml(career.name)}</h2>
      <p>${escapeHtml(career.longDescription)}</p>
    </div>
    <div class="summary-metrics">
      <div><strong>${career.skills.length}</strong><small>ทักษะหลัก</small></div>
      <div><strong>${formatWeeks(career.skills.reduce((sum, skill) => sum + skill.weeks, 0))}</strong><small>เวลาโดยประมาณ</small></div>
      <div><strong>${escapeHtml(career.salary)}</strong><small>ต่อเดือน</small></div>
    </div>
  `;
  $("#skillCareerSummary").setAttribute("style", categoryVars(career.category, "summary"));

  const center = { x: 390, y: 260 };
  const total = career.skills.length;
  const positions = career.skills.map((skill, index) => {
    const angle = (-90 + index * (360 / total)) * Math.PI / 180;
    return {
      x: center.x + Math.cos(angle) * 258,
      y: center.y + Math.sin(angle) * 174
    };
  });

  const lines = positions.map((position, index) => {
    const active = index === selectedSkillIndex;
    return `<line class="skill-map-line ${active ? "active" : ""}" x1="${center.x}" y1="${center.y}" x2="${position.x}" y2="${position.y}"/>`;
  }).join("");

  const centerLabel = wrapLabel(career.name, 16);
  const centerText = centerLabel.map((line, index) => `<text class="skill-map-center-text" x="${center.x}" y="${center.y - 4 + index * 14}">${escapeHtml(line)}</text>`).join("");

  const nodes = career.skills.map((skill, index) => {
    const position = positions[index];
    const selected = index === selectedSkillIndex;
    const label = wrapLabel(skill.name, 14);
    const startY = position.y - (label.length - 1) * 5 - 1;
    const text = label.map((line, lineIndex) => `<text x="${position.x}" y="${startY + lineIndex * 11}">${escapeHtml(line)}</text>`).join("");
    return `
      <g class="skill-map-node ${selected ? "selected" : ""}" data-skill-index="${index}" tabindex="0" role="button" aria-label="${escapeHtml(skill.name)} ระดับ ${skill.level}">
        <circle cx="${position.x}" cy="${position.y}" r="40"/>
        ${text}
        <text class="skill-level-text" x="${position.x}" y="${position.y + 22}">${skill.level}% priority</text>
      </g>
    `;
  }).join("");

  $("#skillMap").setAttribute("style", categoryVars(career.category, "map"));
  $("#skillMap").innerHTML = `
    ${lines}
    <circle class="skill-map-center-outer" cx="${center.x}" cy="${center.y}" r="76"/>
    <circle class="skill-map-center" cx="${center.x}" cy="${center.y}" r="59"/>
    ${centerText}
    <text class="skill-map-center-sub" x="${center.x}" y="${center.y + 32}">YOUR CAREER</text>
    ${nodes}
  `;

  $$("#skillMap [data-skill-index]").forEach(node => {
    const activate = () => {
      selectedSkillIndex = Number(node.dataset.skillIndex);
      renderSkills();
    };
    node.addEventListener("click", activate);
    node.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activate();
      }
    });
  });

  const selectedSkill = career.skills[selectedSkillIndex];
  $("#skillDetail").setAttribute("style", categoryVars(career.category, "detail"));
  $("#skillDetail").innerHTML = `
    <div class="skill-detail-icon">${icon(career.icon)}</div>
    <span class="panel-kicker">SELECTED SKILL</span>
    <h3>${escapeHtml(selectedSkill.name)}</h3>
    <p>${escapeHtml(selectedSkill.desc)}</p>
    <div class="level-header"><span>ระดับความสำคัญสำหรับอาชีพนี้</span><strong>${selectedSkill.level}%</strong></div>
    <div class="level-bar"><i style="--level:${selectedSkill.level}%"></i></div>
    <div class="skill-detail-meta">
      <div class="skill-meta-box"><small>เวลาเรียนรู้</small><strong>${selectedSkill.weeks} สัปดาห์</strong></div>
      <div class="skill-meta-box"><small>แหล่งเรียนรู้แนะนำ</small><strong>${escapeHtml(selectedSkill.resource)}</strong></div>
    </div>
  `;

  $("#skillCountBadge").textContent = `${career.skills.length} skills`;
  $("#skillList").innerHTML = career.skills.map((skill, index) => `
    <button class="skill-row ${index === selectedSkillIndex ? "selected" : ""}" data-skill-row="${index}" style="${categoryVars(career.category, "row")}">
      <span class="skill-row-index">${String(index + 1).padStart(2, "0")}</span>
      <span class="skill-row-copy"><strong>${escapeHtml(skill.name)}</strong><small>${skill.weeks} สัปดาห์ · ${escapeHtml(skill.resource)}</small></span>
      <span class="skill-row-level">${skill.level}%</span>
    </button>
  `).join("");

  $$("#skillList [data-skill-row]").forEach(button => {
    button.addEventListener("click", () => {
      selectedSkillIndex = Number(button.dataset.skillRow);
      renderSkills();
    });
  });
}

function currentRoadmapCareer() {
  return CAREERS[state.roadmapCareer] || CAREERS.frontend;
}

function buildPhases(career) {
  const definitions = [
    { title: "ตั้งฐานให้แน่น", description: "เข้าใจ concept และเครื่องมือหลักก่อนลงมือสร้าง", skills: career.skills.slice(0, 2) },
    { title: "ลงมือสร้างของจริง", description: "ฝึกประยุกต์ใช้และทำโปรเจกต์เล็ก ๆ เป็นของตัวเอง", skills: career.skills.slice(2, 4) },
    { title: "เจาะลึกและเชื่อมระบบ", description: "เพิ่มทักษะเฉพาะทางและทำความเข้าใจภาพรวม", skills: career.skills.slice(4, 5) },
    { title: "พร้อมเข้าสู่งานจริง", description: "สมบูรณ์แบบพอร์ตโฟลิโอและท้าทายตัวเองกับโปรเจกต์ขนาดใหญ่", skills: career.skills.slice(5) }
  ];
  return definitions.filter(phase => phase.skills.length > 0);
}

function completedSkills(careerId) {
  return new Set(state.completed[careerId] || []);
}

function renderRoadmap() {
  const career = currentRoadmapCareer();
  const category = getCategory(career.category);
  const phases = buildPhases(career);
  const completed = completedSkills(career.id);
  const totalWeeks = career.skills.reduce((sum, skill) => sum + skill.weeks, 0);
  const estimatedWeeks = Math.max(4, Math.ceil(totalWeeks * 10 / state.hours));
  const progress = Math.round((completed.size / career.skills.length) * 100);
  state.roadmapCareer = career.id;
  $("#roadmapCareerSelect").value = career.id;
  $("#hoursRange").value = state.hours;
  $("#hoursValue").textContent = state.hours;
  $("#hoursRange").style.setProperty("--range-progress", `${((state.hours - 4) / 16) * 100}%`);

  $("#roadmapSummary").innerHTML = `
    <div class="summary-card">${icon("graduation")}<small>ทักษะที่ต้องเรียน</small><strong>${career.skills.length}<span>skills</span></strong><p>เรียงตามเส้นทางที่แนะนำ</p></div>
    <div class="summary-card">${icon("clock")}<small>ระยะเวลาโดยประมาณ</small><strong>${estimatedWeeks}<span>สัปดาห์</span></strong><p>ที่ ${state.hours} ชั่วโมงต่อสัปดาห์</p></div>
    <div class="summary-card">${icon("target")}<small>เป้าหมายสัปดาห์นี้</small><strong>${state.hours}<span>ชั่วโมง</span></strong><p>≈ ${Math.round(state.hours * 60 / 5)} เซสชัน 25 นาที</p></div>
    <div class="summary-card progress-summary">${icon("chart")}<small>ความคืบหน้า</small><strong>${progress}<span>%</span></strong><p>${completed.size} จาก ${career.skills.length} ทักษะ</p></div>
  `;

  $("#roadmapTimeline").innerHTML = phases.map((phase, phaseIndex) => {
    const phaseWeeks = phase.skills.reduce((sum, skill) => sum + skill.weeks, 0);
    const phaseComplete = phase.skills.every(skill => completed.has(skill.name));
    return `
      <div class="phase ${phaseComplete ? "complete" : ""}">
        <div class="phase-number">${phaseComplete ? icon("check") : String(phaseIndex + 1).padStart(2, "0")}</div>
        <div class="phase-card">
          <div class="phase-head">
            <div><h4>${escapeHtml(phase.title)}</h4><p>${escapeHtml(phase.description)}</p></div>
            <span class="phase-duration">${phaseWeeks} สัปดาห์</span>
          </div>
          <div class="topic-list">
            ${phase.skills.map(skill => {
              const done = completed.has(skill.name);
              return `
                <button class="topic ${done ? "done" : ""}" data-topic="${escapeHtml(skill.name)}" aria-pressed="${done}">
                  <span class="topic-check">${icon("check")}</span>
                  <span class="topic-copy"><strong class="topic-name">${escapeHtml(skill.name)}</strong><small>${escapeHtml(skill.resource)}</small></span>
                  <span class="topic-weeks">${skill.weeks} สัปดาห์</span>
                </button>
              `;
            }).join("")}
          </div>
          <div class="phase-footer"><button class="text-button" data-complete-phase="${phaseIndex}">${phaseComplete ? "ยกเลิกการจบเฟสนี้" : "ทำเครื่องหมายจบเฟสนี้"}</button></div>
        </div>
      </div>
    `;
  }).join("");

  $("#roadmapProject").setAttribute("style", categoryVars(career.category, "project"));
  $("#roadmapProject").innerHTML = `
    <span class="panel-kicker">CAPSTONE PROJECT</span>
    <div class="project-visual">${icon(career.icon)}</div>
    <h3>โปรเจกต์หลังจบเส้นทาง</h3>
    <p>${escapeHtml(career.project)}</p>
    <div class="project-points">
      <div class="project-point">${icon("check")}<span>กำหนด scope และuser flow ให้ชัดเจน</span></div>
      <div class="project-point">${icon("check")}<span>สร้าง prototype แล้วทดสอบกับผู้ใช้จริง</span></div>
      <div class="project-point">${icon("check")}<span>ปรับคุณภาพ เขียน README และนำเสนอผลงาน</span></div>
    </div>
  `;

  $("#roadmapResources").innerHTML = `
    <span class="panel-kicker">LEARNING RESOURCES</span>
    <h3>แหล่งเรียนรู้แนะนำ</h3>
    <p>เริ่มจากหนึ่งแหล่งที่เหมาะกับสไตล์การเรียนรู้ของคุณ แล้วค่อยเติมจากอีกแหล่ง</p>
    <div class="resource-tags">${career.resources.map(resource => `<span>${escapeHtml(resource)}</span>`).join("")}</div>
  `;

  updateSidebar();
}

function toggleTopic(skillName) {
  const career = currentRoadmapCareer();
  const completed = completedSkills(career.id);
  if (completed.has(skillName)) completed.delete(skillName);
  else completed.add(skillName);
  state.completed[career.id] = [...completed];
  saveState();
  renderRoadmap();
}

function togglePhase(phaseIndex) {
  const career = currentRoadmapCareer();
  const phase = buildPhases(career)[phaseIndex];
  if (!phase) return;
  const completed = completedSkills(career.id);
  const shouldComplete = !phase.skills.every(skill => completed.has(skill.name));
  phase.skills.forEach(skill => {
    if (shouldComplete) completed.add(skill.name);
    else completed.delete(skill.name);
  });
  state.completed[career.id] = [...completed];
  saveState();
  renderRoadmap();
  showToast(shouldComplete ? "เยี่ยมชม! จบหนึ่งเฟสแล้ว" : "กลับมาเริ่มเฟสนี้ใหม่ได้เสมอ");
}

function downloadRoadmap() {
  const career = currentRoadmapCareer();
  const phases = buildPhases(career);
  const totalWeeks = career.skills.reduce((sum, skill) => sum + skill.weeks, 0);
  const estimatedWeeks = Math.max(4, Math.ceil(totalWeeks * 10 / state.hours));
  const lines = [
    `IT COMPASS — LEARNING ROADMAP`,
    `${career.name} (${career.th})`,
    `เวลาโดยประมาณ: ${estimatedWeeks} สัปดาห์ · ${state.hours} ชั่วโมง/สัปดาห์`,
    "",
    ...phases.flatMap((phase, index) => [
      `เฟส ${index + 1}: ${phase.title}`,
      phase.description,
      ...phase.skills.map(skill => `  [ ] ${skill.name} — ${skill.weeks} สัปดาห์ · ${skill.resource}`),
      ""
    ]),
    `Capstone Project: ${career.project}`,
    "",
    "หมายเหตุ: ข้อมูลเป็นค่าประมาณเพื่อการวางแผนการเรียนรู้"
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `it-compass-${career.id}-roadmap.txt`;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("ดาวน์โหลดแผนการเรียนรู้แล้ว");
}

function renderSaved() {
  const savedCareers = state.saved.map(id => CAREERS[id]).filter(Boolean);
  if (savedCareers.length > 0) {
    $("#savedContent").innerHTML = `
      <div class="section-heading" style="margin-top:0">
        <div><span class="section-kicker">SAVED ROLES</span><h2>รายการโปรดของคุณ (${savedCareers.length})</h2></div>
      </div>
      <div class="career-grid saved-grid">${savedCareers.map(careerCard).join("")}</div>
    `;
  } else {
    $("#savedContent").innerHTML = `
      <div class="empty-state">
        <div>
          <span class="empty-icon">${icon("bookmark")}</span>
          <h3>ยังไม่มีอาชีพในรายการโปรด</h3>
          <p>กดไอคอน bookmark บนการ์ดอาชีพหรือหน้าผลลัพธ์ เพื่อเก็บสายที่สนใจและกลับมาเปรียบเทียบได้ภายหลัง</p>
          <button class="button button-primary" data-empty-explore>ไปสำรวจเส้นทาง ${icon("arrow-right")}</button>
        </div>
      </div>
    `;
    $("#savedContent [data-empty-explore]").addEventListener("click", () => navigate("explore"));
  }

  $("#compareA").value = state.compareA;
  $("#compareB").value = state.compareB;
  renderCompare();
  updateSidebar();
}

function renderCompare() {
  const careerA = CAREERS[state.compareA] || CAREERS.frontend;
  const careerB = CAREERS[state.compareB] || CAREERS["data-scientist"];
  const categoryA = getCategory(careerA.category);
  const categoryB = getCategory(careerB.category);
  const weeksA = careerA.skills.reduce((sum, skill) => sum + skill.weeks, 0);
  const weeksB = careerB.skills.reduce((sum, skill) => sum + skill.weeks, 0);
  const topSkills = career => career.skills.slice(0, 4).map(skill => `<span>${escapeHtml(skill.name)}</span>`).join("");

  $("#compareTable").innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>หัวข้อการเปรียบเทียบ</th>
          <th><div class="compare-career"><span class="career-icon" style="${categoryVars(careerA.category)}">${icon(careerA.icon)}</span><span><strong>${escapeHtml(careerA.name)}</strong><small>${escapeHtml(careerA.th)}</small></span></div></th>
          <th><div class="compare-career"><span class="career-icon" style="${categoryVars(careerB.category)}">${icon(careerB.icon)}</span><span><strong>${escapeHtml(careerB.name)}</strong><small>${escapeHtml(careerB.th)}</small></span></div></th>
        </tr>
      </thead>
      <tbody>
        <tr><td>หมวดงาน</td><td>${escapeHtml(categoryA.label)}</td><td>${escapeHtml(categoryB.label)}</td></tr>
        <tr><td>เงินเดือนประมาณการ</td><td>${escapeHtml(careerA.salary)} / เดือน</td><td>${escapeHtml(careerB.salary)} / เดือน</td></tr>
        <tr><td>ความต้องการ</td><td>${escapeHtml(careerA.demand)}</td><td>${escapeHtml(careerB.demand)}</td></tr>
        <tr><td>ทักษะสำคัญ</td><td><div class="compare-skills">${topSkills(careerA)}</div></td><td><div class="compare-skills">${topSkills(careerB)}</div></td></tr>
        <tr><td>เวลาเรียนรู้รวม</td><td>${formatWeeks(weeksA)}</td><td>${formatWeeks(weeksB)}</td></tr>
        <tr><td>โปรเจกต์แนะนำ</td><td>${escapeHtml(careerA.project)}</td><td>${escapeHtml(careerB.project)}</td></tr>
      </tbody>
    </table>
  `;
}

function updateSidebar() {
  $("#savedCount").textContent = state.saved.length;
  const career = currentRoadmapCareer();
  const completed = completedSkills(career.id);
  const progress = Math.round((completed.size / career.skills.length) * 100);
  $("#sidebarProgress").style.width = `${progress}%`;
  $("#sidebarProgressText").textContent = progress > 0
    ? `${career.name} · ${progress}%`
    : "เริ่มต้นเส้นทางของคุณ";
}

function renderSearchResults(query) {
  const results = $("#searchResults");
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    results.hidden = true;
    results.innerHTML = "";
    return;
  }
  const matches = CAREER_LIST.filter(career => {
    const category = getCategory(career.category);
    const haystack = [career.name, career.th, career.description, career.branch, category.label, ...career.tags]
      .join(" ")
      .toLowerCase();
    return haystack.includes(normalized);
  }).slice(0, 6);

  if (matches.length === 0) {
    results.innerHTML = '<div class="search-empty">ไม่พบอาชีพที่ค้นหา ลองคำว่า Web, Data หรือ Cloud</div>';
  } else {
    results.innerHTML = matches.map(career => {
      const category = getCategory(career.category);
      return `
        <button class="search-result" data-search-career="${career.id}">
          <span class="result-icon" style="color:${category.color};background:${category.soft}">${icon(career.icon)}</span>
          <span><strong>${escapeHtml(career.name)}</strong><small>${escapeHtml(career.th)}</small></span>
        </button>
      `;
    }).join("");
  }
  results.hidden = false;
}

function openHelp() {
  $("#helpModal").hidden = false;
  document.body.style.overflow = "hidden";
  $("#closeHelp").focus();
}

function closeHelp() {
  $("#helpModal").hidden = true;
  document.body.style.overflow = "";
}

function renderAll() {
  renderDecision();
  renderTree();
  renderCareerGrid();
  renderSkills();
  renderRoadmap();
  renderSaved();
  updateSidebar();
}

function init() {
  populateCareerSelects();
  renderAll();
  handleRoute();

  $("#backButton").addEventListener("click", () => {
    if (state.path.length > 1) goToNode(state.path[state.path.length - 2]);
  });
  $("#resetButton").addEventListener("click", resetPath);
  $("#zoomIn").addEventListener("click", () => updateTreeZoom(treeZoom + 0.1));
  $("#zoomOut").addEventListener("click", () => updateTreeZoom(treeZoom - 0.1));
  $("#zoomFit").addEventListener("click", () => updateTreeZoom(1));

  $("#startExplore").addEventListener("click", () => {
    $("#explorer").scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => $("#decisionContent button")?.focus({ preventScroll: true }), 450);
  });
  $("#showAllCareers").addEventListener("click", () => {
    showAllCareers = true;
    activeCareerFilter = "all";
    renderCareerGrid();
    $(".careers-heading").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $("#careerFilters").addEventListener("click", event => {
    const chip = event.target.closest("[data-filter]");
    if (!chip) return;
    activeCareerFilter = chip.dataset.filter;
    renderCareerGrid();
  });

  bindCareerCards($("#careerGrid"));
  bindCareerCards($("#savedContent"));

  $("#skillCareerSelect").addEventListener("change", event => {
    state.skillCareer = event.target.value;
    selectedSkillIndex = 0;
    saveState();
    renderSkills();
  });

  $("#roadmapCareerSelect").addEventListener("change", event => {
    state.roadmapCareer = event.target.value;
    saveState();
    renderRoadmap();
  });

  $("#hoursRange").addEventListener("input", event => {
    state.hours = Number(event.target.value);
    saveState();
    renderRoadmap();
  });

  $("#roadmapTimeline").addEventListener("click", event => {
    const topic = event.target.closest("[data-topic]");
    if (topic) {
      toggleTopic(topic.dataset.topic);
      return;
    }
    const phase = event.target.closest("[data-complete-phase]");
    if (phase) togglePhase(Number(phase.dataset.completePhase));
  });

  $("#downloadRoadmap").addEventListener("click", downloadRoadmap);
  $("#exploreMore").addEventListener("click", () => navigate("explore"));

  $("#compareA").addEventListener("change", event => {
    if (event.target.value === state.compareB) state.compareB = state.compareA;
    state.compareA = event.target.value;
    saveState();
    renderSaved();
  });
  $("#compareB").addEventListener("change", event => {
    if (event.target.value === state.compareA) state.compareA = state.compareB;
    state.compareB = event.target.value;
    saveState();
    renderSaved();
  });

  $("#careerSearch").addEventListener("input", event => renderSearchResults(event.target.value));
  $("#careerSearch").addEventListener("keydown", event => {
    if (event.key === "Enter") {
      const first = $("#searchResults [data-search-career]");
      if (first) {
        selectCareer(first.dataset.searchCareer);
        $("#careerSearch").value = "";
        renderSearchResults("");
        $("#careerSearch").blur();
      }
    }
    if (event.key === "Escape") {
      renderSearchResults("");
      $("#careerSearch").blur();
    }
  });
  $("#searchResults").addEventListener("click", event => {
    const result = event.target.closest("[data-search-career]");
    if (!result) return;
    selectCareer(result.dataset.searchCareer);
    $("#careerSearch").value = "";
    renderSearchResults("");
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".search-box")) renderSearchResults("");
  });

  $("#menuButton").addEventListener("click", openMobileMenu);
  $("#mobileBackdrop").addEventListener("click", closeMobileMenu);
  $$(".nav-item").forEach(item => item.addEventListener("click", closeMobileMenu));

  $("#helpButton").addEventListener("click", openHelp);
  $("#closeHelp").addEventListener("click", closeHelp);
  $("#helpModal").addEventListener("click", event => {
    if (event.target === $("#helpModal")) closeHelp();
  });
  $("#helpStart").addEventListener("click", () => {
    closeHelp();
    navigate("explore");
    $("#explorer").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.addEventListener("keydown", event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      $("#careerSearch").focus();
    }
    if (event.key === "Escape") {
      closeHelp();
      closeMobileMenu();
      renderSearchResults("");
    }
  });

  window.addEventListener("hashchange", handleRoute);
}

init();

/* =====================================================================
   PedatorE — Roblox Script Hub & YouTube Music Corner (v2)
   - Nâng cấp: Playlist "Danh sách kết hợp" (YouTube Mix đa dạng bài)
   - Nâng cấp: Tìm kiếm xoay vòng nhiều máy chủ + cache + tự phục hồi
   - Tài khoản mặc định: admin / admin (không cần email)
   ===================================================================== */

const STORAGE = {
  SCRIPTS: "pedatore_scripts_v1",
  USERS: "pedatore_users_v1",
  SESSION: "pedatore_session_v1",
  FAVS: "pedatore_favs_v1",
  COMMENTS: "pedatore_comments_v1",
  SETTINGS: "pedatore_settings_v1",
  QUEUE: "pedatore_queue_v1"
};

const DEFAULT_PIPED = [
  "https://pipedapi.kavin.rocks",
  "https://api.piped.private.coffee",
  "https://pipedapi.adminforge.de",
  "https://pipedapi.ducks.party",
  "https://pipedapi.r4fo.com",
  "https://pipedapi.leptons.xyz",
  "https://pipedapi.tokhmi.xyz"
];

const DEFAULT_INVIDIOUS = [
  "https://inv.nadeko.net",
  "https://invidious.nerdvpn.de",
  "https://inv.perditum.com",
  "https://invidious.f5.si",
  "https://yewtu.be",
  "https://invidious.privacyredirect.com"
];

const DEFAULT_SETTINGS = {
  logoPath: "logo.jpg",
  subtitle: "Tìm kiếm nhanh các script Roblox tiện ích, xem mã nguồn Luau rõ ràng và copy 1 chạm vào clipboard.",
  announcement: "",
  introEnabled: true,
  collabEnabled: true,
  autoFill: true,
  ytApiKey: "",
  pipedInstances: [...DEFAULT_PIPED],
  invidiousInstances: [...DEFAULT_INVIDIOUS]
};

// Dữ liệu dự phòng (dùng khi mở file:// trực tiếp không chạy được fetch scripts.json)
const FALLBACK_SCRIPTS = [
  {
    id: "fps-ping-hud",
    title: "FPS & Ping Overlay HUD",
    game: "Universal",
    version: "v1.4",
    status: "Hoạt động",
    author: "admin",
    createdAt: "2026-12-20",
    views: 184,
    copies: 96,
    tags: ["Universal", "GUI", "FPS", "Keyless"],
    description: "Bảng hiển thị FPS và Ping thời gian thực gọn nhẹ ở góc màn hình, hỗ trợ kéo thả vị trí và đổi màu theo độ mượt.",
    notes: "Đặt vào StarterPlayerScripts (LocalScript) hoặc thử nghiệm trong Roblox Studio.",
    code: `-- PedatorE Hub | FPS & Ping Overlay HUD (Luau)\nlocal Players = game:GetService("Players")\nlocal RunService = game:GetService("RunService")\nlocal Stats = game:GetService("Stats")\n\nlocal playerGui = Players.LocalPlayer:WaitForChild("PlayerGui")\nlocal old = playerGui:FindFirstChild("PedatorE_HUD")\nif old then old:Destroy() end\n\nlocal gui = Instance.new("ScreenGui", playerGui)\ngui.Name = "PedatorE_HUD"\ngui.ResetOnSpawn = false\n\nlocal frame = Instance.new("Frame", gui)\nframe.Size = UDim2.fromOffset(180, 54)\nframe.Position = UDim2.fromOffset(16, 16)\nframe.BackgroundColor3 = Color3.fromRGB(15, 18, 30)\nframe.Active = true\nframe.Draggable = true\nInstance.new("UICorner", frame).CornerRadius = UDim.new(0, 12)\n\nlocal label = Instance.new("TextLabel", frame)\nlabel.Size = UDim2.new(1, -16, 1, -8)\nlabel.Position = UDim2.fromOffset(8, 4)\nlabel.BackgroundTransparency = 1\nlabel.Font = Enum.Font.GothamBold\nlabel.TextSize = 14\nlabel.RichText = true\nlabel.TextColor3 = Color3.fromRGB(235, 240, 255)\n\nlocal frames, elapsed = 0, 0\nRunService.RenderStepped:Connect(function(dt)\n\tframes += 1; elapsed += dt\n\tif elapsed >= 0.5 then\n\t\tlocal fps = math.floor(frames / elapsed + 0.5)\n\t\tframes, elapsed = 0, 0\n\t\tlocal ping = 0\n\t\tpcall(function() ping = math.floor(Stats.Network.ServerStatsItem["Data Ping"]:GetValue()) end)\n\t\tlabel.Text = string.format("<font color='#a29bfe'>PedatorE</font>\\nFPS: %d | Ping: %dms", fps, ping)\n\tend\nend)`
  },
  {
    id: "smooth-camera-fov",
    title: "Smooth Camera FOV & Zoom",
    game: "Universal",
    version: "v1.2",
    status: "Hoạt động",
    author: "admin",
    createdAt: "2026-12-18",
    views: 142,
    copies: 71,
    tags: ["Universal", "Camera", "Tween"],
    description: "Chỉnh góc nhìn Camera (FOV) mượt mà bằng TweenService với phím tắt [, ], \\.",
    notes: "Phím ] tăng FOV, phím [ giảm FOV, phím \\ đặt lại 70.",
    code: `-- PedatorE Hub | Smooth Camera FOV\nlocal UIS = game:GetService("UserInputService")\nlocal TS = game:GetService("TweenService")\nlocal cam = workspace.CurrentCamera\nlocal target = cam.FieldOfView\n\nlocal function setFov(v)\n\ttarget = math.clamp(v, 40, 110)\n\tTS:Create(cam, TweenInfo.new(0.25), { FieldOfView = target }):Play()\nend\n\nUIS.InputBegan:Connect(function(i, gp)\n\tif gp then return end\n\tif i.KeyCode == Enum.KeyCode.RightBracket then setFov(target + 10)\n\telseif i.KeyCode == Enum.KeyCode.LeftBracket then setFov(target - 10)\n\telseif i.KeyCode == Enum.KeyCode.BackSlash then setFov(70) end\nend)`
  },
  {
    id: "sunset-shader-preset",
    title: "Evening Vibe Lighting Preset",
    game: "UI & Visuals",
    version: "v2.0",
    status: "Cập nhật mới",
    author: "admin",
    createdAt: "2026-12-23",
    views: 229,
    copies: 134,
    tags: ["Visuals", "Shader", "Lighting"],
    description: "Bộ ánh sáng hoàng hôn dịu mắt bằng Atmosphere, Bloom và ColorCorrection.",
    notes: "Không gây lag FPS, chạy tốt trong Roblox Studio.",
    code: `-- PedatorE Hub | Evening Vibe Lighting\nlocal L = game:GetService("Lighting")\nL.ClockTime = 17.6\nL.Brightness = 2.2\nL.Ambient = Color3.fromRGB(70, 62, 102)\nL.OutdoorAmbient = Color3.fromRGB(130, 108, 160)\n\nlocal function ensure(cls, name)\n\tlocal o = L:FindFirstChild(name) or Instance.new(cls, L)\n\to.Name = name\n\treturn o\nend\nlocal atmo = ensure("Atmosphere", "PedatorE_Atmo")\natmo.Density = 0.28; atmo.Haze = 1.4\nlocal bloom = ensure("BloomEffect", "PedatorE_Bloom")\nbloom.Intensity = 0.35; bloom.Size = 24`
  },
  {
    id: "day-night-cycle",
    title: "Day / Night Cycle Controller",
    game: "Tiện ích Studio",
    version: "v1.1",
    status: "Hoạt động",
    author: "admin",
    createdAt: "2026-12-15",
    views: 115,
    copies: 58,
    tags: ["Studio", "Server", "Cycle"],
    description: "Chu kỳ ngày & đêm mượt mà cho game Roblox Studio, dễ chỉnh tốc độ.",
    notes: "Đặt vào ServerScriptService.",
    code: `-- PedatorE Hub | Day/Night Cycle\nlocal L = game:GetService("Lighting")\nlocal RunService = game:GetService("RunService")\nlocal HOURS_PER_MIN = 2\nRunService.Heartbeat:Connect(function(dt)\n\tL.ClockTime = (L.ClockTime + (HOURS_PER_MIN / 60) * dt) % 24\nend)`
  },
  {
    id: "afk-timer-banner",
    title: "Idle / AFK Timer Notification",
    game: "Universal",
    version: "v1.0",
    status: "Demo",
    author: "admin",
    createdAt: "2026-12-12",
    views: 98,
    copies: 42,
    tags: ["Universal", "AFK", "Luau"],
    description: "Theo dõi thời gian người chơi không thao tác và gửi thông báo nhắc AFK.",
    notes: "Thích hợp làm tính năng cảnh báo nghỉ tay trong game.",
    code: `-- PedatorE Hub | AFK Reminder\nlocal UIS = game:GetService("UserInputService")\nlocal SG = game:GetService("StarterGui")\nlocal last, shown = os.clock(), false\nlocal function reset() last = os.clock(); shown = false end\nUIS.InputBegan:Connect(reset)\ntask.spawn(function()\n\twhile task.wait(5) do\n\t\tif os.clock() - last >= 120 and not shown then\n\t\t\tshown = true\n\t\t\tpcall(function() SG:SetCore("SendNotification", { Title = "PedatorE", Text = "Bạn đã AFK 2 phút!", Duration = 5 }) end)\n\t\tend\n\tend\nend)`
  },
  {
    id: "command-bar-ui-template",
    title: "Minimal Dark UI Panel Template",
    game: "UI & Visuals",
    version: "v1.3",
    status: "Hoạt động",
    author: "admin",
    createdAt: "2026-12-22",
    views: 167,
    copies: 89,
    tags: ["UI", "Template", "DarkMode"],
    description: "Khung GUI Dark Mode kéo thả, nhấn RightShift để ẩn/hiện.",
    notes: "Boilerplate sạch cho người học Luau UI.",
    code: `-- PedatorE Hub | Dark UI Template (RightShift để ẩn/hiện)\nlocal Players = game:GetService("Players")\nlocal UIS = game:GetService("UserInputService")\nlocal gui = Instance.new("ScreenGui", Players.LocalPlayer:WaitForChild("PlayerGui"))\ngui.ResetOnSpawn = false\nlocal panel = Instance.new("Frame", gui)\npanel.Size = UDim2.fromOffset(300, 170)\npanel.Position = UDim2.new(0.5, -150, 0.5, -85)\npanel.BackgroundColor3 = Color3.fromRGB(16, 19, 32)\npanel.Active = true; panel.Draggable = true\nInstance.new("UICorner", panel).CornerRadius = UDim.new(0, 14)\nUIS.InputBegan:Connect(function(i, gp)\n\tif not gp and i.KeyCode == Enum.KeyCode.RightShift then panel.Visible = not panel.Visible end\nend)`
  }
];

/* ===== STATE ===== */
let scripts = [];
let users = [];
let session = null;
let favs = [];
let comments = {};
let settings = { ...DEFAULT_SETTINGS };

let currentView = "home"; // home | fav | admin
let activeCategory = "Tất cả";
let activeScriptId = null;

// Music player & Mix state
let lastSearchResults = [];
let queue = [];
let queueIndex = -1;
let mixSeedTitle = "";
let mixLoading = false;
let shuffleOn = false;
let repeatOn = false;
let videoVisible = false;
let ytPlayer = null;
let activePlayMode = "none"; // none | audio | iframe
let ytProgressTimer = null;

// Network resilience: cache + cooldown + round-robin + abort sequence
const searchCache = new Map();       // queryLower -> { ts, items, sourceLabel }
const instanceCooldown = new Map();  // baseUrl -> expireTimestamp
let rrCursor = 0;
let searchSeq = 0;
let mixSeq = 0;
let playSeq = 0;

/* ===== HELPERS ===== */
const $ = (id) => document.getElementById(id);

function esc(str) {
  return String(str ?? "").replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

function safeUrl(url, fallback = "logo.jpg") {
  if (!url) return fallback;
  const trimmed = String(url).trim();
  if (/^(https?:\/\/|logo\.jpg$|\.\/|assets\/)/i.test(trimmed)) return trimmed;
  return fallback;
}

function toast(msg) {
  const box = $("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => el.remove(), 2900);
}

function readLS(key, def) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : def;
  } catch { return def; }
}

function writeLS(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

function fmtTime(sec) {
  if (!sec || !Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function mergeUniqueUrls(saved, defaults) {
  const out = [];
  [...(Array.isArray(saved) ? saved : []), ...defaults].forEach((u) => {
    const clean = String(u || "").trim().replace(/\/+$/, "");
    if (clean && !out.includes(clean)) out.push(clean);
  });
  return out;
}

async function hashPassword(pass) {
  const salted = `PedatorE::${pass}`;
  if (window.crypto && window.crypto.subtle) {
    try {
      const buf = new TextEncoder().encode(salted);
      const digest = await crypto.subtle.digest("SHA-256", buf);
      return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
    } catch {}
  }
  let h = 2166136261;
  for (let i = 0; i < salted.length; i++) {
    h ^= salted.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return "fnv_" + (h >>> 0).toString(16);
}

/* ===== INIT DATA ===== */
async function initData() {
  const savedSettings = readLS(STORAGE.SETTINGS, {});
  settings = {
    ...DEFAULT_SETTINGS,
    ...savedSettings,
    pipedInstances: mergeUniqueUrls(savedSettings.pipedInstances, DEFAULT_PIPED),
    invidiousInstances: mergeUniqueUrls(savedSettings.invidiousInstances, DEFAULT_INVIDIOUS)
  };
  favs = readLS(STORAGE.FAVS, []);
  comments = readLS(STORAGE.COMMENTS, {});
  queue = readLS(STORAGE.QUEUE, []);

  const savedScripts = readLS(STORAGE.SCRIPTS, null);
  if (Array.isArray(savedScripts) && savedScripts.length > 0) {
    scripts = savedScripts;
  } else {
    try {
      const res = await fetch("scripts.json", { cache: "no-store" });
      if (res.ok) {
        const remote = await res.json();
        scripts = Array.isArray(remote) && remote.length ? remote : structuredClone(FALLBACK_SCRIPTS);
      } else {
        scripts = structuredClone(FALLBACK_SCRIPTS);
      }
    } catch {
      scripts = structuredClone(FALLBACK_SCRIPTS);
    }
  }

  const savedUsers = readLS(STORAGE.USERS, null);
  if (Array.isArray(savedUsers) && savedUsers.length > 0) {
    users = savedUsers;
  } else {
    const adminHash = await hashPassword("admin");
    users = [{
      username: "admin",
      passHash: adminHash,
      role: "admin",
      banned: false,
      createdAt: todayStr()
    }];
    writeLS(STORAGE.USERS, users);
  }

  session = readLS(STORAGE.SESSION, null);
  if (session && !users.some((u) => u.username === session.username && !u.banned)) {
    session = null;
    writeLS(STORAGE.SESSION, null);
  }

  applyBranding();
  updateAuthUI();
  renderCategories();
  renderScripts();
  renderStats();
  renderQueue();
  $("mwAutoFillBtn").checked = Boolean(settings.autoFill);
}

function applyBranding() {
  const logo = safeUrl(settings.logoPath, "logo.jpg");
  document.querySelectorAll(".brand-img").forEach((img) => { img.src = logo; });
  $("heroSubtitle").textContent = settings.subtitle || DEFAULT_SETTINGS.subtitle;

  if (settings.announcement && settings.announcement.trim()) {
    $("announcementText").textContent = settings.announcement.trim();
    $("announcementBar").classList.remove("hidden");
  } else {
    $("announcementBar").classList.add("hidden");
  }
}

/* ===== INTRO & MUSIC PROMPT ===== */
let introTimers = [];
function clearIntroTimers() {
  introTimers.forEach(clearTimeout);
  introTimers = [];
}

function startIntroSequence(force = false) {
  clearIntroTimers();
  if (!settings.introEnabled && !force) {
    $("introOverlay").classList.add("hidden");
    openMusicPrompt();
    return;
  }

  const overlay = $("introOverlay");
  const stage = $("introStage");
  const wordmark = document.querySelector(".intro-wordmark");
  const pedator = $("introTextPedator");
  const letterE = $("introLetterE");
  const shock = $("introShockwave");
  const baby = $("introBabyReveal");

  overlay.classList.remove("hidden", "fade-out");
  wordmark.classList.remove("hide-up");
  pedator.classList.remove("show");
  letterE.classList.remove("fly-in");
  shock.classList.remove("boom");
  stage.classList.remove("shake");
  baby.classList.remove("show");
  void overlay.offsetWidth;

  introTimers.push(setTimeout(() => pedator.classList.add("show"), 120));
  introTimers.push(setTimeout(() => letterE.classList.add("fly-in"), 980));
  introTimers.push(setTimeout(() => {
    shock.classList.add("boom");
    stage.classList.add("shake");
  }, 1620));
  introTimers.push(setTimeout(() => {
    wordmark.classList.add("hide-up");
    baby.classList.add("show");
  }, 2400));
  introTimers.push(setTimeout(() => finishIntro(), 3950));
}

function finishIntro() {
  clearIntroTimers();
  const overlay = $("introOverlay");
  overlay.classList.add("fade-out");
  setTimeout(() => {
    overlay.classList.add("hidden");
    openMusicPrompt();
  }, 420);
}

function openMusicPrompt() {
  $("musicPromptModal").classList.remove("hidden");
}

function playCollabChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [392.0, 493.88, 587.33, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      const t = ctx.currentTime + idx * 0.1;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.12, t + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.58);
    });
  } catch {}
}

function handleMusicYes() {
  $("musicPromptModal").classList.add("hidden");
  playCollabChime();

  const openPlayer = () => {
    showMusicWidget(true);
    switchMwTab("search");
    $("mwSearchInput").focus();
    toast("Chế độ nhạc PedatorE × YouTube đã bật!");
  };

  if (settings.collabEnabled) {
    const co = $("collabOverlay");
    co.classList.remove("hidden");
    setTimeout(() => {
      co.classList.add("hidden");
      openPlayer();
    }, 2350);
  } else {
    openPlayer();
  }
}

function handleMusicNo() {
  $("musicPromptModal").classList.add("hidden");
  showMusicWidget(false);
}

/* ===== NAVIGATION ===== */
function goHome() {
  currentView = "home";
  $("homeView").classList.remove("hidden");
  $("adminView").classList.add("hidden");
  $("scriptModal").classList.add("hidden");
  $("authModal").classList.add("hidden");
  $("navHomeBtn").classList.add("active");
  $("navFavBtn").classList.remove("active");
  $("navAdminBtn").classList.remove("active");
  renderCategories();
  renderScripts();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goFavs() {
  currentView = "fav";
  $("homeView").classList.remove("hidden");
  $("adminView").classList.add("hidden");
  $("navHomeBtn").classList.remove("active");
  $("navFavBtn").classList.add("active");
  $("navAdminBtn").classList.remove("active");
  renderScripts();
}

function goAdmin() {
  if (!isAdmin()) {
    toast("Bạn cần đăng nhập tài khoản admin!");
    openAuthModal("login");
    return;
  }
  currentView = "admin";
  $("homeView").classList.add("hidden");
  $("adminView").classList.remove("hidden");
  $("navHomeBtn").classList.remove("active");
  $("navFavBtn").classList.remove("active");
  $("navAdminBtn").classList.add("active");
  refreshAdminData();
}

/* ===== SCRIPTS RENDER & SEARCH ===== */
function getCategories() {
  const set = new Set(["Tất cả"]);
  scripts.forEach((s) => { if (s.game) set.add(s.game); });
  return Array.from(set);
}

function renderCategories() {
  const box = $("categoryChips");
  const cats = getCategories();
  if (!cats.includes(activeCategory)) activeCategory = "Tất cả";
  box.innerHTML = cats.map((c) => `
    <button class="chip ${c === activeCategory ? "active" : ""}" data-cat="${esc(c)}" type="button">${esc(c)}</button>
  `).join("");
  box.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderCategories();
      renderScripts();
    });
  });
}

function statusClass(status) {
  if (status === "Cập nhật mới") return "status-new";
  if (status === "Demo") return "status-demo";
  if (status === "Đang bảo trì") return "status-maint";
  return "status-ok";
}

function renderStats() {
  const totalCopies = scripts.reduce((a, b) => a + (Number(b.copies) || 0), 0);
  const totalViews = scripts.reduce((a, b) => a + (Number(b.views) || 0), 0);
  $("statScripts").textContent = scripts.length;
  $("statCopies").textContent = totalCopies;
  $("statViews").textContent = totalViews;
  $("statUsers").textContent = users.length;
}

function renderScripts() {
  const q = $("scriptSearchInput").value.trim().toLowerCase();
  const sort = $("sortSelect").value;

  let list = scripts.filter((s) => {
    if (currentView === "fav" && !favs.includes(s.id)) return false;
    if (activeCategory !== "Tất cả" && s.game !== activeCategory && currentView === "home") return false;
    if (!q) return true;
    const hay = `${s.title} ${s.game} ${s.description} ${(s.tags || []).join(" ")} ${s.author}`.toLowerCase();
    return hay.includes(q);
  });

  if (sort === "views") list.sort((a, b) => (b.views || 0) - (a.views || 0));
  else if (sort === "copies") list.sort((a, b) => (b.copies || 0) - (a.copies || 0));
  else if (sort === "name") list.sort((a, b) => a.title.localeCompare(b.title, "vi"));
  else list.sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));

  const grid = $("scriptsGrid");
  if (!list.length) {
    grid.innerHTML = "";
    $("emptyState").classList.remove("hidden");
    return;
  }
  $("emptyState").classList.add("hidden");

  grid.innerHTML = list.map((s) => {
    const isFav = favs.includes(s.id);
    const tags = (s.tags || []).slice(0, 3).map((t) => `<span class="tag">#${esc(t)}</span>`).join("");
    return `
      <article class="script-card" data-id="${esc(s.id)}">
        <div class="card-top">
          <div class="badge-row">
            <span class="chip-badge">${esc(s.game)}</span>
            <span class="status-badge ${statusClass(s.status)}">${esc(s.status)}</span>
          </div>
          <button class="card-fav-btn ${isFav ? "faved" : ""}" data-fav="${esc(s.id)}" type="button" title="Yêu thích">${isFav ? "♥" : "♡"}</button>
        </div>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.description)}</p>
        <div class="tag-row">${tags}</div>
        <div class="card-foot">
          <span>@${esc(s.author)} • ${esc(s.version || "v1.0")}</span>
          <span>👁 ${s.views || 0} &nbsp; 📋 ${s.copies || 0}</span>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll(".script-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".card-fav-btn")) return;
      openScriptModal(card.dataset.id);
    });
  });

  grid.querySelectorAll(".card-fav-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFav(btn.dataset.fav);
    });
  });
}

function toggleFav(id) {
  if (favs.includes(id)) favs = favs.filter((x) => x !== id);
  else favs.push(id);
  writeLS(STORAGE.FAVS, favs);
  renderScripts();
  if (activeScriptId === id) {
    $("smLikeBtn").textContent = favs.includes(id) ? "♥ Đã thích" : "♡ Yêu thích";
  }
}

function highlightLua(code) {
  const safe = esc(code);
  return safe
    .replace(/(--.*$)/gm, '<span class="lua-cmt">$1</span>')
    .replace(/(&quot;[^&]*?&quot;|&#39;[^&]*?&#39;)/g, '<span class="lua-str">$1</span>')
    .replace(/\b(local|function|end|if|then|elseif|else|for|in|do|while|repeat|until|return|true|false|nil|and|or|not)\b/g, '<span class="lua-kw">$1</span>')
    .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="lua-num">$1</span>');
}

function openScriptModal(id) {
  const s = scripts.find((x) => x.id === id);
  if (!s) return;
  activeScriptId = id;
  s.views = (Number(s.views) || 0) + 1;
  writeLS(STORAGE.SCRIPTS, scripts);
  renderStats();
  renderScripts();

  $("smTitle").textContent = s.title;
  $("smGame").textContent = s.game;
  const st = $("smStatus");
  st.textContent = s.status;
  st.className = `status-badge ${statusClass(s.status)}`;
  $("smVersion").textContent = s.version || "v1.0";
  $("smAuthor").textContent = `@${s.author}`;
  $("smDate").textContent = s.createdAt || "";
  $("smViews").textContent = s.views;
  $("smCopies").textContent = s.copies || 0;
  $("smDesc").textContent = s.description;
  if (s.notes) {
    $("smNotes").textContent = `Ghi chú: ${s.notes}`;
    $("smNotes").classList.remove("hidden");
  } else {
    $("smNotes").classList.add("hidden");
  }
  $("smTags").innerHTML = (s.tags || []).map((t) => `<span class="tag">#${esc(t)}</span>`).join("");
  $("smCodeBlock").innerHTML = highlightLua(s.code);
  $("smLikeBtn").textContent = favs.includes(s.id) ? "♥ Đã thích" : "♡ Yêu thích";
  $("smCopyBtn").textContent = "📋 Copy Script";
  $("smAdminActions").classList.toggle("hidden", !isAdmin());

  renderComments(id);
  $("scriptModal").classList.remove("hidden");
}

async function copyTextSafe(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand("copy");
  ta.remove();
  return ok;
}

function renderComments(scriptId) {
  const list = comments[scriptId] || [];
  const box = $("smCommentsList");
  if (!list.length) {
    box.innerHTML = `<div class="muted small">Chưa có bình luận nào.</div>`;
    return;
  }
  box.innerHTML = list.map((c) => `
    <div class="comment-item">
      <strong>@${esc(c.user)}</strong> <span class="muted small">• ${esc(c.date)}</span>
      <div>${esc(c.text)}</div>
    </div>
  `).join("");
}

/* ===== AUTH ===== */
function isAdmin() {
  return Boolean(session && session.role === "admin");
}

function updateAuthUI() {
  if (session) {
    $("navAuthBtn").classList.add("hidden");
    $("userPill").classList.remove("hidden");
    $("userPillName").textContent = `@${session.username}`;
    $("userRoleBadge").textContent = session.role === "admin" ? "ADMIN" : "MEMBER";
    $("userRoleBadge").classList.toggle("admin", session.role === "admin");
    $("navAdminBtn").classList.toggle("hidden", session.role !== "admin");
  } else {
    $("navAuthBtn").classList.remove("hidden");
    $("userPill").classList.add("hidden");
    $("navAdminBtn").classList.add("hidden");
  }
}

function openAuthModal(tab = "login") {
  $("authError").classList.add("hidden");
  switchAuthTab(tab);
  $("authModal").classList.remove("hidden");
}

function switchAuthTab(tab) {
  const isLogin = tab === "login";
  $("tabLogin").classList.toggle("active", isLogin);
  $("tabRegister").classList.toggle("active", !isLogin);
  $("loginForm").classList.toggle("hidden", !isLogin);
  $("registerForm").classList.toggle("hidden", isLogin);
  $("authError").classList.add("hidden");
}

function showAuthError(msg) {
  $("authError").textContent = msg;
  $("authError").classList.remove("hidden");
}

async function handleLogin(e) {
  e.preventDefault();
  const username = $("loginUser").value.trim().toLowerCase();
  const pass = $("loginPass").value;
  const user = users.find((u) => u.username.toLowerCase() === username);
  if (!user) return showAuthError("Không tìm thấy tên đăng nhập này.");
  if (user.banned) return showAuthError("Tài khoản đã bị khóa bởi admin.");

  const h = await hashPassword(pass);
  if (h !== user.passHash) return showAuthError("Sai mật khẩu.");

  session = { username: user.username, role: user.role };
  writeLS(STORAGE.SESSION, session);
  updateAuthUI();
  $("authModal").classList.add("hidden");
  $("loginForm").reset();
  toast(`Xin chào @${session.username}!`);
}

async function handleRegister(e) {
  e.preventDefault();
  const username = $("regUser").value.trim();
  const p1 = $("regPass").value;
  const p2 = $("regPass2").value;

  if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
    return showAuthError("Username chỉ gồm chữ không dấu, số, dấu gạch dưới (3–20 ký tự).");
  }
  if (users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
    return showAuthError("Tên đăng nhập này đã tồn tại.");
  }
  if (p1.length < 4) return showAuthError("Mật khẩu tối thiểu 4 ký tự.");
  if (p1 !== p2) return showAuthError("Mật khẩu xác nhận không khớp.");

  const passHash = await hashPassword(p1);
  users.push({ username, passHash, role: "member", banned: false, createdAt: todayStr() });
  writeLS(STORAGE.USERS, users);

  session = { username, role: "member" };
  writeLS(STORAGE.SESSION, session);
  updateAuthUI();
  renderStats();
  $("authModal").classList.add("hidden");
  $("registerForm").reset();
  toast(`Đăng ký thành công! Chào @${username}`);
}

/* ===== ADMIN PANEL ===== */
function switchAdminTab(name) {
  document.querySelectorAll(".admin-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === name));
  ["overview", "upload", "scripts", "users", "settings"].forEach((t) => {
    const cap = t.charAt(0).toUpperCase() + t.slice(1);
    $(`adminTab${cap}`).classList.toggle("hidden", t !== name);
  });
  refreshAdminData();
}

function refreshAdminData() {
  $("ovScripts").textContent = scripts.length;
  $("ovCopies").textContent = scripts.reduce((a, b) => a + (Number(b.copies) || 0), 0);
  $("ovViews").textContent = scripts.reduce((a, b) => a + (Number(b.views) || 0), 0);
  $("ovUsers").textContent = users.length;

  renderAdminScriptTable();
  renderAdminUserTable();

  $("setYtKey").value = settings.ytApiKey || "";
  $("setPipedList").value = (settings.pipedInstances || []).join("\n");
  $("setInvidiousList").value = (settings.invidiousInstances || []).join("\n");
  $("setLogoPath").value = settings.logoPath || "logo.jpg";
  $("setSubtitle").value = settings.subtitle || "";
  $("setAnnouncement").value = settings.announcement || "";
  $("setIntroEnabled").checked = Boolean(settings.introEnabled);
  $("setCollabEnabled").checked = Boolean(settings.collabEnabled);
  $("setAutoFill").checked = Boolean(settings.autoFill);
}

function renderAdminScriptTable() {
  const q = $("adminScriptFilter").value.trim().toLowerCase();
  const rows = scripts.filter((s) => !q || `${s.title} ${s.game}`.toLowerCase().includes(q));
  $("adminScriptTable").innerHTML = rows.map((s) => `
    <tr>
      <td><strong>${esc(s.title)}</strong><div class="muted small">${esc(s.version || "v1.0")}</div></td>
      <td>${esc(s.game)}</td>
      <td><span class="status-badge ${statusClass(s.status)}">${esc(s.status)}</span></td>
      <td>${s.views || 0} / ${s.copies || 0}</td>
      <td>
        <div class="row-actions">
          <button class="btn btn-xs btn-ghost" data-act="edit" data-id="${esc(s.id)}">Sửa</button>
          <button class="btn btn-xs btn-ghost" data-act="dup" data-id="${esc(s.id)}">Nhân bản</button>
          <button class="btn btn-xs btn-danger" data-act="del" data-id="${esc(s.id)}">Xóa</button>
        </div>
      </td>
    </tr>
  `).join("");

  $("adminScriptTable").querySelectorAll("button").forEach((b) => {
    b.addEventListener("click", () => {
      const id = b.dataset.id;
      if (b.dataset.act === "edit") loadScriptIntoForm(id);
      if (b.dataset.act === "dup") duplicateScript(id);
      if (b.dataset.act === "del") deleteScript(id);
    });
  });
}

function loadScriptIntoForm(id) {
  const s = scripts.find((x) => x.id === id);
  if (!s) return;
  $("sfId").value = s.id;
  $("sfTitle").value = s.title;
  $("sfGame").value = s.game;
  $("sfVersion").value = s.version || "v1.0";
  $("sfStatus").value = s.status || "Hoạt động";
  $("sfTags").value = (s.tags || []).join(", ");
  $("sfDesc").value = s.description;
  $("sfNotes").value = s.notes || "";
  $("sfCode").value = s.code;
  $("sfSubmitBtn").textContent = "Lưu cập nhật";
  $("sfCancelEditBtn").classList.remove("hidden");
  switchAdminTab("upload");
}

function resetScriptForm() {
  $("scriptForm").reset();
  $("sfId").value = "";
  $("sfVersion").value = "v1.0";
  $("sfSubmitBtn").textContent = "Đăng Script";
  $("sfCancelEditBtn").classList.add("hidden");
}

function duplicateScript(id) {
  const s = scripts.find((x) => x.id === id);
  if (!s) return;
  const copy = { ...s, id: `${s.id}-${Date.now().toString(36)}`, title: `${s.title} (Bản sao)`, createdAt: todayStr(), views: 0, copies: 0 };
  scripts.unshift(copy);
  writeLS(STORAGE.SCRIPTS, scripts);
  renderCategories();
  renderScripts();
  renderStats();
  refreshAdminData();
  toast("Đã nhân bản script!");
}

function deleteScript(id) {
  if (!confirm("Xóa script này?")) return;
  scripts = scripts.filter((x) => x.id !== id);
  writeLS(STORAGE.SCRIPTS, scripts);
  $("scriptModal").classList.add("hidden");
  renderCategories();
  renderScripts();
  renderStats();
  refreshAdminData();
  toast("Đã xóa script.");
}

function renderAdminUserTable() {
  $("adminUserTable").innerHTML = users.map((u) => {
    const isRoot = u.username === "admin";
    return `
      <tr>
        <td><strong>@${esc(u.username)}</strong></td>
        <td><span class="role-badge ${u.role === "admin" ? "admin" : ""}">${u.role}</span></td>
        <td>${u.banned ? "Bị khóa" : "Hoạt động"}</td>
        <td>${esc(u.createdAt || "")}</td>
        <td>
          <div class="row-actions">
            ${isRoot ? `<span class="muted small">Tài khoản gốc</span>` : `
              <button class="btn btn-xs btn-ghost" data-uact="role" data-u="${esc(u.username)}">${u.role === "admin" ? "Hạ member" : "Nâng admin"}</button>
              <button class="btn btn-xs btn-ghost" data-uact="ban" data-u="${esc(u.username)}">${u.banned ? "Mở khóa" : "Khóa"}</button>
              <button class="btn btn-xs btn-ghost" data-uact="reset" data-u="${esc(u.username)}">Reset MK</button>
              <button class="btn btn-xs btn-danger" data-uact="del" data-u="${esc(u.username)}">Xóa</button>
            `}
          </div>
        </td>
      </tr>
    `;
  }).join("");

  $("adminUserTable").querySelectorAll("button").forEach((b) => {
    b.addEventListener("click", async () => {
      const uname = b.dataset.u;
      const target = users.find((x) => x.username === uname);
      if (!target || target.username === "admin") return;

      if (b.dataset.uact === "role") target.role = target.role === "admin" ? "member" : "admin";
      if (b.dataset.uact === "ban") target.banned = !target.banned;
      if (b.dataset.uact === "reset") {
        target.passHash = await hashPassword("123456");
        toast(`Đã đặt lại mật khẩu @${uname} về 123456`);
      }
      if (b.dataset.uact === "del") {
        if (!confirm(`Xóa tài khoản @${uname}?`)) return;
        users = users.filter((x) => x.username !== uname);
      }
      writeLS(STORAGE.USERS, users);
      renderStats();
      refreshAdminData();
    });
  });
}

function downloadBlob(content, filename, type) {
  const blob = new Blob([content], { type });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}

/* =====================================================================
   YOUTUBE MUSIC PLAYER — TÌM KIẾM XOAY VÒNG + DANH SÁCH KẾT HỢP (MIX)
   ===================================================================== */

function showMusicWidget(show) {
  $("musicWidget").classList.toggle("hidden", !show);
  $("musicFab").classList.toggle("hidden", show);
}

function switchMwTab(tab) {
  ["player", "search", "queue"].forEach((t) => {
    const cap = t.charAt(0).toUpperCase() + t.slice(1);
    $(`mwTab${cap}`).classList.toggle("active", t === tab);
    $(`mwPane${cap}`).classList.toggle("hidden", t !== tab);
  });
}

function extractYouTubeId(input) {
  const s = String(input || "").trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
  const m = s.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/|\/watch\?v=)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
}

async function fetchJsonTimeout(url, ms = 5000) {
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(id);
  }
}

function markCooldown(base, ms = 45000) {
  instanceCooldown.set(base, Date.now() + ms);
}

function getRotatedPool(list) {
  const now = Date.now();
  const clean = (list || []).map((u) => u.replace(/\/+$/, "")).filter(Boolean);
  if (!clean.length) return [];
  const healthy = clean.filter((u) => (instanceCooldown.get(u) || 0) <= now);
  const pool = healthy.length ? healthy : clean; // Nếu tất cả đang cooldown thì tự reset để thử lại
  if (!healthy.length) clean.forEach((u) => instanceCooldown.delete(u));
  const shift = rrCursor % pool.length;
  rrCursor++;
  return pool.slice(shift).concat(pool.slice(0, shift));
}

// Chạy song song từng nhóm 3 server, lấy kết quả trả về nhanh nhất & hợp lệ
async function racePool(urls, fn, batchSize = 3) {
  const rotated = getRotatedPool(urls);
  for (let i = 0; i < rotated.length; i += batchSize) {
    const batch = rotated.slice(i, i + batchSize);
    try {
      const winner = await Promise.any(batch.map(async (base) => {
        try {
          const out = await fn(base);
          if (!out) throw new Error("empty");
          return out;
        } catch (err) {
          markCooldown(base, 45000);
          throw err;
        }
      }));
      if (winner) return winner;
    } catch {
      // Thử nhóm tiếp theo
    }
  }
  return null;
}

// Chuẩn hóa tên bài hát để lọc trùng (tránh playlist toàn bản remix/live của cùng 1 bài)
function normalizeSongTitle(title) {
  return String(title || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[\(\[\{][^\)\]\}]*[\)\]\}]/g, " ")
    .replace(/\b(official|mv|music|video|audio|lyric|lyrics|live|remix|cover|karaoke|beat|hd|4k|speed up|sped up|slowed|lofi|acoustic|full|ver|version|ft|feat)\b/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractCoreSongName(title) {
  // Lấy phần chính trước dấu | hoặc sau dấu -
  const beforePipe = String(title || "").split("|")[0];
  const parts = beforePipe.split(/\s[-–—]\s/).map((p) => normalizeSongTitle(p)).filter(Boolean);
  if (parts.length >= 2) {
    // Thường dạng "Ca Sĩ - Tên Bài" hoặc "Tên Bài - Ca Sĩ" -> trả về mảng cả 2 vế
    return parts;
  }
  const norm = normalizeSongTitle(beforePipe);
  return norm ? [norm] : [];
}

function isSameSongTitle(titleA, titleB) {
  const partsA = extractCoreSongName(titleA);
  const partsB = extractCoreSongName(titleB);
  const fullA = normalizeSongTitle(titleA);
  const fullB = normalizeSongTitle(titleB);
  if (!fullA || !fullB) return false;
  if (fullA === fullB) return true;

  for (const a of partsA) {
    if (a.length < 4) continue;
    for (const b of partsB) {
      if (b.length < 4) continue;
      if (a === b || (a.length >= 5 && b.includes(a)) || (b.length >= 5 && a.includes(b))) {
        return true;
      }
    }
  }

  // So sánh độ trùng từ
  const wordsA = new Set(fullA.split(" ").filter((w) => w.length > 1));
  const wordsB = new Set(fullB.split(" ").filter((w) => w.length > 1));
  if (!wordsA.size || !wordsB.size) return false;
  let common = 0;
  wordsA.forEach((w) => { if (wordsB.has(w)) common++; });
  const ratio = common / Math.min(wordsA.size, wordsB.size);
  return ratio >= 0.72;
}

// Lọc danh sách Mix đa dạng giống YouTube: loại bài trùng tên + tránh 1 kênh chiếm hết list
function filterDiverseMix(seedTrack, candidates, existingQueue = []) {
  const result = [];
  const seenIds = new Set(existingQueue.map((x) => x.id));
  const seenTitles = existingQueue.map((x) => x.title);
  const authorCounts = new Map();

  if (seedTrack) {
    seenIds.add(seedTrack.id);
    seenTitles.push(seedTrack.title);
  }

  // Ưu tiên bài đơn lẻ (dưới 10 phút) trước, video dài đẩy xuống sau
  const sorted = [...candidates].sort((a, b) => {
    const aLong = (a.duration || 0) > 600 ? 1 : 0;
    const bLong = (b.duration || 0) > 600 ? 1 : 0;
    return aLong - bLong;
  });

  for (const item of sorted) {
    if (!item || !item.id || seenIds.has(item.id)) continue;
    if (seenTitles.some((t) => isSameSongTitle(t, item.title))) continue;

    const authorKey = normalizeSongTitle(item.author || "unknown");
    const count = authorCounts.get(authorKey) || 0;
    if (authorKey && authorKey !== "youtube" && count >= 2) continue;

    seenIds.add(item.id);
    seenTitles.push(item.title);
    if (authorKey) authorCounts.set(authorKey, count + 1);
    result.push(item);

    if (result.length >= 15) break;
  }
  return result;
}

async function fetchVideoMetaOembed(videoId) {
  try {
    const meta = await fetchJsonTimeout(
      `https://noembed.com/embed?url=https://www.youtube.com/watch?v=${videoId}`,
      4000
    );
    if (meta && meta.title) {
      return {
        id: videoId,
        title: meta.title,
        author: meta.author_name || "YouTube",
        thumb: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        duration: 0
      };
    }
  } catch {}
  return {
    id: videoId,
    title: `Bài hát YouTube (${videoId})`,
    author: "YouTube",
    thumb: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    duration: 0
  };
}

/* ===== TÌM KIẾM YOUTUBE (ĐA NGUỒN + CACHE + KHÔNG BỊ KẸT BẬN) ===== */
async function searchYouTube(forceRetry = false) {
  const q = $("mwSearchInput").value.trim();
  if (!q) return;

  const mySeq = ++searchSeq;
  switchMwTab("search");

  if (forceRetry) {
    instanceCooldown.clear();
    searchCache.delete(q.toLowerCase());
  }

  // 1) Dán thẳng link hoặc Video ID YouTube -> hoạt động 100% không cần API search
  const directId = extractYouTubeId(q);
  if (directId) {
    $("mwSearchStatus").textContent = "Đang lấy thông tin link YouTube...";
    const item = await fetchVideoMetaOembed(directId);
    if (mySeq !== searchSeq) return;
    lastSearchResults = [item];
    renderSearchResults(lastSearchResults);
    $("mwSearchStatus").textContent = "Đã nhận link YouTube — đang phát & tạo Danh sách kết hợp!";
    playTrackFromSearch(0);
    return;
  }

  // 2) Kiểm tra cache (15 phút) -> tìm lại không bao giờ bị giới hạn
  const cacheKey = q.toLowerCase();
  const cached = searchCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < 15 * 60 * 1000) {
    lastSearchResults = cached.items;
    $("mwSearchStatus").textContent = `Tìm thấy ${cached.items.length} bài (${cached.sourceLabel}). Bấm bài bất kỳ để tạo Mix đa dạng!`;
    renderSearchResults(cached.items);
    return;
  }

  $("mwSearchStatus").textContent = "Đang tìm bài hát trên YouTube...";
  $("mwResults").innerHTML = "";

  let results = [];
  let sourceLabel = "";

  // 3) YouTube Data API v3 (nếu admin cấu hình key -> nhanh & ổn định 100%)
  if (settings.ytApiKey && settings.ytApiKey.trim()) {
    try {
      const data = await fetchJsonTimeout(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=12&q=${encodeURIComponent(q)}&key=${encodeURIComponent(settings.ytApiKey.trim())}`,
        5500
      );
      if (Array.isArray(data.items) && data.items.length) {
        results = data.items.map((it) => ({
          id: it.id.videoId,
          title: it.snippet.title,
          author: it.snippet.channelTitle,
          thumb: it.snippet.thumbnails?.medium?.url || `https://i.ytimg.com/vi/${it.id.videoId}/hqdefault.jpg`,
          duration: 0
        }));
        sourceLabel = "YouTube API";
      }
    } catch {}
  }

  // 4) Song song Piped + Invidious (xoay vòng, lọc server lỗi, không chờ tuần tự)
  if (!results.length) {
    const pipedTask = racePool(settings.pipedInstances, async (base) => {
      const data = await fetchJsonTimeout(`${base}/search?q=${encodeURIComponent(q)}&filter=all`, 4800);
      const items = (data.items || []).filter((it) => it.url && it.url.includes("v="));
      if (!items.length) return null;
      return {
        sourceLabel: "Piped",
        items: items.slice(0, 12).map((it) => {
          const vid = extractYouTubeId(it.url);
          return {
            id: vid,
            title: it.title,
            author: it.uploaderName || "YouTube",
            thumb: it.thumbnail || `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
            duration: it.duration || 0
          };
        }).filter((x) => x.id)
      };
    }, 3);

    const invTask = racePool(settings.invidiousInstances, async (base) => {
      const data = await fetchJsonTimeout(`${base}/api/v1/search?q=${encodeURIComponent(q)}&type=video`, 4800);
      if (!Array.isArray(data) || !data.length) return null;
      return {
        sourceLabel: "Invidious",
        items: data.slice(0, 12).map((it) => ({
          id: it.videoId,
          title: it.title,
          author: it.author || "YouTube",
          thumb: (it.videoThumbnails && it.videoThumbnails[0]?.url) || `https://i.ytimg.com/vi/${it.videoId}/hqdefault.jpg`,
          duration: it.lengthSeconds || 0
        })).filter((x) => x.id)
      };
    }, 3);

    try {
      const fastest = await Promise.any([
        pipedTask.then((r) => { if (!r) throw new Error(); return r; }),
        invTask.then((r) => { if (!r) throw new Error(); return r; })
      ]);
      results = fastest.items;
      sourceLabel = fastest.sourceLabel;
    } catch {}
  }

  if (mySeq !== searchSeq) return;

  if (!results.length) {
    $("mwSearchStatus").innerHTML = `
      Các máy chủ tìm kiếm miễn phí đang tạm nghẽn.
      <button id="mwRetrySearchBtn" class="btn btn-xs btn-primary" type="button" style="margin:4px 4px 4px 0">↻ Thử lại ngay</button>
      Hoặc dán thẳng link YouTube vào ô tìm kiếm, hay nhập YouTube API Key miễn phí trong <strong>Quản trị → Cài đặt</strong>.
    `;
    const retryBtn = $("mwRetrySearchBtn");
    if (retryBtn) retryBtn.addEventListener("click", () => searchYouTube(true));
    return;
  }

  searchCache.set(cacheKey, { ts: Date.now(), items: results, sourceLabel });
  lastSearchResults = results;
  $("mwSearchStatus").textContent = `Tìm thấy ${results.length} bài (${sourceLabel}). Ấn vào để phát & tạo Danh sách kết hợp!`;
  renderSearchResults(results);
}

function renderSearchResults(items) {
  $("mwResults").innerHTML = items.map((it, idx) => `
    <div class="mw-item" data-idx="${idx}">
      <img src="${esc(safeUrl(it.thumb))}" alt="" />
      <div class="mw-item-info">
        <div class="mw-item-title">${esc(it.title)}</div>
        <div class="mw-item-sub">${esc(it.author)}${it.duration ? " • " + fmtTime(it.duration) : ""}</div>
      </div>
      <span class="muted small">▶</span>
    </div>
  `).join("");
  $("mwResults").querySelectorAll(".mw-item").forEach((row) => {
    row.addEventListener("click", () => playTrackFromSearch(Number(row.dataset.idx)));
  });
}

/* ===== TẠO PLAYLIST "DANH SÁCH KẾT HỢP" (YOUTUBE MIX ĐA DẠNG BÀI) ===== */
async function fetchDiverseMixCandidates(seedTrack) {
  const vid = seedTrack.id;

  // Nguồn 1: YouTube Mix Radio chính chủ (RD{videoId}) qua Invidious & Piped
  const invMix = racePool(settings.invidiousInstances, async (base) => {
    const data = await fetchJsonTimeout(`${base}/api/v1/mixes/RD${vid}`, 4800);
    const list = data && Array.isArray(data.videos) ? data.videos : [];
    if (list.length < 2) return null;
    return list.map((v) => ({
      id: v.videoId,
      title: v.title,
      author: v.author || "YouTube",
      thumb: `https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`,
      duration: v.lengthSeconds || 0
    }));
  }, 3);

  const pipedMix = racePool(settings.pipedInstances, async (base) => {
    const data = await fetchJsonTimeout(`${base}/playlists/RD${vid}`, 4800);
    const list = data && Array.isArray(data.relatedStreams) ? data.relatedStreams : [];
    if (list.length < 2) return null;
    return list.map((v) => {
      const id = extractYouTubeId(v.url);
      return {
        id,
        title: v.title,
        author: v.uploaderName || "YouTube",
        thumb: v.thumbnail || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        duration: v.duration || 0
      };
    }).filter((x) => x.id);
  }, 3);

  try {
    const mixList = await Promise.any([
      invMix.then((r) => { if (!r || !r.length) throw new Error(); return r; }),
      pipedMix.then((r) => { if (!r || !r.length) throw new Error(); return r; })
    ]);
    if (mixList && mixList.length) return mixList;
  } catch {}

  // Nguồn 2: Video đề xuất (recommendedVideos / relatedStreams)
  const invRec = racePool(settings.invidiousInstances, async (base) => {
    const data = await fetchJsonTimeout(`${base}/api/v1/videos/${vid}`, 4800);
    const list = data && Array.isArray(data.recommendedVideos) ? data.recommendedVideos : [];
    if (!list.length) return null;
    return list.map((v) => ({
      id: v.videoId,
      title: v.title,
      author: v.author || "YouTube",
      thumb: `https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`,
      duration: v.lengthSeconds || 0
    }));
  }, 2);

  const pipedRec = racePool(settings.pipedInstances, async (base) => {
    const data = await fetchJsonTimeout(`${base}/streams/${vid}`, 4800);
    const list = data && Array.isArray(data.relatedStreams) ? data.relatedStreams : [];
    if (!list.length) return null;
    return list.map((v) => {
      const id = extractYouTubeId(v.url);
      return {
        id,
        title: v.title,
        author: v.uploaderName || "YouTube",
        thumb: v.thumbnail || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        duration: v.duration || 0
      };
    }).filter((x) => x.id);
  }, 2);

  try {
    const recList = await Promise.any([
      invRec.then((r) => { if (!r || !r.length) throw new Error(); return r; }),
      pipedRec.then((r) => { if (!r || !r.length) throw new Error(); return r; })
    ]);
    if (recList && recList.length) return recList;
  } catch {}

  // Nguồn 3: Nếu có YouTube Data API key, tìm danh sách nhạc cùng vibe (không tìm trùng tên bài gốc)
  if (settings.ytApiKey && settings.ytApiKey.trim()) {
    try {
      const artistHint = seedTrack.author && seedTrack.author !== "YouTube"
        ? `${seedTrack.author} nhạc trẻ hay nhất`
        : "nhạc trẻ Việt Nam hay nhất tuyển chọn";
      const data = await fetchJsonTimeout(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoCategoryId=10&maxResults=18&q=${encodeURIComponent(artistHint)}&key=${encodeURIComponent(settings.ytApiKey.trim())}`,
        5000
      );
      if (Array.isArray(data.items)) {
        return data.items.map((it) => ({
          id: it.id.videoId,
          title: it.snippet.title,
          author: it.snippet.channelTitle,
          thumb: it.snippet.thumbnails?.medium?.url || `https://i.ytimg.com/vi/${it.id.videoId}/hqdefault.jpg`,
          duration: 0
        }));
      }
    } catch {}
  }

  return [];
}

async function buildYouTubeMixPlaylist(seedTrack, append = false) {
  if (!seedTrack || !$("mwAutoFillBtn").checked) return;
  const myMixSeq = ++mixSeq;
  mixLoading = true;
  if (!append) mixSeedTitle = seedTrack.title;
  renderQueue();

  const rawCandidates = await fetchDiverseMixCandidates(seedTrack);
  if (myMixSeq !== mixSeq) return;

  mixLoading = false;
  const diverse = filterDiverseMix(seedTrack, rawCandidates, queue);
  if (diverse.length) {
    queue = queue.concat(diverse);
    writeLS(STORAGE.QUEUE, queue);
    renderQueue();
    toast(`Đã tạo Danh sách kết hợp (${queue.length} bài đa dạng)!`);
  } else {
    renderQueue();
  }
}

// Khi chọn bài từ kết quả tìm kiếm: KHÔNG nhồi các bản trùng tên vào playlist!
function playTrackFromSearch(idx) {
  const chosen = lastSearchResults[idx];
  if (!chosen) return;

  if ($("mwAutoFillBtn").checked) {
    queue = [chosen];
    queueIndex = 0;
    mixSeedTitle = chosen.title;
    writeLS(STORAGE.QUEUE, queue);
    renderQueue();
    loadAndPlayTrack(chosen);
    switchMwTab("player");
    // Tự động lấy Danh sách kết hợp (YouTube Mix đa dạng bài)
    buildYouTubeMixPlaylist(chosen, false);
  } else {
    const exist = queue.findIndex((x) => x.id === chosen.id);
    if (exist >= 0) queueIndex = exist;
    else {
      queue.unshift(chosen);
      queueIndex = 0;
    }
    writeLS(STORAGE.QUEUE, queue);
    renderQueue();
    loadAndPlayTrack(queue[queueIndex]);
    switchMwTab("player");
  }
}

/* ===== PHÁT NHẠC (ƯU TIÊN AUDIO NO-ADS -> YT NOCOOKIE MIX) ===== */
async function resolveAudioStream(videoId) {
  // Chỉ thử nhanh tối đa 2 máy chủ khỏe mạnh để tránh đốt giới hạn search
  const result = await racePool(settings.pipedInstances.slice(0, 4), async (base) => {
    const data = await fetchJsonTimeout(`${base}/streams/${videoId}`, 3800);
    const audios = (data.audioStreams || []).filter((a) => a.url);
    if (!audios.length) return null;
    audios.sort((a, b) => (b.bitrate || 0) - (a.bitrate || 0));
    return {
      audioUrl: audios[0].url,
      related: Array.isArray(data.relatedStreams) ? data.relatedStreams : []
    };
  }, 2);
  return result;
}

function stopCurrentPlayback() {
  const audio = $("mwAudio");
  audio.pause();
  audio.removeAttribute("src");
  if (ytProgressTimer) { clearInterval(ytProgressTimer); ytProgressTimer = null; }
  $("mwYtContainer").innerHTML = "";
  ytPlayer = null;
}

async function loadAndPlayTrack(track) {
  if (!track) return;
  const myPlaySeq = ++playSeq;
  stopCurrentPlayback();

  $("mwNowTitle").textContent = track.title;
  $("mwMiniTitle").textContent = track.title;
  $("mwNowMeta").textContent = `${track.author || "YouTube"} • Đang tải...`;
  $("mwThumb").src = safeUrl(track.thumb);
  $("mwProgress").value = 0;
  $("mwTimeCur").textContent = "0:00";
  $("mwTimeDur").textContent = track.duration ? fmtTime(track.duration) : "0:00";
  renderQueue();

  // Nếu sắp hết playlist và đang bật Tự nối playlist -> tự kéo thêm bài mới
  if ($("mwAutoFillBtn").checked && queue.length >= 2 && queueIndex >= queue.length - 2 && !mixLoading) {
    buildYouTubeMixPlaylist(queue[queue.length - 1], true);
  }

  // Ưu tiên 1: Audio trực tiếp từ Piped (không quảng cáo video)
  const resolved = await resolveAudioStream(track.id);
  if (myPlaySeq !== playSeq) return;

  if (resolved && resolved.audioUrl) {
    activePlayMode = "audio";
    $("mwModeBadge").textContent = "Audio • No-Ads";
    $("mwYtContainer").classList.add("hidden");
    const audio = $("mwAudio");
    audio.src = resolved.audioUrl;
    audio.volume = Number($("mwVolume").value) || 0.8;
    audio.play().catch(() => {});
    $("mwNowMeta").textContent = `${track.author || "YouTube"} • Audio không quảng cáo`;
    $("mwPlayBtn").textContent = "⏸";
    $("mwMiniPlayBtn").textContent = "⏸";

    // Nếu Mix vẫn chưa có bài, tận dụng luôn relatedStreams trả về từ cùng 1 request!
    if ($("mwAutoFillBtn").checked && queue.length <= 1 && resolved.related.length) {
      const mapped = resolved.related.map((rel) => {
        const rid = extractYouTubeId(rel.url);
        return {
          id: rid,
          title: rel.title || "Bài liên quan",
          author: rel.uploaderName || "YouTube",
          thumb: rel.thumbnail || `https://i.ytimg.com/vi/${rid}/hqdefault.jpg`,
          duration: rel.duration || 0
        };
      }).filter((x) => x.id);
      const diverse = filterDiverseMix(track, mapped, queue);
      if (diverse.length) {
        queue = queue.concat(diverse);
        writeLS(STORAGE.QUEUE, queue);
        renderQueue();
      }
    }
    return;
  }

  // Ưu tiên 2: YouTube NoCookie Iframe (hỗ trợ tự đọc Mix RD{videoId} chính chủ YouTube!)
  activePlayMode = "iframe";
  $("mwModeBadge").textContent = "YT NoCookie";
  $("mwNowMeta").textContent = `${track.author || "YouTube"} • YouTube Mix`;
  $("mwYtContainer").classList.toggle("hidden", !videoVisible);
  loadYouTubeIframePlayer(track.id);
  $("mwPlayBtn").textContent = "⏸";
  $("mwMiniPlayBtn").textContent = "⏸";
}

// Đồng bộ danh sách Mix chính chủ từ YT.Player (phòng khi mọi API Piped/Invidious đều nghẽn)
async function syncNativeYouTubeMix(player, seedId) {
  if (!$("mwAutoFillBtn").checked || queue.length > 2) return;
  try {
    const ids = player.getPlaylist ? player.getPlaylist() : null;
    if (!Array.isArray(ids) || ids.length < 2) return;
    const extraIds = ids.filter((id) => id && id !== seedId && !queue.some((q) => q.id === id)).slice(0, 12);
    if (!extraIds.length) return;
    const metas = await Promise.all(extraIds.map((id) => fetchVideoMetaOembed(id)));
    const seed = queue[queueIndex] || queue[0];
    const diverse = filterDiverseMix(seed, metas, queue);
    if (diverse.length) {
      queue = queue.concat(diverse);
      writeLS(STORAGE.QUEUE, queue);
      renderQueue();
    }
  } catch {}
}

function loadYouTubeIframePlayer(videoId) {
  const wrap = $("mwYtContainer");
  wrap.innerHTML = `<div id="ytInnerPlayer"></div>`;
  const useNativeMix = $("mwAutoFillBtn").checked && queue.length <= 1;

  const init = () => {
    const playerVars = { autoplay: 1, rel: 0, modestbranding: 1, playsinline: 1 };
    if (useNativeMix) {
      playerVars.listType = "playlist";
      playerVars.list = `RD${videoId}`;
    }
    ytPlayer = new YT.Player("ytInnerPlayer", {
      host: "https://www.youtube-nocookie.com",
      videoId,
      playerVars,
      events: {
        onReady: (e) => {
          e.target.setVolume(Math.round((Number($("mwVolume").value) || 0.8) * 100));
          e.target.playVideo();
          if (useNativeMix) setTimeout(() => syncNativeYouTubeMix(e.target, videoId), 1500);
          ytProgressTimer = setInterval(() => {
            if (ytPlayer && ytPlayer.getCurrentTime && ytPlayer.getDuration) {
              const cur = ytPlayer.getCurrentTime() || 0;
              const dur = ytPlayer.getDuration() || 0;
              $("mwTimeCur").textContent = fmtTime(cur);
              $("mwTimeDur").textContent = fmtTime(dur);
              if (dur > 0) $("mwProgress").value = Math.round((cur / dur) * 100);
            }
          }, 800);
        },
        onStateChange: (e) => {
          if (e.data === YT.PlayerState.ENDED) playNext();
          if (e.data === YT.PlayerState.PLAYING) {
            $("mwPlayBtn").textContent = "⏸";
            $("mwMiniPlayBtn").textContent = "⏸";
            if (useNativeMix && queue.length <= 1) syncNativeYouTubeMix(e.target, videoId);
          }
          if (e.data === YT.PlayerState.PAUSED) {
            $("mwPlayBtn").textContent = "▶";
            $("mwMiniPlayBtn").textContent = "▶";
          }
        }
      }
    });
  };

  if (window.YT && window.YT.Player) {
    init();
    return;
  }
  if (!document.getElementById("ytIframeApiScript")) {
    const tag = document.createElement("script");
    tag.id = "ytIframeApiScript";
    tag.src = "https://www.youtube.com/iframe_api";
    window.onYouTubeIframeAPIReady = () => init();
    document.head.appendChild(tag);
  } else {
    const mixParam = useNativeMix ? `&listType=playlist&list=RD${esc(videoId)}` : "";
    wrap.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${esc(videoId)}?autoplay=1&rel=0&modestbranding=1${mixParam}" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
  }
}

function togglePlayPause() {
  if (activePlayMode === "audio") {
    const a = $("mwAudio");
    if (!a.src && queue.length) return loadAndPlayTrack(queue[queueIndex >= 0 ? queueIndex : 0]);
    if (a.paused) { a.play(); $("mwPlayBtn").textContent = "⏸"; $("mwMiniPlayBtn").textContent = "⏸"; }
    else { a.pause(); $("mwPlayBtn").textContent = "▶"; $("mwMiniPlayBtn").textContent = "▶"; }
  } else if (activePlayMode === "iframe" && ytPlayer && ytPlayer.getPlayerState) {
    const st = ytPlayer.getPlayerState();
    if (st === 1) ytPlayer.pauseVideo();
    else ytPlayer.playVideo();
  } else if (queue.length) {
    queueIndex = queueIndex >= 0 ? queueIndex : 0;
    loadAndPlayTrack(queue[queueIndex]);
  }
}

function playNext() {
  if (!queue.length) return;
  if (repeatOn && queueIndex >= 0) return loadAndPlayTrack(queue[queueIndex]);
  if (shuffleOn && queue.length > 1) {
    let next = queueIndex;
    while (next === queueIndex) next = Math.floor(Math.random() * queue.length);
    queueIndex = next;
  } else {
    queueIndex = (queueIndex + 1) % queue.length;
  }
  loadAndPlayTrack(queue[queueIndex]);
}

function playPrev() {
  if (!queue.length) return;
  queueIndex = (queueIndex - 1 + queue.length) % queue.length;
  loadAndPlayTrack(queue[queueIndex]);
}

function renderQueue() {
  $("mwQueueCount").textContent = queue.length;
  const box = $("mwQueueList");

  if (!queue.length) {
    box.innerHTML = `<div class="muted small">Playlist trống. Tìm và chọn 1 bài hát để tự động tạo <strong>Danh sách kết hợp</strong> đa dạng giống YouTube!</div>`;
    return;
  }

  const headerHtml = `
    <div class="mw-item" style="background:rgba(108,92,231,0.16);border:1px solid rgba(162,155,254,0.35);cursor:default;margin-bottom:4px">
      <div class="mw-item-info">
        <div class="mw-item-title">Danh sách kết hợp${mixSeedTitle ? " – " + esc(mixSeedTitle) : ""}</div>
        <div class="mw-item-sub">${mixLoading ? "Đang trộn thêm các bài liên quan..." : "Mix tự động • Đa dạng ca sĩ & bài hát"}</div>
      </div>
      <button id="mwRefreshMixBtn" class="btn btn-xs btn-ghost" type="button" title="Làm mới Mix">↻ Mix</button>
    </div>
  `;

  box.innerHTML = headerHtml + queue.map((t, idx) => `
    <div class="mw-item ${idx === queueIndex ? "playing" : ""}" data-qidx="${idx}">
      <img src="${esc(safeUrl(t.thumb))}" alt="" />
      <div class="mw-item-info">
        <div class="mw-item-title">${idx === queueIndex ? "▶ " : ""}${esc(t.title)}</div>
        <div class="mw-item-sub">${esc(t.author || "YouTube")}${t.duration ? " • " + fmtTime(t.duration) : ""}</div>
      </div>
      <button class="icon-btn sm" data-qdel="${idx}" type="button" title="Xóa">×</button>
    </div>
  `).join("");

  const refreshBtn = $("mwRefreshMixBtn");
  if (refreshBtn) {
    refreshBtn.addEventListener("click", () => {
      const seed = queue[queueIndex] || queue[0];
      if (!seed) return;
      queue = [seed];
      queueIndex = 0;
      instanceCooldown.clear();
      buildYouTubeMixPlaylist(seed, false);
    });
  }

  box.querySelectorAll(".mw-item[data-qidx]").forEach((row) => {
    row.addEventListener("click", (e) => {
      if (e.target.closest("[data-qdel]")) return;
      queueIndex = Number(row.dataset.qidx);
      loadAndPlayTrack(queue[queueIndex]);
    });
  });

  box.querySelectorAll("[data-qdel]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const idx = Number(btn.dataset.qdel);
      queue.splice(idx, 1);
      if (idx === queueIndex) queueIndex = -1;
      else if (idx < queueIndex) queueIndex--;
      writeLS(STORAGE.QUEUE, queue);
      renderQueue();
    });
  });
}

/* ===== WIRE EVENTS ===== */
function bindEvents() {
  $("introSkipBtn").addEventListener("click", finishIntro);
  $("musicYesBtn").addEventListener("click", handleMusicYes);
  $("musicNoBtn").addEventListener("click", handleMusicNo);
  $("announcementClose").addEventListener("click", () => $("announcementBar").classList.add("hidden"));

  $("brandHomeLink").addEventListener("click", (e) => { e.preventDefault(); goHome(); });
  $("navHomeBtn").addEventListener("click", goHome);
  $("navFavBtn").addEventListener("click", goFavs);
  $("navMusicBtn").addEventListener("click", () => showMusicWidget(true));
  $("navAdminBtn").addEventListener("click", goAdmin);
  $("adminBackHomeBtn").addEventListener("click", goHome);
  $("navAuthBtn").addEventListener("click", () => openAuthModal("login"));
  $("logoutBtn").addEventListener("click", () => {
    session = null;
    writeLS(STORAGE.SESSION, null);
    updateAuthUI();
    if (currentView === "admin") goHome();
    toast("Đã đăng xuất.");
  });

  $("scriptSearchInput").addEventListener("input", renderScripts);
  $("sortSelect").addEventListener("change", renderScripts);
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      e.preventDefault();
      $("scriptSearchInput").focus();
    }
    if (e.key === "Escape") {
      $("scriptModal").classList.add("hidden");
      $("authModal").classList.add("hidden");
    }
  });

  $("smCloseBtn").addEventListener("click", () => $("scriptModal").classList.add("hidden"));
  $("scriptModal").addEventListener("click", (e) => { if (e.target === $("scriptModal")) $("scriptModal").classList.add("hidden"); });
  $("smLikeBtn").addEventListener("click", () => { if (activeScriptId) toggleFav(activeScriptId); });
  $("smCopyBtn").addEventListener("click", async () => {
    const s = scripts.find((x) => x.id === activeScriptId);
    if (!s) return;
    const ok = await copyTextSafe(s.code);
    if (ok) {
      s.copies = (Number(s.copies) || 0) + 1;
      writeLS(STORAGE.SCRIPTS, scripts);
      $("smCopies").textContent = s.copies;
      $("smCopyBtn").textContent = "✓ Đã copy!";
      renderStats();
      renderScripts();
      toast("Đã copy script vào clipboard!");
      setTimeout(() => { $("smCopyBtn").textContent = "📋 Copy Script"; }, 1800);
    } else toast("Không thể copy tự động — hãy bôi đen mã và nhấn Ctrl+C.");
  });
  $("smDownloadBtn").addEventListener("click", () => {
    const s = scripts.find((x) => x.id === activeScriptId);
    if (!s) return;
    downloadBlob(s.code, `${s.id}.lua`, "text/plain;charset=utf-8");
  });
  $("smEditBtn").addEventListener("click", () => {
    $("scriptModal").classList.add("hidden");
    goAdmin();
    loadScriptIntoForm(activeScriptId);
  });
  $("smDeleteBtn").addEventListener("click", () => deleteScript(activeScriptId));
  $("smCommentForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!session) return openAuthModal("login");
    const text = $("smCommentInput").value.trim();
    if (!text || !activeScriptId) return;
    if (!comments[activeScriptId]) comments[activeScriptId] = [];
    comments[activeScriptId].push({ user: session.username, date: todayStr(), text });
    writeLS(STORAGE.COMMENTS, comments);
    $("smCommentInput").value = "";
    renderComments(activeScriptId);
  });

  $("authCloseBtn").addEventListener("click", () => $("authModal").classList.add("hidden"));
  $("tabLogin").addEventListener("click", () => switchAuthTab("login"));
  $("tabRegister").addEventListener("click", () => switchAuthTab("register"));
  $("loginForm").addEventListener("submit", handleLogin);
  $("registerForm").addEventListener("submit", handleRegister);

  document.querySelectorAll(".admin-tab").forEach((b) => {
    b.addEventListener("click", () => switchAdminTab(b.dataset.tab));
  });
  $("adminScriptFilter").addEventListener("input", renderAdminScriptTable);
  $("sfCancelEditBtn").addEventListener("click", resetScriptForm);
  $("scriptForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdmin()) return;
    const editId = $("sfId").value.trim();
    const tags = $("sfTags").value.split(",").map((x) => x.trim()).filter(Boolean);
    const payload = {
      title: $("sfTitle").value.trim(),
      game: $("sfGame").value.trim(),
      version: $("sfVersion").value.trim() || "v1.0",
      status: $("sfStatus").value,
      tags,
      description: $("sfDesc").value.trim(),
      notes: $("sfNotes").value.trim(),
      code: $("sfCode").value
    };
    if (editId) {
      const idx = scripts.findIndex((x) => x.id === editId);
      if (idx >= 0) scripts[idx] = { ...scripts[idx], ...payload };
      toast("Đã cập nhật script!");
    } else {
      scripts.unshift({
        id: payload.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + Date.now().toString(36),
        ...payload,
        author: session.username,
        createdAt: todayStr(),
        views: 0,
        copies: 0
      });
      toast("Đã đăng script mới!");
    }
    writeLS(STORAGE.SCRIPTS, scripts);
    resetScriptForm();
    renderCategories();
    renderScripts();
    renderStats();
    switchAdminTab("scripts");
  });

  $("saveSettingsBtn").addEventListener("click", () => {
    settings = {
      ...settings,
      ytApiKey: $("setYtKey").value.trim(),
      pipedInstances: $("setPipedList").value.split("\n").map((x) => x.trim()).filter(Boolean),
      invidiousInstances: $("setInvidiousList").value.split("\n").map((x) => x.trim()).filter(Boolean),
      logoPath: $("setLogoPath").value.trim() || "logo.jpg",
      subtitle: $("setSubtitle").value.trim(),
      announcement: $("setAnnouncement").value.trim(),
      introEnabled: $("setIntroEnabled").checked,
      collabEnabled: $("setCollabEnabled").checked,
      autoFill: $("setAutoFill").checked
    };
    instanceCooldown.clear();
    writeLS(STORAGE.SETTINGS, settings);
    applyBranding();
    $("mwAutoFillBtn").checked = Boolean(settings.autoFill);
    toast("Đã lưu cài đặt!");
  });

  $("exportScriptsBtn").addEventListener("click", () => {
    downloadBlob(JSON.stringify(scripts, null, 2), "scripts.json", "application/json");
    toast("Đã xuất scripts.json — hãy upload đè lên repo GitHub!");
  });
  $("importScriptsInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!Array.isArray(parsed)) throw new Error();
        scripts = parsed;
        writeLS(STORAGE.SCRIPTS, scripts);
        renderCategories();
        renderScripts();
        renderStats();
        refreshAdminData();
        toast("Đã nhập scripts.json thành công!");
      } catch { toast("File JSON không hợp lệ."); }
    };
    reader.readAsText(file);
  });
  $("replayIntroBtn").addEventListener("click", () => { goHome(); startIntroSequence(true); });
  $("resetAllBtn").addEventListener("click", () => {
    if (!confirm("Khôi phục toàn bộ script & cài đặt về mặc định?")) return;
    localStorage.removeItem(STORAGE.SCRIPTS);
    localStorage.removeItem(STORAGE.SETTINGS);
    location.reload();
  });

  // Music Player
  $("musicFab").addEventListener("click", () => showMusicWidget(true));
  $("mwCloseBtn").addEventListener("click", () => showMusicWidget(false));
  $("mwMinimizeBtn").addEventListener("click", () => {
    $("mwFull").classList.add("hidden");
    $("mwMiniBar").classList.remove("hidden");
  });
  $("mwMiniExpandBtn").addEventListener("click", () => {
    $("mwMiniBar").classList.add("hidden");
    $("mwFull").classList.remove("hidden");
  });
  $("mwVideoToggleBtn").addEventListener("click", () => {
    videoVisible = !videoVisible;
    $("mwYtContainer").classList.toggle("hidden", !(videoVisible && activePlayMode === "iframe"));
    toast(videoVisible ? "Đã bật khung video thu nhỏ" : "Đã chuyển sang chế độ gọn (ẩn video)");
  });

  $("mwTabPlayer").addEventListener("click", () => switchMwTab("player"));
  $("mwTabSearch").addEventListener("click", () => switchMwTab("search"));
  $("mwTabQueue").addEventListener("click", () => switchMwTab("queue"));
  $("mwSearchBtn").addEventListener("click", () => searchYouTube(false));
  $("mwSearchInput").addEventListener("keydown", (e) => { if (e.key === "Enter") searchYouTube(false); });
  $("mwPlayBtn").addEventListener("click", togglePlayPause);
  $("mwMiniPlayBtn").addEventListener("click", togglePlayPause);
  $("mwNextBtn").addEventListener("click", playNext);
  $("mwPrevBtn").addEventListener("click", playPrev);
  $("mwShuffleBtn").addEventListener("click", () => {
    shuffleOn = !shuffleOn;
    $("mwShuffleBtn").classList.toggle("active", shuffleOn);
    toast(shuffleOn ? "Đã bật trộn bài" : "Đã tắt trộn bài");
  });
  $("mwRepeatBtn").addEventListener("click", () => {
    repeatOn = !repeatOn;
    $("mwRepeatBtn").classList.toggle("active", repeatOn);
    toast(repeatOn ? "Đã bật lặp bài" : "Đã tắt lặp bài");
  });
  $("mwClearQueueBtn").addEventListener("click", () => {
    queue = [];
    queueIndex = -1;
    mixSeedTitle = "";
    writeLS(STORAGE.QUEUE, queue);
    renderQueue();
  });
  $("mwVolume").addEventListener("input", () => {
    const v = Number($("mwVolume").value);
    $("mwAudio").volume = v;
    if (ytPlayer && ytPlayer.setVolume) ytPlayer.setVolume(Math.round(v * 100));
  });
  $("mwProgress").addEventListener("input", () => {
    const pct = Number($("mwProgress").value) / 100;
    if (activePlayMode === "audio" && $("mwAudio").duration) {
      $("mwAudio").currentTime = pct * $("mwAudio").duration;
    } else if (activePlayMode === "iframe" && ytPlayer && ytPlayer.getDuration) {
      ytPlayer.seekTo(pct * ytPlayer.getDuration(), true);
    }
  });

  $("mwAudio").addEventListener("timeupdate", () => {
    const a = $("mwAudio");
    $("mwTimeCur").textContent = fmtTime(a.currentTime);
    $("mwTimeDur").textContent = fmtTime(a.duration);
    if (a.duration) $("mwProgress").value = Math.round((a.currentTime / a.duration) * 100);
  });
  $("mwAudio").addEventListener("ended", playNext);
}

/* ===== START ===== */
(async function boot() {
  bindEvents();
  await initData();
  startIntroSequence(false);
})();

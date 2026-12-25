
const FIREBASE_CONFIG = {
  databaseURL: "https://predatore-default-rtdb.asia-southeast1.firebasedatabase.app",
  apiKey: "AIzaSyCGp9gnvNM1WhZFYEDHU851McNANFMFUAo",
  adminEmail: "admin@predatore.com",
  // Khuyến nghị: dán User UID của admin@predatore.com (copy từ Firebase Console → Authentication → Users)
  adminUid: "WRUisR8z4LZRHhkrBtfM0wOuHqr1",
  // Đuôi email nội bộ dùng để ánh xạ username thành viên sang Firebase Email/Password Auth
  memberEmailDomain: "members.predatore.app"
};

const STORAGE = {
  SCRIPTS: "pedatore_scripts_v1",
  SESSION: "pedatore_session_v1",
  FB_AUTH: "pedatore_fb_auth_v1",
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

// Firebase sync state
let fbAuth = null;                  // { idToken, refreshToken, expiresAt, email, localId }
let fbRemoteScriptsState = "idle";  // idle | loaded | empty | error
let fbHasEverSyncedScripts = false; // true khi Firebase đã từng có dữ liệu hoặc admin đã lưu/xóa
let fbScriptsES = null;
let fbCommentsES = null;
let fbPollTimer = null;
let fbCommentsMap = {};             // { [scriptId]: { [pushKey]: commentObj } }
let fbUsersMap = {};                // { [uid]: memberProfileObj }
let fbRemoteUsersState = "idle";    // idle | loaded | empty | denied | error
let fbUsersES = null;
let fbUsersPollTimer = null;
let fbMemberCheckPromise = null;
let fbMemberES = null;
let fbMemberPollTimer = null;
let banSequenceActive = false;
let banCountdownTimer = null;
let banIntroTimers = [];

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
let ytPlayerReady = false;
let ytPendingVideoId = null;
let ytApiLoading = false;
let activePlayMode = "none"; // none | audio | iframe
let wantsPlaying = false;
let endedHandledForSeq = -1;
let ytProgressTimer = null;
const audioStreamCache = new Map(); // videoId -> { audioUrl, related, ts }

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

/* ===== FIREBASE HELPERS (REST API + SSE REAL-TIME, ZERO SDK) ===== */
const FB_DB = FIREBASE_CONFIG.databaseURL.replace(/\/+$/, "");

function fbSafeKey(id) {
  return String(id || "").trim().replace(/[.#$\[\]\/]/g, "-") || `script-${Date.now().toString(36)}`;
}

function slugifyScriptId(title) {
  const base = String(title || "script")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return `${base || "script"}-${Date.now().toString(36)}`;
}

function normalizeScriptObj(raw, fallbackId) {
  if (!raw || typeof raw !== "object") return null;
  const id = fbSafeKey(raw.id || fallbackId);
  let tags = [];
  if (Array.isArray(raw.tags)) tags = raw.tags.map((x) => String(x).trim()).filter(Boolean);
  else if (typeof raw.tags === "string") tags = raw.tags.split(",").map((x) => x.trim()).filter(Boolean);
  return {
    id,
    title: String(raw.title || "Untitled Script"),
    game: String(raw.game || "Universal"),
    version: String(raw.version || "v1.0"),
    status: String(raw.status || "Hoạt động"),
    author: String(raw.author || "admin"),
    createdAt: String(raw.createdAt || todayStr()),
    createdAtMs: Number(raw.createdAtMs) || 0,
    updatedAtMs: Number(raw.updatedAtMs) || 0,
    views: Number(raw.views) || 0,
    copies: Number(raw.copies) || 0,
    tags,
    description: String(raw.description || ""),
    notes: String(raw.notes || ""),
    code: String(raw.code || "")
  };
}

function sortScriptsList(list, sortMode = "newest") {
  const arr = [...list];
  if (sortMode === "views") arr.sort((a, b) => (Number(b.views) || 0) - (Number(a.views) || 0));
  else if (sortMode === "copies") arr.sort((a, b) => (Number(b.copies) || 0) - (Number(a.copies) || 0));
  else if (sortMode === "name") arr.sort((a, b) => String(a.title || "").localeCompare(String(b.title || ""), "vi"));
  else {
    arr.sort((a, b) => {
      const msDiff = (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0);
      if (msDiff !== 0) return msDiff;
      const dateDiff = String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
      if (dateDiff !== 0) return dateDiff;
      return String(b.id || "").localeCompare(String(a.id || ""));
    });
  }
  return arr;
}

function normalizeFirebaseScripts(data) {
  if (!data) return [];
  const out = [];
  if (Array.isArray(data)) {
    data.forEach((item, idx) => {
      const norm = normalizeScriptObj(item, item?.id || `script-${idx}`);
      if (norm) out.push(norm);
    });
  } else if (typeof data === "object") {
    Object.entries(data).forEach(([key, item]) => {
      const norm = normalizeScriptObj(item, key);
      if (norm) out.push(norm);
    });
  }
  return sortScriptsList(out, "newest");
}

function scriptsArrayToMap(list) {
  const map = {};
  (list || []).forEach((s, idx) => {
    const norm = normalizeScriptObj(s, `script-${idx}`);
    if (norm) map[fbSafeKey(norm.id)] = norm;
  });
  return map;
}

function normalizeCommentsForScript(raw) {
  const bucket = {};
  if (!raw) return bucket;
  if (Array.isArray(raw)) {
    raw.forEach((c, idx) => {
      if (c && typeof c === "object" && c.text) {
        bucket[`idx_${idx}`] = {
          id: `idx_${idx}`,
          uid: String(c.uid || ""),
          user: String(c.user || "member"),
          date: String(c.date || ""),
          createdAtMs: Number(c.createdAtMs) || idx,
          text: String(c.text)
        };
      }
    });
  } else if (typeof raw === "object") {
    Object.entries(raw).forEach(([k, c]) => {
      if (c && typeof c === "object" && c.text) {
        bucket[k] = {
          id: c.id || k,
          uid: String(c.uid || ""),
          user: String(c.user || "member"),
          date: String(c.date || ""),
          createdAtMs: Number(c.createdAtMs) || 0,
          text: String(c.text)
        };
      }
    });
  }
  return bucket;
}

function syncCommentsArrayFromMap(scriptId) {
  if (scriptId) {
    const bucket = fbCommentsMap[scriptId] || {};
    comments[scriptId] = Object.values(bucket).sort((a, b) => (a.createdAtMs || 0) - (b.createdAtMs || 0));
  } else {
    const next = {};
    Object.entries(fbCommentsMap).forEach(([sid, bucket]) => {
      next[sid] = Object.values(bucket || {}).sort((a, b) => (a.createdAtMs || 0) - (b.createdAtMs || 0));
    });
    comments = next;
  }
  writeLS(STORAGE.COMMENTS, comments);
}

function isRootAdminAuth(auth = fbAuth) {
  if (!auth || !auth.idToken) return false;
  const configuredUid = String(FIREBASE_CONFIG.adminUid || "").trim();
  if (configuredUid && !configuredUid.startsWith("THAY_BANG")) {
    return String(auth.localId || "") === configuredUid;
  }
  return String(auth.email || "").toLowerCase() === String(FIREBASE_CONFIG.adminEmail || "").toLowerCase();
}

function isRootAdminProfile(u) {
  if (!u) return false;
  const configuredUid = String(FIREBASE_CONFIG.adminUid || "").trim();
  if (configuredUid && !configuredUid.startsWith("THAY_BANG") && String(u.uid || "") === configuredUid) return true;
  return String(u.username || "").toLowerCase() === "admin" && u.role === "admin";
}

function usernameToMemberEmail(username) {
  return `${String(username || "").trim().toLowerCase()}@${FIREBASE_CONFIG.memberEmailDomain}`;
}

function normalizeMemberObj(raw, fallbackUid) {
  if (!raw || typeof raw !== "object") return null;
  const uid = String(raw.uid || fallbackUid || "").trim();
  if (!uid) return null;
  const username = String(raw.username || "member").trim();
  return {
    uid,
    username,
    usernameLower: String(raw.usernameLower || username).toLowerCase(),
    role: raw.role === "admin" ? "admin" : "member",
    banned: Boolean(raw.banned),
    createdAt: String(raw.createdAt || ""),
    createdAtMs: Number(raw.createdAtMs) || 0,
    updatedAtMs: Number(raw.updatedAtMs) || 0
  };
}

function syncUsersArrayFromMap() {
  const list = [];
  Object.entries(fbUsersMap || {}).forEach(([uid, val]) => {
    const norm = normalizeMemberObj(val, uid);
    if (norm) list.push(norm);
  });
  list.sort((a, b) => {
    const msDiff = (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0);
    if (msDiff !== 0) return msDiff;
    const dDiff = String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
    if (dDiff !== 0) return dDiff;
    return String(a.username || "").localeCompare(String(b.username || ""), "vi");
  });
  users = list;
}

function getMemberRowsOnly() {
  return (users || []).filter((u) => !isRootAdminProfile(u));
}

function getDisplayUserCount() {
  if (fbRemoteUsersState === "loaded" || fbRemoteUsersState === "empty") {
    return String(1 + getMemberRowsOnly().length);
  }
  return "—";
}

function renderUserCounts() {
  const countText = getDisplayUserCount();
  const statEl = $("statUsers");
  if (statEl) statEl.textContent = countText;
  const ovEl = $("ovUsers");
  if (ovEl && currentView === "admin") ovEl.textContent = countText;
}

function clearLocalAuthState() {
  fbAuth = null;
  session = null;
  writeLS(STORAGE.FB_AUTH, null);
  writeLS(STORAGE.SESSION, null);
  stopUsersRealtime();
  stopMemberBanWatcher();
  fbUsersMap = {};
  users = [];
  fbRemoteUsersState = "idle";
}

/* ===== REAL-TIME BAN WATCHER & INTRO BỊ CẤM (15s AUTO-KICK) ===== */
function stopMemberBanWatcher() {
  if (fbMemberPollTimer) {
    clearInterval(fbMemberPollTimer);
    fbMemberPollTimer = null;
  }
  if (fbMemberES) {
    try { fbMemberES.close(); } catch {}
    fbMemberES = null;
  }
}

function startMemberBanPolling() {
  if (fbMemberPollTimer || !session || !fbAuth || isRootAdminAuth(fbAuth)) return;
  fbMemberPollTimer = setInterval(() => {
    if (!session || !fbAuth || isRootAdminAuth(fbAuth) || banSequenceActive) return;
    verifyCurrentMemberSession();
  }, 6000);
}

async function startMemberBanWatcher() {
  stopMemberBanWatcher();
  if (!session || !fbAuth || isRootAdminAuth(fbAuth) || !fbAuth.localId) return;

  startMemberBanPolling();

  if (typeof window.EventSource !== "function") return;
  const token = await getValidFbToken(false);
  if (!token || !fbAuth || !fbAuth.localId) return;

  try {
    const uid = encodeURIComponent(fbAuth.localId);
    fbMemberES = new EventSource(`${FB_DB}/users/${uid}.json?auth=${encodeURIComponent(token)}`);

    const handleMemberProfileUpdate = (rawEventData) => {
      if (banSequenceActive || !session || isRootAdminAuth(fbAuth)) return;
      try {
        const payload = JSON.parse(rawEventData);
        const path = String(payload?.path || "/");
        const data = payload?.data;

        if (path === "/" && data === null) {
          triggerBanSequence(session.username, "Tài khoản của bạn đã bị quản trị viên thu hồi quyền truy cập.");
          return;
        }
        if (path === "/" && data && typeof data === "object" && data.banned === true) {
          triggerBanSequence(data.username || session.username);
          return;
        }
        if (path === "/banned" && data === true) {
          triggerBanSequence(session.username);
        }
      } catch {}
    };

    fbMemberES.addEventListener("put", (e) => handleMemberProfileUpdate(e.data));
    fbMemberES.addEventListener("patch", (e) => handleMemberProfileUpdate(e.data));
    fbMemberES.onerror = () => {
      if (fbMemberES) {
        try { fbMemberES.close(); } catch {}
        fbMemberES = null;
      }
      startMemberBanPolling();
    };
  } catch {
    startMemberBanPolling();
  }
}

function playBanAlertSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const tones = [
      { freq: 185, start: 0, dur: 0.22, type: "sawtooth", vol: 0.08 },
      { freq: 138, start: 0.24, dur: 0.28, type: "sawtooth", vol: 0.09 },
      { freq: 92, start: 0.65, dur: 0.5, type: "triangle", vol: 0.13 }
    ];
    tones.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = n.type;
      osc.frequency.setValueAtTime(n.freq, ctx.currentTime + n.start);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + n.start);
      gain.gain.exponentialRampToValueAtTime(n.vol, ctx.currentTime + n.start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + n.start + n.dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + n.start);
      osc.stop(ctx.currentTime + n.start + n.dur + 0.02);
    });
  } catch {}
}

function clearBanTimers() {
  banIntroTimers.forEach(clearTimeout);
  banIntroTimers = [];
  if (banCountdownTimer) {
    clearInterval(banCountdownTimer);
    banCountdownTimer = null;
  }
}

function finishBanRedirect() {
  clearBanTimers();
  const overlay = $("banOverlay");
  if (overlay) {
    overlay.classList.add("fade-out");
    setTimeout(() => {
      overlay.classList.add("hidden");
      overlay.classList.remove("fade-out", "ban-shake");
      banSequenceActive = false;
      goHome();
      openAuthModal("login");
      showAuthError("Tài khoản của bạn đã bị cấm! Vui lòng đăng nhập bằng tài khoản khác.");
    }, 380);
  } else {
    banSequenceActive = false;
    goHome();
    openAuthModal("login");
  }
}

function triggerBanSequence(bannedUsername = "", customDesc = "") {
  if (banSequenceActive) return;
  banSequenceActive = true;
  clearBanTimers();
  clearIntroTimers();

  wantsPlaying = false;
  stopCurrentPlayback(true);
  clearLocalAuthState();
  updateAuthUI();
  renderUserCounts();
  updateFbSyncBar();

  ["introOverlay", "musicPromptModal", "collabOverlay", "scriptModal", "authModal"].forEach((id) => {
    const el = $(id);
    if (el) el.classList.add("hidden");
  });

  const overlay = $("banOverlay");
  const introStage = $("banIntroStage");
  const shock = $("banShockwave");
  const stamp = $("banStamp");
  const dialog = $("banDialog");
  const descEl = $("banDialogDesc");
  const countEl = $("banCountdownNum");
  const barEl = $("banProgressFill");

  if (!overlay || !introStage || !dialog) {
    banSequenceActive = false;
    goHome();
    openAuthModal("login");
    showAuthError("Bạn đã bị cấm!");
    return;
  }

  const cleanUser = String(bannedUsername || "").trim();
  if (descEl) {
    descEl.innerHTML = customDesc
      ? esc(customDesc)
      : (cleanUser
        ? `Tài khoản <strong>@${esc(cleanUser)}</strong> đã bị quản trị viên khóa quyền truy cập trên hệ thống PedatorE.`
        : "Tài khoản của bạn đã bị quản trị viên khóa quyền truy cập trên hệ thống PedatorE.");
  }

  overlay.classList.remove("hidden", "fade-out", "ban-shake");
  introStage.classList.remove("hidden", "hide-out");
  shock.classList.remove("boom");
  stamp.classList.remove("slam");
  dialog.classList.add("hidden");
  if (countEl) countEl.textContent = "15";
  if (barEl) {
    barEl.style.transition = "none";
    barEl.style.width = "100%";
  }
  void overlay.offsetWidth;

  playBanAlertSound();

  banIntroTimers.push(setTimeout(() => {
    shock.classList.add("boom");
  }, 180));

  banIntroTimers.push(setTimeout(() => {
    stamp.classList.add("slam");
    overlay.classList.add("ban-shake");
  }, 720));

  banIntroTimers.push(setTimeout(() => {
    introStage.classList.add("hide-out");
  }, 2050));

  banIntroTimers.push(setTimeout(() => {
    introStage.classList.add("hidden");
    dialog.classList.remove("hidden");

    let remain = 15;
    if (countEl) countEl.textContent = String(remain);
    if (barEl) {
      barEl.style.transition = "width 1s linear";
      requestAnimationFrame(() => {
        barEl.style.width = `${Math.round(((remain - 1) / 15) * 100)}%`;
      });
    }

    banCountdownTimer = setInterval(() => {
      remain -= 1;
      if (countEl) countEl.textContent = String(Math.max(0, remain));
      if (barEl) {
        barEl.style.width = `${Math.max(0, Math.round(((remain - 1) / 15) * 100))}%`;
      }
      if (remain <= 0) {
        finishBanRedirect();
      }
    }, 1000);
  }, 2450));
}

function translateFbAuthError(code, context = "login") {
  const raw = String(code || "").toUpperCase();
  const baseCode = raw.split(" ")[0].replace(/:$/, "");
  switch (baseCode) {
    case "INVALID_LOGIN_CREDENTIALS":
    case "INVALID_PASSWORD":
    case "EMAIL_NOT_FOUND":
      return context === "admin"
        ? `Sai mật khẩu hoặc chưa tạo tài khoản ${FIREBASE_CONFIG.adminEmail} trong Database.`
        : "Sai tên đăng nhập hoặc mật khẩu.";
    case "EMAIL_EXISTS":
      return "Tên đăng nhập (hoặc email) này đã được đăng ký.";
    case "WEAK_PASSWORD":
      return "Mật khẩu quá yếu — Yêu cầu tối thiểu 6 ký tự.";
    case "INVALID_EMAIL":
      return "Tên đăng nhập hoặc email không hợp lệ.";
    case "TOO_MANY_ATTEMPTS_TRY_LATER":
      return "Thử quá nhiều lần, vui lòng đợi vài phút rồi thử lại.";
    case "USER_DISABLED":
      return "Tài khoản này đã bị vô hiệu hóa trên Database.";
    case "OPERATION_NOT_ALLOWED":
      return "Chưa bật phương thức Email/Password trong Database Authentication → Sign-in method.";
    case "ADMIN_ONLY_OPERATION":
      return "Database đang tắt tự đăng ký tài khoản mới!";
    case "API_KEY_INVALID":
    case "INVALID_API_KEY":
      return "Web API Key Database không hợp lệ.";
    case "NETWORK_REQUEST_FAILED":
      return "Không kết nối được tới Database. Kiểm tra lại mạng internet.";
    default:
      return code ? `Lỗi Database Auth: ${code}` : "Không xác thực được với Database.";
  }
}

async function fbFetchWithTimeout(url, options = {}, ms = 9000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...options, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

function saveFbAuthFromResponse(data, fallbackEmail) {
  const expiresInSec = Number(data.expiresIn) || 3600;
  const auth = {
    idToken: data.idToken,
    refreshToken: data.refreshToken,
    expiresAt: Date.now() + expiresInSec * 1000,
    email: data.email || fallbackEmail,
    localId: data.localId || ""
  };
  fbAuth = auth;
  writeLS(STORAGE.FB_AUTH, auth);
  return auth;
}

async function fbSignInWithPassword(email, password, context = "login") {
  const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`;
  const res = await fbFetchWithTimeout(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, returnSecureToken: true })
  }, 10000);
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.idToken) {
    const code = data?.error?.message || `HTTP_${res.status}`;
    const err = new Error(translateFbAuthError(code, context));
    err.code = code;
    throw err;
  }
  return saveFbAuthFromResponse(data, email);
}

async function fbSignUpWithPassword(email, password) {
  const url = `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`;
  const res = await fbFetchWithTimeout(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, returnSecureToken: true })
  }, 10000);
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.idToken) {
    const code = data?.error?.message || `HTTP_${res.status}`;
    const err = new Error(translateFbAuthError(code, "register"));
    err.code = code;
    throw err;
  }
  return saveFbAuthFromResponse(data, email);
}

async function fbDeleteAccountByToken(idToken) {
  if (!idToken) return false;
  try {
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:delete?key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`;
    const res = await fbFetchWithTimeout(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken })
    }, 8000);
    return res.ok;
  } catch {
    return false;
  }
}

async function refreshFbToken() {
  if (!fbAuth || !fbAuth.refreshToken) return null;
  try {
    const url = `https://securetoken.googleapis.com/v1/token?key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`;
    const res = await fbFetchWithTimeout(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(fbAuth.refreshToken)}`
    }, 10000);
    if (!res.ok) {
      fbAuth = null;
      writeLS(STORAGE.FB_AUTH, null);
      return null;
    }
    const data = await res.json();
    if (!data.id_token) return null;
    fbAuth = {
      idToken: data.id_token,
      refreshToken: data.refresh_token || fbAuth.refreshToken,
      expiresAt: Date.now() + (Number(data.expires_in) || 3600) * 1000,
      email: fbAuth.email,
      localId: data.user_id || fbAuth.localId
    };
    writeLS(STORAGE.FB_AUTH, fbAuth);
    return fbAuth.idToken;
  } catch {
    return null;
  }
}

async function getValidFbToken(forceRefresh = false) {
  if (!fbAuth) return null;
  if (!forceRefresh && fbAuth.idToken && Date.now() < (Number(fbAuth.expiresAt) || 0) - 60000) {
    return fbAuth.idToken;
  }
  return await refreshFbToken();
}

function handleFbSessionExpired(customMsg = "") {
  const wasAdmin = isAdmin();
  clearLocalAuthState();
  updateAuthUI();
  renderUserCounts();
  updateFbSyncBar();
  if (currentView === "admin") goHome();
  toast(customMsg || (wasAdmin
    ? "Phiên Admin Database đã hết hạn — vui lòng đăng nhập lại!"
    : "Phiên đăng nhập Database đã hết hạn — vui lòng đăng nhập lại!"));
  openAuthModal("login");
}

async function fbDbRequest(path, options = {}, requireAuth = false) {
  const cleanPath = String(path || "").replace(/^\/+/, "").replace(/\/+$/, "");
  const makeUrl = (token) => {
    const authPart = token ? `?auth=${encodeURIComponent(token)}` : "";
    return `${FB_DB}/${cleanPath}.json${authPart}`;
  };

  let token = null;
  if (requireAuth) {
    token = await getValidFbToken(false);
    if (!token) {
      const err = new Error("AUTH_REQUIRED");
      err.status = 401;
      throw err;
    }
  }

  const fetchOpts = {
    method: options.method || "GET",
    cache: "no-store",
    headers: options.body !== undefined ? { "Content-Type": "application/json", ...(options.headers || {}) } : (options.headers || {}),
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined
  };

  let res = await fbFetchWithTimeout(makeUrl(token), fetchOpts, options.timeout || 10000);
  if (requireAuth && res.status === 401) {
    token = await getValidFbToken(true);
    if (token) {
      res = await fbFetchWithTimeout(makeUrl(token), fetchOpts, options.timeout || 10000);
    }
  }

  const text = await res.text();
  let json = null;
  try { json = text ? JSON.parse(text) : null; } catch { json = null; }

  if (!res.ok) {
    const msg = (json && json.error) ? json.error : `HTTP ${res.status}`;
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return json;
}

function formatFbWriteError(err) {
  if (!err) return "Lỗi không xác định khi lưu lên Database.";
  if (err.message === "AUTH_REQUIRED" || err.status === 401) {
    return "Phiên Admin Database hết hạn — vui lòng đăng nhập lại.";
  }
  if (err.status === 403 || /permission denied/i.test(String(err.message))) {
    return "Database từ chối quyền truy cập (403). Kiểm tra lại Rules Realtime Database và đăng nhập đúng tài khoản Admin.";
  }
  if (err.name === "AbortError") {
    return "Kết nối bị quá thời gian (timeout). Kiểm tra lại mạng internet.";
  }
  return `Không lưu được lên Database: ${err.message || err}`;
}

async function fetchRemoteScripts(showToast = false) {
  try {
    const data = await fbDbRequest("scripts", { timeout: 8000 }, false);
    if (data && typeof data === "object") {
      const normalized = normalizeFirebaseScripts(data);
      if (normalized.length > 0) {
        scripts = normalized;
        fbRemoteScriptsState = "loaded";
        fbHasEverSyncedScripts = true;
        writeLS(STORAGE.SCRIPTS, scripts);
      } else {
        fbRemoteScriptsState = "empty";
        if (fbHasEverSyncedScripts) {
          scripts = [];
          writeLS(STORAGE.SCRIPTS, scripts);
        }
      }
    } else {
      fbRemoteScriptsState = "empty";
      if (fbHasEverSyncedScripts) {
        scripts = [];
        writeLS(STORAGE.SCRIPTS, scripts);
      }
    }
    syncUiAfterScriptsChange();
    if (showToast) toast("Đã tải lại dữ liệu mới nhất từ Database!");
    return true;
  } catch (err) {
    fbRemoteScriptsState = "error";
    updateFbSyncBar();
    if (showToast) toast("Không tải được — kiểm tra mạng internet.");
    return false;
  }
}

async function fetchRemoteComments() {
  try {
    const data = await fbDbRequest("comments", { timeout: 8000 }, false);
    const nextMap = {};
    if (data && typeof data === "object") {
      Object.entries(data).forEach(([sid, val]) => {
        nextMap[sid] = normalizeCommentsForScript(val);
      });
    }
    fbCommentsMap = nextMap;
    syncCommentsArrayFromMap();
    if (activeScriptId && !$("scriptModal").classList.contains("hidden")) {
      renderComments(activeScriptId);
    }
    return true;
  } catch {
    return false;
  }
}

async function fetchRemoteUsers(showToast = false) {
  const adminNow = isAdmin();
  try {
    const data = await fbDbRequest("users", { timeout: 8000 }, adminNow);
    const nextMap = {};
    if (data && typeof data === "object") {
      Object.entries(data).forEach(([uid, val]) => {
        const norm = normalizeMemberObj(val, uid);
        if (norm) nextMap[uid] = norm;
      });
    }
    fbUsersMap = nextMap;
    syncUsersArrayFromMap();
    fbRemoteUsersState = getMemberRowsOnly().length > 0 ? "loaded" : "empty";
    renderUserCounts();
    if (currentView === "admin") renderAdminUserTable();
    updateFbSyncBar();
    if (showToast) toast(`Đã tải ${getMemberRowsOnly().length} thành viên từ Database!`);
    return true;
  } catch (err) {
    if (err.message === "AUTH_REQUIRED" || err.status === 401) {
      if (adminNow) handleFbSessionExpired();
      return false;
    }
    if (err.status === 403 || /permission denied/i.test(String(err.message))) {
      fbRemoteUsersState = "denied";
      if (adminNow) {
        fbUsersMap = {};
        users = [];
        if (currentView === "admin") renderAdminUserTable();
        updateFbSyncBar();
        if (showToast) toast("Database chặn đọc nhánh users (403) — kiểm tra lại Rules!");
      }
      renderUserCounts();
      return false;
    }
    if (adminNow) {
      fbRemoteUsersState = "error";
      if (currentView === "admin") renderAdminUserTable();
      updateFbSyncBar();
      if (showToast) toast("Không tải được danh sách thành viên từ Database.");
    }
    return false;
  }
}

async function verifyCurrentMemberSession() {
  if (!session || !fbAuth || isRootAdminAuth(fbAuth)) return true;
  if (!fbAuth.localId) return true;
  if (fbMemberCheckPromise) return fbMemberCheckPromise;

  fbMemberCheckPromise = (async () => {
    try {
      const profile = await fbDbRequest(`users/${encodeURIComponent(fbAuth.localId)}`, { timeout: 8000 }, true);
      if (!profile || typeof profile !== "object") {
        clearLocalAuthState();
        updateAuthUI();
        renderUserCounts();
        toast("Tài khoản của bạn đã bị Admin xóa hồ sơ hoặc chưa hoàn tất đăng ký.");
        return false;
      }
      if (profile.banned) {
        triggerBanSequence(profile.username || session?.username || "");
        return false;
      }
      const norm = normalizeMemberObj(profile, fbAuth.localId);
      if (norm && (session.username !== norm.username || session.uid !== norm.uid)) {
        session = {
          username: norm.username,
          role: "member",
          uid: norm.uid,
          email: fbAuth.email || "",
          isFirebaseMember: true
        };
        writeLS(STORAGE.SESSION, session);
        updateAuthUI();
      }
      return true;
    } catch (err) {
      if (err.message === "AUTH_REQUIRED" || err.status === 401) {
        handleFbSessionExpired();
        return false;
      }
      return true;
    } finally {
      fbMemberCheckPromise = null;
    }
  })();

  return fbMemberCheckPromise;
}

async function pushAllScriptsToFirebase(silent = false) {
  const map = scriptsArrayToMap(scripts);
  await fbDbRequest("scripts", { method: "PUT", body: map }, true);
  fbRemoteScriptsState = Object.keys(map).length > 0 ? "loaded" : "empty";
  fbHasEverSyncedScripts = true;
  scripts = normalizeFirebaseScripts(map);
  writeLS(STORAGE.SCRIPTS, scripts);
  syncUiAfterScriptsChange();
  if (!silent) toast(`Đã đồng bộ toàn bộ ${scripts.length} script lên Database!`);
}

function syncUiAfterScriptsChange() {
  renderCategories();
  renderScripts();
  renderStats();
  if (currentView === "admin") {
    $("ovScripts").textContent = scripts.length;
    $("ovCopies").textContent = scripts.reduce((a, b) => a + (Number(b.copies) || 0), 0);
    $("ovViews").textContent = scripts.reduce((a, b) => a + (Number(b.views) || 0), 0);
    $("ovUsers").textContent = getDisplayUserCount();
    renderAdminScriptTable();
  }
  updateFbSyncBar();
}

function applyScriptsSseEvent(type, payload) {
  if (!payload || typeof payload !== "object") return;
  const path = String(payload.path || "/");
  const data = payload.data;
  const parts = path.split("/").filter(Boolean);

  if (parts.length === 0) {
    if (type === "put") {
      if (data === null) {
        fbRemoteScriptsState = "empty";
        if (fbHasEverSyncedScripts) {
          scripts = [];
          writeLS(STORAGE.SCRIPTS, scripts);
          syncUiAfterScriptsChange();
        } else {
          updateFbSyncBar();
        }
      } else {
        const normalized = normalizeFirebaseScripts(data);
        if (normalized.length > 0) {
          scripts = normalized;
          fbRemoteScriptsState = "loaded";
          fbHasEverSyncedScripts = true;
          writeLS(STORAGE.SCRIPTS, scripts);
          syncUiAfterScriptsChange();
        } else {
          fbRemoteScriptsState = "empty";
          updateFbSyncBar();
        }
      }
    } else if (type === "patch" && data && typeof data === "object") {
      const map = scriptsArrayToMap(scripts);
      Object.entries(data).forEach(([k, v]) => {
        if (v === null) delete map[k];
        else {
          const norm = normalizeScriptObj(v, k);
          if (norm) map[norm.id] = norm;
        }
      });
      scripts = normalizeFirebaseScripts(map);
      fbHasEverSyncedScripts = true;
      fbRemoteScriptsState = scripts.length ? "loaded" : "empty";
      writeLS(STORAGE.SCRIPTS, scripts);
      syncUiAfterScriptsChange();
    }
    return;
  }

  if (parts.length === 1) {
    const sid = parts[0];
    if (data === null) {
      scripts = scripts.filter((x) => fbSafeKey(x.id) !== sid && x.id !== sid);
      fbHasEverSyncedScripts = true;
      fbRemoteScriptsState = scripts.length ? "loaded" : "empty";
    } else if (type === "put") {
      const norm = normalizeScriptObj(data, sid);
      if (!norm) return;
      const idx = scripts.findIndex((x) => x.id === norm.id || fbSafeKey(x.id) === sid);
      if (idx >= 0) scripts[idx] = norm;
      else scripts.unshift(norm);
      scripts = sortScriptsList(scripts, "newest");
      fbHasEverSyncedScripts = true;
      fbRemoteScriptsState = "loaded";
    } else if (type === "patch" && typeof data === "object") {
      const idx = scripts.findIndex((x) => x.id === sid || fbSafeKey(x.id) === sid);
      if (idx >= 0) {
        scripts[idx] = normalizeScriptObj({ ...scripts[idx], ...data }, sid);
        scripts = sortScriptsList(scripts, "newest");
      } else {
        fetchRemoteScripts(false);
        return;
      }
    }
    writeLS(STORAGE.SCRIPTS, scripts);
    syncUiAfterScriptsChange();
    return;
  }

  if (parts.length === 2 && type === "put") {
    const [sid, field] = parts;
    const idx = scripts.findIndex((x) => x.id === sid || fbSafeKey(x.id) === sid);
    if (idx >= 0) {
      const updated = { ...scripts[idx], [field]: data };
      scripts[idx] = normalizeScriptObj(updated, sid);
      writeLS(STORAGE.SCRIPTS, scripts);
      syncUiAfterScriptsChange();
    } else {
      fetchRemoteScripts(false);
    }
    return;
  }

  fetchRemoteScripts(false);
}

function applyCommentsSseEvent(type, payload) {
  if (!payload || typeof payload !== "object") return;
  const path = String(payload.path || "/");
  const data = payload.data;
  const parts = path.split("/").filter(Boolean);

  if (parts.length === 0) {
    if (type === "put") {
      const nextMap = {};
      if (data && typeof data === "object") {
        Object.entries(data).forEach(([sid, val]) => {
          nextMap[sid] = normalizeCommentsForScript(val);
        });
      }
      fbCommentsMap = nextMap;
      syncCommentsArrayFromMap();
    } else if (type === "patch" && data && typeof data === "object") {
      Object.entries(data).forEach(([sid, val]) => {
        if (val === null) delete fbCommentsMap[sid];
        else fbCommentsMap[sid] = normalizeCommentsForScript(val);
      });
      syncCommentsArrayFromMap();
    }
  } else if (parts.length === 1) {
    const sid = parts[0];
    if (data === null) delete fbCommentsMap[sid];
    else if (type === "put") fbCommentsMap[sid] = normalizeCommentsForScript(data);
    else if (type === "patch" && data && typeof data === "object") {
      fbCommentsMap[sid] = fbCommentsMap[sid] || {};
      Object.entries(data).forEach(([k, v]) => {
        if (v === null) delete fbCommentsMap[sid][k];
        else if (v && typeof v === "object" && v.text) {
          fbCommentsMap[sid][k] = { id: v.id || k, uid: String(v.uid || ""), user: String(v.user || "member"), date: String(v.date || ""), createdAtMs: Number(v.createdAtMs) || 0, text: String(v.text) };
        }
      });
    }
    syncCommentsArrayFromMap(sid);
  } else if (parts.length === 2) {
    const [sid, pushKey] = parts;
    fbCommentsMap[sid] = fbCommentsMap[sid] || {};
    if (data === null) delete fbCommentsMap[sid][pushKey];
    else if (data && typeof data === "object" && data.text) {
      fbCommentsMap[sid][pushKey] = { id: data.id || pushKey, uid: String(data.uid || ""), user: String(data.user || "member"), date: String(data.date || ""), createdAtMs: Number(data.createdAtMs) || 0, text: String(data.text) };
    }
    syncCommentsArrayFromMap(sid);
  } else {
    fetchRemoteComments();
    return;
  }

  if (activeScriptId && !$("scriptModal").classList.contains("hidden")) {
    renderComments(activeScriptId);
  }
}

function startFallbackPolling() {
  if (fbPollTimer) return;
  fbPollTimer = setInterval(() => {
    if (document.hidden) return;
    fetchRemoteScripts(false);
    fetchRemoteComments();
  }, 15000);
}

function stopFallbackPolling() {
  if (fbPollTimer) {
    clearInterval(fbPollTimer);
    fbPollTimer = null;
  }
}

function applyUsersSseEvent(type, payload) {
  if (!payload || typeof payload !== "object") return;
  const path = String(payload.path || "/");
  const data = payload.data;
  const parts = path.split("/").filter(Boolean);

  if (parts.length === 0) {
    if (type === "put") {
      const nextMap = {};
      if (data && typeof data === "object") {
        Object.entries(data).forEach(([uid, val]) => {
          const norm = normalizeMemberObj(val, uid);
          if (norm) nextMap[uid] = norm;
        });
      }
      fbUsersMap = nextMap;
    } else if (type === "patch" && data && typeof data === "object") {
      Object.entries(data).forEach(([uid, val]) => {
        if (val === null) delete fbUsersMap[uid];
        else {
          const norm = normalizeMemberObj(val, uid);
          if (norm) fbUsersMap[uid] = norm;
        }
      });
    }
  } else if (parts.length === 1) {
    const uid = parts[0];
    if (data === null) delete fbUsersMap[uid];
    else if (type === "put") {
      const norm = normalizeMemberObj(data, uid);
      if (norm) fbUsersMap[uid] = norm;
    } else if (type === "patch" && data && typeof data === "object") {
      const norm = normalizeMemberObj({ ...(fbUsersMap[uid] || { uid }), ...data }, uid);
      if (norm) fbUsersMap[uid] = norm;
    }
  } else if (parts.length === 2 && type === "put") {
    const [uid, field] = parts;
    if (fbUsersMap[uid]) {
      const norm = normalizeMemberObj({ ...fbUsersMap[uid], [field]: data }, uid);
      if (norm) fbUsersMap[uid] = norm;
    } else {
      fetchRemoteUsers(false);
      return;
    }
  } else {
    fetchRemoteUsers(false);
    return;
  }

  syncUsersArrayFromMap();
  fbRemoteUsersState = getMemberRowsOnly().length > 0 ? "loaded" : "empty";
  renderUserCounts();
  if (currentView === "admin") renderAdminUserTable();
  updateFbSyncBar();
}

function startUsersPolling() {
  if (fbUsersPollTimer || !isAdmin()) return;
  fbUsersPollTimer = setInterval(() => {
    if (document.hidden || !isAdmin()) return;
    fetchRemoteUsers(false);
  }, 15000);
}

function stopUsersPolling() {
  if (fbUsersPollTimer) {
    clearInterval(fbUsersPollTimer);
    fbUsersPollTimer = null;
  }
}

function stopUsersRealtime() {
  stopUsersPolling();
  if (fbUsersES) {
    try { fbUsersES.close(); } catch {}
    fbUsersES = null;
  }
}

async function startUsersRealtime() {
  if (!isAdmin()) {
    stopUsersRealtime();
    return;
  }
  if (typeof window.EventSource !== "function") {
    startUsersPolling();
    return;
  }
  const token = await getValidFbToken(false);
  if (!token) return;
  stopUsersRealtime();
  try {
    fbUsersES = new EventSource(`${FB_DB}/users.json?auth=${encodeURIComponent(token)}`);
    fbUsersES.addEventListener("put", (e) => {
      stopUsersPolling();
      try { applyUsersSseEvent("put", JSON.parse(e.data)); } catch {}
    });
    fbUsersES.addEventListener("patch", (e) => {
      stopUsersPolling();
      try { applyUsersSseEvent("patch", JSON.parse(e.data)); } catch {}
    });
    fbUsersES.onerror = () => {
      if (fbUsersES) {
        try { fbUsersES.close(); } catch {}
        fbUsersES = null;
      }
      startUsersPolling();
    };
  } catch {
    startUsersPolling();
  }
}

function startFirebaseRealtime() {
  if (typeof window.EventSource !== "function") {
    startFallbackPolling();
    return;
  }

  if (!fbScriptsES) {
    try {
      fbScriptsES = new EventSource(`${FB_DB}/scripts.json`);
      fbScriptsES.addEventListener("put", (e) => {
        stopFallbackPolling();
        try { applyScriptsSseEvent("put", JSON.parse(e.data)); } catch {}
      });
      fbScriptsES.addEventListener("patch", (e) => {
        stopFallbackPolling();
        try { applyScriptsSseEvent("patch", JSON.parse(e.data)); } catch {}
      });
      fbScriptsES.onerror = () => {
        startFallbackPolling();
      };
    } catch {
      startFallbackPolling();
    }
  }

  if (!fbCommentsES) {
    try {
      fbCommentsES = new EventSource(`${FB_DB}/comments.json`);
      fbCommentsES.addEventListener("put", (e) => {
        try { applyCommentsSseEvent("put", JSON.parse(e.data)); } catch {}
      });
      fbCommentsES.addEventListener("patch", (e) => {
        try { applyCommentsSseEvent("patch", JSON.parse(e.data)); } catch {}
      });
    } catch {}
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      fetchRemoteScripts(false);
      fetchRemoteComments();
      if (isAdmin()) fetchRemoteUsers(false);
      else if (session && fbAuth) verifyCurrentMemberSession();
    }
  });
}

function injectFbSyncBar() {
  const adminView = $("adminView");
  if (!adminView || $("fbSyncBar")) return;
  const bar = document.createElement("div");
  bar.id = "fbSyncBar";
  bar.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;margin:10px 0 14px;border-radius:12px;background:rgba(108,92,231,0.14);border:1px solid rgba(162,155,254,0.32);font-size:13px;";
  bar.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <span id="fbSyncDot" style="width:9px;height:9px;border-radius:50%;background:#6c757d;display:inline-block"></span>
      <span id="fbSyncText">Đang kiểm tra kết nối Databasse...</span>
    </div>
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <button id="fbPullBtn" class="btn btn-xs btn-ghost" type="button">↻ Tải lại Database</button>
      <button id="fbPushAllBtn" class="btn btn-xs btn-primary" type="button">☁ Đồng bộ tất cả lên Database</button>
    </div>
  `;
  const tabs = adminView.querySelector(".admin-tabs");
  if (tabs && tabs.parentNode) tabs.parentNode.insertBefore(bar, tabs);
  else adminView.prepend(bar);

  $("fbPullBtn").addEventListener("click", async () => {
    await fetchRemoteScripts(true);
    await fetchRemoteComments();
    if (isAdmin()) await fetchRemoteUsers(false);
  });
  $("fbPushAllBtn").addEventListener("click", async () => {
    if (!isAdmin()) return;
    if (!confirm(`Đẩy toàn bộ ${scripts.length} script hiện có trên màn hình lên Database (ghi đè dữ liệu cũ trên Database)?`)) return;
    const btn = $("fbPushAllBtn");
    btn.disabled = true;
    btn.textContent = "Đang đồng bộ...";
    try {
      await pushAllScriptsToFirebase(false);
    } catch (err) {
      if (err.message === "AUTH_REQUIRED" || err.status === 401) handleFbSessionExpired();
      else toast(formatFbWriteError(err));
    } finally {
      btn.disabled = false;
      btn.textContent = "☁ Đồng bộ tất cả lên Database";
    }
  });
}

function updateFbSyncBar() {
  const dot = $("fbSyncDot");
  const txt = $("fbSyncText");
  const pushBtn = $("fbPushAllBtn");
  if (!dot || !txt) return;

  if (!isAdmin() || !fbAuth) {
    dot.style.background = "#ff6b6b";
    txt.textContent = "Chưa xác thực Admin — vui lòng đăng nhập lại để đăng/sửa/xóa script.";
    if (pushBtn) pushBtn.disabled = true;
    return;
  }
  if (pushBtn) pushBtn.disabled = false;

  const memberCount = getMemberRowsOnly().length;
  const userPart = (fbRemoteUsersState === "loaded" || fbRemoteUsersState === "empty")
    ? ` • ${memberCount} thành viên`
    : (fbRemoteUsersState === "denied" ? " • nhánh users đang bị chặn quyền đọc (403)" : "");

  if (fbRemoteUsersState === "denied") {
    dot.style.background = "#feca57";
    txt.textContent = `Firebase (${FIREBASE_CONFIG.adminEmail}) • ${scripts.length} script${userPart}`;
  } else if (fbRemoteScriptsState === "loaded") {
    dot.style.background = "#2ed573";
    txt.textContent = `Database đã kết nối (${FIREBASE_CONFIG.adminEmail}) • ${scripts.length} script${userPart} đồng bộ trực tiếp mọi thiết bị.`;
  } else if (fbRemoteScriptsState === "empty") {
    dot.style.background = "#feca57";
    txt.textContent = "Database hiện chưa có dữ liệu script — bấm “Đồng bộ tất cả lên Database” hoặc đăng script mới.";
  } else if (fbRemoteScriptsState === "error") {
    dot.style.background = "#ff6b6b";
    txt.textContent = "Chưa kết nối được Firebase Realtime Database — đang hiển thị bản lưu tạm.";
  } else {
    dot.style.background = "#74b9ff";
    txt.textContent = "Đang kết nối Realtime Database...";
  }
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
  queue = readLS(STORAGE.QUEUE, []);

  // Khôi phục & xác minh phiên Firebase Auth (áp dụng cho cả Admin lẫn Thành viên)
  fbAuth = readLS(STORAGE.FB_AUTH, null);
  session = readLS(STORAGE.SESSION, null);
  let needReloginNotice = false;
  let reloginNoticeText = "Vui lòng đăng nhập lại bằng Database Auth!";

  if (session && fbAuth && fbAuth.idToken) {
    const token = await getValidFbToken(false);
    if (!token) {
      clearLocalAuthState();
      needReloginNotice = true;
      reloginNoticeText = "Phiên đăng nhập đã hết hạn — vui lòng đăng nhập lại!";
    } else if (isRootAdminAuth(fbAuth)) {
      const adminEmailLower = FIREBASE_CONFIG.adminEmail.toLowerCase();
      const displayName = (fbAuth.email || "").toLowerCase() === adminEmailLower
        ? "admin"
        : (session.username || String(fbAuth.email || "admin").split("@")[0]);
      session = {
        username: displayName,
        role: "admin",
        uid: fbAuth.localId || "",
        email: fbAuth.email || FIREBASE_CONFIG.adminEmail,
        isFirebaseAdmin: true
      };
      writeLS(STORAGE.SESSION, session);
    } else {
      session = {
        username: session.username || String(fbAuth.email || "member").split("@")[0],
        role: "member",
        uid: fbAuth.localId || "",
        email: fbAuth.email || "",
        isFirebaseMember: true
      };
      writeLS(STORAGE.SESSION, session);
      await verifyCurrentMemberSession();
    }
  } else if (session || fbAuth) {
    // Loại bỏ phiên đăng nhập localStorage cũ không có Firebase token
    clearLocalAuthState();
    needReloginNotice = true;
    reloginNoticeText = "Hệ thống thành viên đã chuyển sang Cloud Google! — vui lòng đăng nhập hoặc đăng ký lại!";
  }

  const localLegacyScripts = readLS(STORAGE.SCRIPTS, null);
  const loadFallbackScripts = async () => {
    if (Array.isArray(localLegacyScripts) && localLegacyScripts.length > 0) {
      return localLegacyScripts.map((x, i) => normalizeScriptObj(x, x?.id || `local-${i}`)).filter(Boolean);
    }
    try {
      const res = await fetch("scripts.json", { cache: "no-store" });
      if (res.ok) {
        const remote = await res.json();
        if (Array.isArray(remote) && remote.length) {
          return remote.map((x, i) => normalizeScriptObj(x, x?.id || `json-${i}`)).filter(Boolean);
        }
      }
    } catch {}
    return structuredClone(FALLBACK_SCRIPTS).map((x, i) => normalizeScriptObj(x, x?.id || `fb-${i}`));
  };

  // Ưu tiên dữ liệu từ Firebase Realtime Database để mọi máy thấy giống nhau
  try {
    const remoteScripts = await fbDbRequest("scripts", { timeout: 8000 }, false);
    if (remoteScripts && typeof remoteScripts === "object") {
      const normalized = normalizeFirebaseScripts(remoteScripts);
      if (normalized.length > 0) {
        scripts = normalized;
        fbRemoteScriptsState = "loaded";
        fbHasEverSyncedScripts = true;
        writeLS(STORAGE.SCRIPTS, scripts);
      } else {
        fbRemoteScriptsState = "empty";
        scripts = await loadFallbackScripts();
      }
    } else {
      fbRemoteScriptsState = "empty";
      scripts = await loadFallbackScripts();
    }
  } catch {
    fbRemoteScriptsState = "error";
    scripts = await loadFallbackScripts();
  }

  // Tải bình luận từ Firebase
  const okComments = await fetchRemoteComments();
  if (!okComments) {
    comments = readLS(STORAGE.COMMENTS, {});
  }

  // Tải danh sách thành viên (Admin luôn đọc được qua token; khách chỉ đọc số lượng nếu Rules cho phép)
  await fetchRemoteUsers(false);

  injectFbSyncBar();
  applyBranding();
  updateAuthUI();
  renderCategories();
  renderScripts();
  renderStats();
  renderQueue();
  updateFbSyncBar();
  $("mwAutoFillBtn").checked = Boolean(settings.autoFill);

  startFirebaseRealtime();
  if (isAdmin()) startUsersRealtime();
  else if (session && fbAuth) startMemberBanWatcher();

  if (needReloginNotice) {
    toast(reloginNoticeText);
  }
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
  fetchRemoteUsers(false);
  startUsersRealtime();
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
  $("statUsers").textContent = getDisplayUserCount();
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

  list = sortScriptsList(list, sort);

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
  if (isAdmin() && fbAuth && fbRemoteScriptsState === "loaded") {
    fbDbRequest(`scripts/${encodeURIComponent(fbSafeKey(s.id))}`, { method: "PATCH", body: { views: s.views } }, true).catch(() => {});
  }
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

/* ===== AUTH (FIREBASE AUTHENTICATION) ===== */
function isAdmin() {
  return Boolean(session && session.role === "admin" && isRootAdminAuth(fbAuth));
}

function updateAuthUI() {
  if (session && fbAuth) {
    const adminFlag = isAdmin();
    $("navAuthBtn").classList.add("hidden");
    $("userPill").classList.remove("hidden");
    $("userPillName").textContent = `@${session.username}`;
    $("userRoleBadge").textContent = adminFlag ? "ADMIN" : "MEMBER";
    $("userRoleBadge").classList.toggle("admin", adminFlag);
    $("navAdminBtn").classList.toggle("hidden", !adminFlag);
  } else {
    $("navAuthBtn").classList.remove("hidden");
    $("userPill").classList.add("hidden");
    $("navAdminBtn").classList.add("hidden");
  }
}

function openAuthModal(tab = "login") {
  $("authError").classList.add("hidden");
  const uInput = $("loginUser");
  const pInput = $("loginPass");
  const ruInput = $("regUser");
  const rpInput = $("regPass");
  const rp2Input = $("regPass2");
  if (uInput) uInput.placeholder = "admin hoặc tên đăng nhập";
  if (pInput) pInput.placeholder = "Mật khẩu";
  if (ruInput) ruInput.placeholder = "Tên đăng nhập (a-z, 0-9, _)";
  if (rpInput) rpInput.placeholder = "Mật khẩu tối thiểu 6 ký tự";
  if (rp2Input) rp2Input.placeholder = "Nhập lại mật khẩu";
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
  const rawUser = $("loginUser").value.trim();
  const lowerUser = rawUser.toLowerCase();
  const pass = $("loginPass").value;
  if (!rawUser || !pass) return showAuthError("Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.");

  const adminEmailLower = FIREBASE_CONFIG.adminEmail.toLowerCase();
  const isAdminLabel = lowerUser === "admin" || lowerUser === adminEmailLower;
  const email = lowerUser === "admin"
    ? FIREBASE_CONFIG.adminEmail
    : (rawUser.includes("@") ? rawUser : usernameToMemberEmail(rawUser));
  const ctx = isAdminLabel ? "admin" : "login";

  const submitBtn = $("loginForm").querySelector('button[type="submit"]');
  const oldBtnText = submitBtn ? submitBtn.textContent : "";
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Đang xác thực Database...";
  }
  $("authError").classList.add("hidden");

  try {
    const auth = await fbSignInWithPassword(email, pass, ctx);

    if (isRootAdminAuth(auth)) {
      const displayName = (auth.email || "").toLowerCase() === adminEmailLower
        ? "admin"
        : String(auth.email || "admin").split("@")[0];
      session = {
        username: displayName,
        role: "admin",
        uid: auth.localId || "",
        email: auth.email,
        isFirebaseAdmin: true
      };
      writeLS(STORAGE.SESSION, session);
      updateAuthUI();
      updateFbSyncBar();
      $("authModal").classList.add("hidden");
      $("loginForm").reset();
      toast(`Đăng nhập Admin Database thành công (@${session.username})!`);

      // Tải danh sách thành viên & bật đồng bộ thời gian thực cho Admin
      fetchRemoteUsers(false);
      startUsersRealtime();

      // Kiểm tra trạng thái Firebase sau khi đăng nhập (tránh mất dữ liệu cũ đã lưu trên máy)
      if (fbRemoteScriptsState !== "loaded") {
        const prevScripts = [...scripts];
        await fetchRemoteScripts(false);
        if (fbRemoteScriptsState === "empty" && prevScripts.length > 0) {
          scripts = prevScripts;
          const doSeed = confirm(
            `Database hiện chưa có script nào.\nBạn có muốn đẩy toàn bộ ${scripts.length} script đang có trên máy này lên Database ngay bây giờ không?`
          );
          if (doSeed) {
            try {
              await pushAllScriptsToFirebase(false);
            } catch (err) {
              toast(formatFbWriteError(err));
            }
          }
        }
      }
      return;
    }

    // Thành viên: đọc hồ sơ users/{uid} từ Firebase Realtime Database để lấy username & kiểm tra trạng thái khóa
    let profile = null;
    try {
      profile = await fbDbRequest(`users/${encodeURIComponent(auth.localId)}`, { timeout: 8000 }, true);
    } catch (dbErr) {
      clearLocalAuthState();
      updateAuthUI();
      if (dbErr.status === 403 || /permission denied/i.test(String(dbErr.message))) {
        showAuthError("Database chưa mở quyền đọc hồ sơ thành viên (users/$uid). Kiểm tra lại Rules Realtime Database.");
      } else {
        showAuthError("Không kiểm tra được hồ sơ thành viên trên Database. Vui lòng thử lại.");
      }
      return;
    }

    if (!profile || typeof profile !== "object") {
      clearLocalAuthState();
      updateAuthUI();
      showAuthError("Tài khoản này chưa có hồ sơ hoặc đã bị Admin xóa.");
      return;
    }

    if (profile.banned) {
      $("loginForm").reset();
      triggerBanSequence(profile.username || rawUser);
      return;
    }

    const norm = normalizeMemberObj(profile, auth.localId);
    session = {
      username: norm.username,
      role: "member",
      uid: norm.uid,
      email: auth.email || "",
      isFirebaseMember: true
    };
    writeLS(STORAGE.SESSION, session);
    stopUsersRealtime();
    startMemberBanWatcher();
    updateAuthUI();
    $("authModal").classList.add("hidden");
    $("loginForm").reset();
    toast(`Xin chào @${session.username}!`);
  } catch (err) {
    if (err.name === "AbortError" || /failed to fetch|network/i.test(String(err.message))) {
      showAuthError("Không kết nối được tới Database. Kiểm tra lại mạng internet.");
    } else {
      showAuthError(err.message || "Đăng nhập Database thất bại.");
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = oldBtnText || "Đăng nhập";
    }
  }
}

async function handleRegister(e) {
  e.preventDefault();
  const username = $("regUser").value.trim();
  const lower = username.toLowerCase();
  const p1 = $("regPass").value;
  const p2 = $("regPass2").value;

  if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
    return showAuthError("Username chỉ gồm chữ không dấu, số, dấu gạch dưới (3–20 ký tự).");
  }
  if (lower === "admin") {
    return showAuthError("Tên đăng nhập 'admin' được giữ riêng cho quản trị viên.");
  }
  if (p1.length < 6) {
    return showAuthError("Mật khẩu tối thiểu 6 ký tự.");
  }
  if (p1 !== p2) {
    return showAuthError("Mật khẩu xác nhận không khớp.");
  }

  const submitBtn = $("registerForm").querySelector('button[type="submit"]');
  const oldBtnText = submitBtn ? submitBtn.textContent : "";
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Đang tạo tài khoản...";
  }
  $("authError").classList.add("hidden");

  try {
    // Kiểm tra nhanh trùng username nếu Rules mở đọc usernames (lỗi bỏ qua, Firebase Auth vẫn chặn trùng chắc chắn)
    try {
      const existingUid = await fbDbRequest(`usernames/${encodeURIComponent(lower)}`, { timeout: 5000 }, false);
      if (existingUid) {
        return showAuthError("Tên đăng nhập này đã có người đăng ký.");
      }
    } catch {}

    const syntheticEmail = usernameToMemberEmail(username);
    const auth = await fbSignUpWithPassword(syntheticEmail, p1);
    const profile = {
      uid: auth.localId,
      username,
      usernameLower: lower,
      role: "member",
      banned: false,
      createdAt: todayStr(),
      createdAtMs: Date.now(),
      updatedAtMs: Date.now()
    };

    try {
      await fbDbRequest(`users/${encodeURIComponent(auth.localId)}`, { method: "PUT", body: profile }, true);
    } catch (dbErr) {
      // Hoàn tác tài khoản Auth vừa tạo nếu không ghi được hồ sơ (tránh tài khoản mồ côi)
      await fbDeleteAccountByToken(auth.idToken);
      clearLocalAuthState();
      updateAuthUI();
      if (dbErr.status === 403 || /permission denied/i.test(String(dbErr.message))) {
        return showAuthError("Database từ chối lưu hồ sơ thành viên (403). Hãy cập nhật Rules cho nhánh users/$uid.");
      }
      return showAuthError("Không lưu được hồ sơ thành viên lên Database. Vui lòng thử lại.");
    }

    // Lưu bảng ánh xạ tên đăng nhập (tùy chọn, không làm hỏng đăng ký nếu chưa mở nhánh usernames trong Rules)
    fbDbRequest(`usernames/${encodeURIComponent(lower)}`, { method: "PUT", body: auth.localId }, true).catch(() => {});

    session = {
      username,
      role: "member",
      uid: auth.localId,
      email: auth.email || syntheticEmail,
      isFirebaseMember: true
    };
    writeLS(STORAGE.SESSION, session);

    if (fbRemoteUsersState === "loaded" || fbRemoteUsersState === "empty") {
      fbUsersMap[auth.localId] = normalizeMemberObj(profile, auth.localId);
      syncUsersArrayFromMap();
      fbRemoteUsersState = "loaded";
    }
    updateAuthUI();
    startMemberBanWatcher();
    renderUserCounts();
    $("authModal").classList.add("hidden");
    $("registerForm").reset();
    toast(`Đăng ký thành công! Chào @${username}`);
  } catch (err) {
    if (err.name === "AbortError" || /failed to fetch|network/i.test(String(err.message))) {
      showAuthError("Không kết nối được!. Kiểm tra lại mạng internet.");
    } else {
      showAuthError(err.message || "Đăng ký Database thất bại.");
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = oldBtnText || "Đăng ký";
    }
  }
}

/* ===== ADMIN PANEL ===== */
function switchAdminTab(name) {
  document.querySelectorAll(".admin-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === name));
  ["overview", "upload", "scripts", "users", "settings"].forEach((t) => {
    const cap = t.charAt(0).toUpperCase() + t.slice(1);
    $(`adminTab${cap}`).classList.toggle("hidden", t !== name);
  });
  refreshAdminData();
  if (name === "users" && isAdmin()) fetchRemoteUsers(false);
}

function refreshAdminData() {
  $("ovScripts").textContent = scripts.length;
  $("ovCopies").textContent = scripts.reduce((a, b) => a + (Number(b.copies) || 0), 0);
  $("ovViews").textContent = scripts.reduce((a, b) => a + (Number(b.views) || 0), 0);
  $("ovUsers").textContent = getDisplayUserCount();

  renderAdminScriptTable();
  renderAdminUserTable();
  updateFbSyncBar();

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
  const rows = sortScriptsList(scripts.filter((s) => !q || `${s.title} ${s.game}`.toLowerCase().includes(q)), "newest");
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

async function duplicateScript(id) {
  if (!isAdmin()) return openAuthModal("login");
  const s = scripts.find((x) => x.id === id);
  if (!s) return;
  const copyId = fbSafeKey(`${s.id}-${Date.now().toString(36)}`);
  const copy = normalizeScriptObj({
    ...s,
    id: copyId,
    title: `${s.title} (Bản sao)`,
    author: session.username,
    createdAt: todayStr(),
    createdAtMs: Date.now(),
    updatedAtMs: Date.now(),
    views: 0,
    copies: 0
  }, copyId);
  try {
    await fbDbRequest(`scripts/${encodeURIComponent(copyId)}`, { method: "PUT", body: copy }, true);
    fbHasEverSyncedScripts = true;
    fbRemoteScriptsState = "loaded";
    if (!scripts.some((x) => x.id === copy.id)) scripts.unshift(copy);
    scripts = sortScriptsList(scripts, "newest");
    writeLS(STORAGE.SCRIPTS, scripts);
    syncUiAfterScriptsChange();
    toast("Đã nhân bản script lên Database!");
  } catch (err) {
    if (err.message === "AUTH_REQUIRED" || err.status === 401) handleFbSessionExpired();
    else toast(formatFbWriteError(err));
  }
}

async function deleteScript(id) {
  if (!isAdmin()) return openAuthModal("login");
  if (!confirm("Xóa script này khỏi Database (mọi máy sẽ không còn thấy nữa)?")) return;
  const safeId = fbSafeKey(id);
  try {
    await fbDbRequest(`scripts/${encodeURIComponent(safeId)}`, { method: "DELETE" }, true);
    scripts = scripts.filter((x) => x.id !== id && fbSafeKey(x.id) !== safeId);
    fbHasEverSyncedScripts = true;
    fbRemoteScriptsState = scripts.length ? "loaded" : "empty";
    writeLS(STORAGE.SCRIPTS, scripts);
    $("scriptModal").classList.add("hidden");
    syncUiAfterScriptsChange();
    toast("Đã xóa script khỏi Database.");
  } catch (err) {
    if (err.message === "AUTH_REQUIRED" || err.status === 401) handleFbSessionExpired();
    else toast(formatFbWriteError(err));
  }
}

function renderAdminUserTable() {
  const table = $("adminUserTable");
  if (!table) return;

  const memberRows = getMemberRowsOnly();
  const rootRowHtml = `
    <tr>
      <td><strong>@admin</strong></td>
      <td><span class="role-badge admin">admin</span></td>
      <td>Hoạt động</td>
      <td>—</td>
      <td><span class="muted small">Admin gốc Database (${esc(FIREBASE_CONFIG.adminEmail)})</span></td>
    </tr>
  `;

  let bodyHtml = rootRowHtml;

  if (fbRemoteUsersState === "denied") {
    bodyHtml += `
      <tr>
        <td colspan="5" class="muted small">
          Database chặn đọc danh sách thành viên (403). Vui lòng cập nhật Rules cho nhánh <code>users</code> bằng đúng UID Admin của bạn.
        </td>
      </tr>
    `;
  } else if (fbRemoteUsersState === "error") {
    bodyHtml += `
      <tr>
        <td colspan="5" class="muted small">
          Chưa tải được danh sách thành viên từ Database — bấm “↻ Tải lại Database” phía trên để thử lại.
        </td>
      </tr>
    `;
  } else if (fbRemoteUsersState === "idle") {
    bodyHtml += `
      <tr>
        <td colspan="5" class="muted small">Đang tải danh sách thành viên từ Database...</td>
      </tr>
    `;
  } else if (!memberRows.length) {
    bodyHtml += `
      <tr>
        <td colspan="5" class="muted small">Chưa có thành viên nào đăng ký qua Database Authentication.</td>
      </tr>
    `;
  } else {
    bodyHtml += memberRows.map((u) => `
      <tr>
        <td><strong>@${esc(u.username)}</strong></td>
        <td><span class="role-badge">member</span></td>
        <td>${u.banned ? "Bị khóa" : "Hoạt động"}</td>
        <td>${esc(u.createdAt || "")}</td>
        <td>
          <div class="row-actions">
            <button class="btn btn-xs btn-ghost" data-uact="ban" data-uid="${esc(u.uid)}">${u.banned ? "Mở khóa" : "Khóa"}</button>
            <button class="btn btn-xs btn-danger" data-uact="del" data-uid="${esc(u.uid)}">Xóa hồ sơ</button>
          </div>
        </td>
      </tr>
    `).join("");
  }

  table.innerHTML = bodyHtml;

  table.querySelectorAll("button").forEach((b) => {
    b.addEventListener("click", async () => {
      if (!isAdmin()) return openAuthModal("login");
      const uid = b.dataset.uid;
      const target = fbUsersMap[uid];
      if (!target || isRootAdminProfile(target)) return;

      const act = b.dataset.uact;
      const uname = target.username;
      const unameLower = String(target.usernameLower || uname).toLowerCase();

      if (act === "ban") {
        const nextBanned = !target.banned;
        b.disabled = true;
        try {
          await fbDbRequest(`users/${encodeURIComponent(uid)}`, {
            method: "PATCH",
            body: { banned: nextBanned, updatedAtMs: Date.now() }
          }, true);
          fbUsersMap[uid] = { ...target, banned: nextBanned, updatedAtMs: Date.now() };
          syncUsersArrayFromMap();
          renderAdminUserTable();
          toast(nextBanned ? `Đã khóa tài khoản @${uname}.` : `Đã mở khóa tài khoản @${uname}.`);
        } catch (err) {
          if (err.message === "AUTH_REQUIRED" || err.status === 401) handleFbSessionExpired();
          else toast(formatFbWriteError(err));
          b.disabled = false;
        }
      }

      if (act === "del") {
        if (!confirm(`Xóa hồ sơ thành viên @${uname} khỏi Database?\n(Họ sẽ bị đăng xuất và không thể đăng nhập hay bình luận trên web. Để xóa luôn tài khoản gốc và cho phép người khác dùng lại username này, hãy xóa thêm trong Database Console → Authentication → Users.)`)) {
          return;
        }
        b.disabled = true;
        try {
          await fbDbRequest(`users/${encodeURIComponent(uid)}`, { method: "DELETE" }, true);
          fbDbRequest(`usernames/${encodeURIComponent(unameLower)}`, { method: "DELETE" }, true).catch(() => {});
          delete fbUsersMap[uid];
          syncUsersArrayFromMap();
          fbRemoteUsersState = getMemberRowsOnly().length > 0 ? "loaded" : "empty";
          renderUserCounts();
          renderAdminUserTable();
          updateFbSyncBar();
          toast(`Đã xóa hồ sơ @${uname} khỏi Database.`);
        } catch (err) {
          if (err.message === "AUTH_REQUIRED" || err.status === 401) handleFbSessionExpired();
          else toast(formatFbWriteError(err));
          b.disabled = false;
        }
      }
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
  requestAnimationFrame(updateYtBoxVisibility);
}

function switchMwTab(tab) {
  ["player", "search", "queue"].forEach((t) => {
    const cap = t.charAt(0).toUpperCase() + t.slice(1);
    $(`mwTab${cap}`).classList.toggle("active", t === tab);
    $(`mwPane${cap}`).classList.toggle("hidden", t !== tab);
  });
  requestAnimationFrame(updateYtBoxVisibility);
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

/* ===== PHÁT NHẠC (CHẠY LIÊN TỤC KỂ CẢ KHI CHUYỂN TAB KHÁC) ===== */
function updateYtBoxVisibility() {
  const box = $("mwYtContainer");
  const slot = $("mwYtSlot");
  if (!box) return;
  box.classList.remove("hidden");

  const widgetOpen = !$("musicWidget").classList.contains("hidden");
  const fullOpen = !$("mwFull").classList.contains("hidden");
  const playerTabOpen = !$("mwPanePlayer").classList.contains("hidden");
  const shouldShow = videoVisible && activePlayMode === "iframe" && widgetOpen && fullOpen && playerTabOpen;

  if (slot) slot.classList.toggle("hidden", !shouldShow);

  if (shouldShow && slot) {
    const r = slot.getBoundingClientRect();
    box.classList.remove("yt-bg-hidden");
    box.classList.add("yt-floating-visible");
    box.style.left = `${Math.round(r.left)}px`;
    box.style.top = `${Math.round(r.top)}px`;
    box.style.width = `${Math.round(r.width)}px`;
    box.style.height = `${Math.round(r.height)}px`;
  } else {
    box.classList.remove("yt-floating-visible");
    box.classList.add("yt-bg-hidden");
    box.style.left = "";
    box.style.top = "";
    box.style.width = "";
    box.style.height = "";
  }
}

function updateMediaSession(track, isPlaying = true) {
  if (!("mediaSession" in navigator) || !track) return;
  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title || "PedatorE Music",
      artist: track.author || "YouTube",
      album: "PedatorE × YouTube",
      artwork: [
        { src: safeUrl(track.thumb), sizes: "480x360", type: "image/jpeg" }
      ]
    });
    navigator.mediaSession.playbackState = isPlaying ? "playing" : "paused";
    navigator.mediaSession.setActionHandler("play", () => {
      if (!wantsPlaying) togglePlayPause();
    });
    navigator.mediaSession.setActionHandler("pause", () => {
      if (wantsPlaying) togglePlayPause();
    });
    navigator.mediaSession.setActionHandler("previoustrack", () => playPrev());
    navigator.mediaSession.setActionHandler("nexttrack", () => playNext());
  } catch {}
}

async function resolveAudioStream(videoId) {
  const cached = audioStreamCache.get(videoId);
  if (cached && Date.now() - cached.ts < 20 * 60 * 1000) {
    return cached;
  }
  const result = await racePool(settings.pipedInstances.slice(0, 4), async (base) => {
    const data = await fetchJsonTimeout(`${base}/streams/${videoId}`, 3800);
    const audios = (data.audioStreams || []).filter((a) => a.url);
    if (!audios.length) return null;
    audios.sort((a, b) => (b.bitrate || 0) - (a.bitrate || 0));
    return {
      audioUrl: audios[0].url,
      related: Array.isArray(data.relatedStreams) ? data.relatedStreams : [],
      ts: Date.now()
    };
  }, 2);
  if (result && result.audioUrl) {
    audioStreamCache.set(videoId, result);
  }
  return result;
}

function preloadNextTrackAudio() {
  if (!queue.length || queue.length < 2 || repeatOn) return;
  const nextIdx = (queueIndex + 1) % queue.length;
  const nextTrack = queue[nextIdx];
  if (!nextTrack || !nextTrack.id) return;
  const cached = audioStreamCache.get(nextTrack.id);
  if (cached && Date.now() - cached.ts < 20 * 60 * 1000) return;
  resolveAudioStream(nextTrack.id).catch(() => {});
}

function stopCurrentPlayback(destroyIframe = false) {
  const audio = $("mwAudio");
  audio.pause();
  if (destroyIframe) {
    audio.removeAttribute("src");
    audio.load();
  }
  if (ytProgressTimer) {
    clearInterval(ytProgressTimer);
    ytProgressTimer = null;
  }
  if (ytPlayer) {
    try {
      if (destroyIframe && ytPlayer.destroy) {
        ytPlayer.destroy();
        ytPlayer = null;
        ytPlayerReady = false;
        $("mwYtContainer").innerHTML = "";
      } else if (ytPlayerReady && ytPlayer.stopVideo) {
        ytPlayer.stopVideo();
      }
    } catch {}
  }
  if (destroyIframe) {
    activePlayMode = "none";
    $("mwPlayBtn").textContent = "▶";
    $("mwMiniPlayBtn").textContent = "▶";
    if ("mediaSession" in navigator) {
      try { navigator.mediaSession.playbackState = "none"; } catch {}
    }
  }
  updateYtBoxVisibility();
}

function startYtProgressWatchdog() {
  if (ytProgressTimer) clearInterval(ytProgressTimer);
  ytProgressTimer = setInterval(() => {
    if (activePlayMode !== "iframe" || !ytPlayer || !ytPlayerReady) return;
    try {
      const cur = ytPlayer.getCurrentTime ? (ytPlayer.getCurrentTime() || 0) : 0;
      const dur = ytPlayer.getDuration ? (ytPlayer.getDuration() || 0) : 0;
      const state = ytPlayer.getPlayerState ? ytPlayer.getPlayerState() : -1;

      $("mwTimeCur").textContent = fmtTime(cur);
      $("mwTimeDur").textContent = fmtTime(dur);
      if (dur > 0) $("mwProgress").value = Math.round((cur / dur) * 100);

      if (wantsPlaying && dur > 5 && cur >= dur - 0.5 && endedHandledForSeq !== playSeq) {
        endedHandledForSeq = playSeq;
        playNext();
        return;
      }
      if (wantsPlaying && state === 0 && endedHandledForSeq !== playSeq) {
        endedHandledForSeq = playSeq;
        playNext();
      }
    } catch {}
  }, 800);
}

async function loadAndPlayTrack(track) {
  if (!track) return;
  const myPlaySeq = ++playSeq;
  wantsPlaying = true;
  endedHandledForSeq = -1;

  stopCurrentPlayback(false);

  $("mwNowTitle").textContent = track.title;
  $("mwMiniTitle").textContent = track.title;
  $("mwNowMeta").textContent = `${track.author || "YouTube"} • Đang tải...`;
  $("mwThumb").src = safeUrl(track.thumb);
  $("mwProgress").value = 0;
  $("mwTimeCur").textContent = "0:00";
  $("mwTimeDur").textContent = track.duration ? fmtTime(track.duration) : "0:00";
  renderQueue();
  updateMediaSession(track, true);

  if ($("mwAutoFillBtn").checked && queue.length >= 2 && queueIndex >= queue.length - 2 && !mixLoading) {
    buildYouTubeMixPlaylist(queue[queue.length - 1], true);
  }

  const cachedAudio = audioStreamCache.get(track.id);
  const preferDirectIframe = document.hidden && ytPlayer && ytPlayerReady && !cachedAudio;

  let resolved = null;
  if (!preferDirectIframe) {
    resolved = await resolveAudioStream(track.id);
    if (myPlaySeq !== playSeq) return;
  }

  if (resolved && resolved.audioUrl) {
    activePlayMode = "audio";
    $("mwModeBadge").textContent = "Audio • No-Ads";
    updateYtBoxVisibility();

    const audio = $("mwAudio");
    audio.src = resolved.audioUrl;
    audio.volume = Number($("mwVolume").value) || 0.8;
    try {
      await audio.play();
      if (myPlaySeq !== playSeq) return;
      $("mwNowMeta").textContent = `${track.author || "YouTube"} • Audio không quảng cáo`;
      $("mwPlayBtn").textContent = "⏸";
      $("mwMiniPlayBtn").textContent = "⏸";
      updateMediaSession(track, true);
      setTimeout(preloadNextTrackAudio, 1500);
    } catch {
      if (myPlaySeq !== playSeq) return;
      activePlayMode = "iframe";
      $("mwModeBadge").textContent = "YT NoCookie";
      $("mwNowMeta").textContent = `${track.author || "YouTube"} • YouTube Mix`;
      updateYtBoxVisibility();
      loadYouTubeIframePlayer(track.id);
      $("mwPlayBtn").textContent = "⏸";
      $("mwMiniPlayBtn").textContent = "⏸";
      return;
    }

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
        setTimeout(preloadNextTrackAudio, 1000);
      }
    }
    return;
  }

  activePlayMode = "iframe";
  $("mwModeBadge").textContent = "YT NoCookie";
  $("mwNowMeta").textContent = `${track.author || "YouTube"} • YouTube Mix`;
  updateYtBoxVisibility();
  loadYouTubeIframePlayer(track.id);
  $("mwPlayBtn").textContent = "⏸";
  $("mwMiniPlayBtn").textContent = "⏸";
  setTimeout(preloadNextTrackAudio, 2500);
}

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
  updateYtBoxVisibility();

  if (ytPlayer && ytPlayerReady && typeof ytPlayer.loadVideoById === "function") {
    try {
      ytPlayer.setVolume(Math.round((Number($("mwVolume").value) || 0.8) * 100));
      ytPlayer.loadVideoById({ videoId });
      ytPlayer.playVideo();
      startYtProgressWatchdog();
      setTimeout(() => {
        if (activePlayMode === "iframe" && wantsPlaying && ytPlayer && ytPlayer.getPlayerState) {
          const st = ytPlayer.getPlayerState();
          if (st === 5 || st === -1 || st === 2) ytPlayer.playVideo();
        }
      }, 400);
      return;
    } catch {
      ytPlayer = null;
      ytPlayerReady = false;
    }
  }

  ytPendingVideoId = videoId;
  const useNativeMix = $("mwAutoFillBtn").checked && queue.length <= 1;

  const init = () => {
    const vid = ytPendingVideoId || videoId;
    wrap.innerHTML = `<div id="ytInnerPlayer"></div>`;
    const playerVars = { autoplay: 1, rel: 0, modestbranding: 1, playsinline: 1 };
    if (useNativeMix) {
      playerVars.listType = "playlist";
      playerVars.list = `RD${vid}`;
    }
    ytPlayerReady = false;
    ytPlayer = new YT.Player("ytInnerPlayer", {
      host: "https://www.youtube-nocookie.com",
      videoId: vid,
      playerVars,
      events: {
        onReady: (e) => {
          ytPlayerReady = true;
          e.target.setVolume(Math.round((Number($("mwVolume").value) || 0.8) * 100));
          if (ytPendingVideoId && ytPendingVideoId !== vid) {
            e.target.loadVideoById({ videoId: ytPendingVideoId });
          }
          if (wantsPlaying && activePlayMode === "iframe") {
            e.target.playVideo();
          }
          if (useNativeMix) setTimeout(() => syncNativeYouTubeMix(e.target, vid), 1500);
          startYtProgressWatchdog();
        },
        onStateChange: (e) => {
          if (activePlayMode !== "iframe") return;
          if (e.data === YT.PlayerState.ENDED) {
            if (endedHandledForSeq !== playSeq) {
              endedHandledForSeq = playSeq;
              playNext();
            }
          } else if (e.data === YT.PlayerState.PLAYING) {
            $("mwPlayBtn").textContent = "⏸";
            $("mwMiniPlayBtn").textContent = "⏸";
            updateMediaSession(queue[queueIndex], true);
            if (useNativeMix && queue.length <= 1) syncNativeYouTubeMix(e.target, ytPendingVideoId || vid);
          } else if (e.data === YT.PlayerState.PAUSED) {
            $("mwPlayBtn").textContent = "▶";
            $("mwMiniPlayBtn").textContent = "▶";
            updateMediaSession(queue[queueIndex], false);
          } else if (e.data === YT.PlayerState.CUED && wantsPlaying) {
            e.target.playVideo();
          }
        },
        onError: () => {
          if (activePlayMode === "iframe" && wantsPlaying && queue.length > 1) {
            playNext();
          }
        }
      }
    });
  };

  if (window.YT && window.YT.Player) {
    init();
    return;
  }

  window.onYouTubeIframeAPIReady = () => {
    ytApiLoading = false;
    if (activePlayMode === "iframe" && ytPendingVideoId) init();
  };

  if (!document.getElementById("ytIframeApiScript") && !ytApiLoading) {
    ytApiLoading = true;
    const tag = document.createElement("script");
    tag.id = "ytIframeApiScript";
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
  }
}

function togglePlayPause() {
  if (activePlayMode === "audio") {
    const a = $("mwAudio");
    if (!a.src && queue.length) return loadAndPlayTrack(queue[queueIndex >= 0 ? queueIndex : 0]);
    if (a.paused) {
      wantsPlaying = true;
      a.play().catch(() => {});
      $("mwPlayBtn").textContent = "⏸";
      $("mwMiniPlayBtn").textContent = "⏸";
      updateMediaSession(queue[queueIndex], true);
    } else {
      wantsPlaying = false;
      a.pause();
      $("mwPlayBtn").textContent = "▶";
      $("mwMiniPlayBtn").textContent = "▶";
      updateMediaSession(queue[queueIndex], false);
    }
  } else if (activePlayMode === "iframe" && ytPlayer && ytPlayerReady && ytPlayer.getPlayerState) {
    const st = ytPlayer.getPlayerState();
    if (st === 1) {
      wantsPlaying = false;
      ytPlayer.pauseVideo();
    } else {
      wantsPlaying = true;
      ytPlayer.playVideo();
    }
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
  const banExitBtn = $("banExitBtn");
  if (banExitBtn) banExitBtn.addEventListener("click", finishBanRedirect);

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
    clearLocalAuthState();
    updateAuthUI();
    renderUserCounts();
    updateFbSyncBar();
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
      if (banSequenceActive) return;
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
      if (isAdmin() && fbAuth && fbRemoteScriptsState === "loaded") {
        fbDbRequest(`scripts/${encodeURIComponent(fbSafeKey(s.id))}`, { method: "PATCH", body: { copies: s.copies } }, true).catch(() => {});
      }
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
  $("smCommentForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!session || !fbAuth) return openAuthModal("login");
    const text = $("smCommentInput").value.trim();
    if (!text || !activeScriptId) return;
    if (text.length > 500) {
      toast("Bình luận tối đa 500 ký tự.");
      return;
    }

    const btn = $("smCommentForm").querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    try {
      if (!isAdmin()) {
        const alive = await verifyCurrentMemberSession();
        if (!alive) return;
      }
      const sid = fbSafeKey(activeScriptId);
      const entry = {
        uid: fbAuth.localId || session.uid || "",
        user: session.username,
        date: todayStr(),
        createdAtMs: Date.now(),
        text
      };
      const res = await fbDbRequest(`comments/${encodeURIComponent(sid)}`, { method: "POST", body: entry }, true);
      const pushKey = (res && res.name) ? res.name : `local_${Date.now()}`;
      fbCommentsMap[sid] = fbCommentsMap[sid] || {};
      fbCommentsMap[sid][pushKey] = { ...entry, id: pushKey };
      syncCommentsArrayFromMap(sid);
      $("smCommentInput").value = "";
      renderComments(activeScriptId);
      toast("Đã gửi bình luận!");
    } catch (err) {
      if (err.message === "AUTH_REQUIRED" || err.status === 401) {
        handleFbSessionExpired();
      } else if (err.status === 403 || /permission denied/i.test(String(err.message))) {
        const alive = isAdmin() ? true : await verifyCurrentMemberSession();
        if (alive) toast("Database từ chối gửi bình luận (403) — kiểm tra lại Rules nhánh comments.");
      } else {
        toast("Không gửi được bình luận lên Database — thử lại sau.");
      }
    } finally {
      if (btn) btn.disabled = false;
    }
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
  $("scriptForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!isAdmin()) {
      toast("Vui lòng đăng nhập tài khoản Admin Database!");
      openAuthModal("login");
      return;
    }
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
    if (!payload.title || !payload.code) {
      toast("Vui lòng nhập đầy đủ Tiêu đề và Mã nguồn script!");
      return;
    }

    const submitBtn = $("sfSubmitBtn");
    submitBtn.disabled = true;
    submitBtn.textContent = editId ? "Đang lưu lên Database..." : "Đang đăng lên Database...";

    try {
      if (editId) {
        const safeId = fbSafeKey(editId);
        const existing = scripts.find((x) => x.id === editId || fbSafeKey(x.id) === safeId) || {};
        const updated = normalizeScriptObj({
          ...existing,
          ...payload,
          id: safeId,
          updatedAtMs: Date.now()
        }, safeId);
        await fbDbRequest(`scripts/${encodeURIComponent(safeId)}`, { method: "PUT", body: updated }, true);
        const idx = scripts.findIndex((x) => x.id === editId || fbSafeKey(x.id) === safeId);
        if (idx >= 0) scripts[idx] = updated;
        else scripts.unshift(updated);
        fbRemoteScriptsState = "loaded";
        fbHasEverSyncedScripts = true;
        scripts = sortScriptsList(scripts, "newest");
        writeLS(STORAGE.SCRIPTS, scripts);
        toast("Đã cập nhật script lên Database — mọi máy đều thấy ngay!");
      } else {
        const newId = slugifyScriptId(payload.title);
        const newScript = normalizeScriptObj({
          id: newId,
          ...payload,
          author: session.username,
          createdAt: todayStr(),
          createdAtMs: Date.now(),
          updatedAtMs: Date.now(),
          views: 0,
          copies: 0
        }, newId);

        if (fbRemoteScriptsState === "empty" && scripts.length > 0) {
          const pushAll = confirm(
            `Database hiện chưa có script nào.\nBạn muốn đẩy luôn ${scripts.length} script hiện có cùng script mới này lên Database không?\n(Bấm Cancel nếu chỉ muốn đăng riêng script mới này.)`
          );
          if (pushAll) {
            const merged = [newScript, ...scripts];
            await fbDbRequest("scripts", { method: "PUT", body: scriptsArrayToMap(merged) }, true);
            scripts = sortScriptsList(merged, "newest");
          } else {
            await fbDbRequest(`scripts/${encodeURIComponent(newId)}`, { method: "PUT", body: newScript }, true);
            scripts = [newScript];
          }
        } else {
          await fbDbRequest(`scripts/${encodeURIComponent(newId)}`, { method: "PUT", body: newScript }, true);
          if (!scripts.some((x) => x.id === newId)) scripts.unshift(newScript);
          scripts = sortScriptsList(scripts, "newest");
        }
        fbRemoteScriptsState = "loaded";
        fbHasEverSyncedScripts = true;
        writeLS(STORAGE.SCRIPTS, scripts);
        toast("Đã đăng script lên Database — mọi máy đều thấy ngay!");
      }
      resetScriptForm();
      syncUiAfterScriptsChange();
      switchAdminTab("scripts");
    } catch (err) {
      if (err.message === "AUTH_REQUIRED" || err.status === 401) handleFbSessionExpired();
      else toast(formatFbWriteError(err));
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = $("sfId").value.trim() ? "Lưu cập nhật" : "Đăng Script";
    }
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
    toast("Đã xuất file sao lưu scripts.json!");
  });
  $("importScriptsInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(reader.result);
        const normalized = normalizeFirebaseScripts(parsed);
        if (!normalized.length && !(Array.isArray(parsed) || (parsed && typeof parsed === "object"))) {
          throw new Error("Invalid JSON");
        }
        scripts = normalized;
        writeLS(STORAGE.SCRIPTS, scripts);
        if (isAdmin() && fbAuth) {
          if (confirm(`Đã đọc ${scripts.length} script từ file. Bạn có muốn đồng bộ đè lên Database ngay không?`)) {
            try {
              await pushAllScriptsToFirebase(false);
            } catch (err) {
              if (err.message === "AUTH_REQUIRED" || err.status === 401) handleFbSessionExpired();
              else toast(formatFbWriteError(err));
            }
          }
        }
        syncUiAfterScriptsChange();
        toast(`Đã nhập ${scripts.length} script từ file JSON!`);
      } catch {
        toast("File JSON không hợp lệ.");
      } finally {
        e.target.value = "";
      }
    };
    reader.readAsText(file);
  });
  $("replayIntroBtn").addEventListener("click", () => { goHome(); startIntroSequence(true); });
  $("resetAllBtn").addEventListener("click", () => {
    if (!confirm("Xóa bộ nhớ tạm trên máy này và tải lại dữ liệu mới nhất từ Database? (Không xóa script trên Database)")) return;
    localStorage.removeItem(STORAGE.SCRIPTS);
    localStorage.removeItem(STORAGE.SETTINGS);
    localStorage.removeItem(STORAGE.COMMENTS);
    location.reload();
  });

  // Music Player
  $("musicFab").addEventListener("click", () => showMusicWidget(true));
  $("mwCloseBtn").addEventListener("click", () => showMusicWidget(false));
  $("mwMinimizeBtn").addEventListener("click", () => {
    $("mwFull").classList.add("hidden");
    $("mwMiniBar").classList.remove("hidden");
    requestAnimationFrame(updateYtBoxVisibility);
  });
  $("mwMiniExpandBtn").addEventListener("click", () => {
    $("mwMiniBar").classList.add("hidden");
    $("mwFull").classList.remove("hidden");
    requestAnimationFrame(updateYtBoxVisibility);
  });
  $("mwVideoToggleBtn").addEventListener("click", () => {
    videoVisible = !videoVisible;
    updateYtBoxVisibility();
    toast(videoVisible ? "Đã bật khung video thu nhỏ" : "Đã chuyển sang chế độ gọn (ẩn video)");
  });
  window.addEventListener("resize", () => updateYtBoxVisibility());
  const mwPanePlayer = $("mwPanePlayer");
  if (mwPanePlayer) mwPanePlayer.addEventListener("scroll", () => updateYtBoxVisibility());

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
  $("mwAudio").addEventListener("error", () => {
    if (activePlayMode === "audio" && wantsPlaying && queue[queueIndex]) {
      activePlayMode = "iframe";
      $("mwModeBadge").textContent = "YT NoCookie";
      $("mwNowMeta").textContent = `${queue[queueIndex].author || "YouTube"} • YouTube Mix`;
      updateYtBoxVisibility();
      loadYouTubeIframePlayer(queue[queueIndex].id);
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && wantsPlaying) {
      if (activePlayMode === "audio" && $("mwAudio").src && $("mwAudio").paused) {
        $("mwAudio").play().catch(() => {});
      } else if (activePlayMode === "iframe" && ytPlayer && ytPlayerReady && ytPlayer.getPlayerState) {
        const st = ytPlayer.getPlayerState();
        if (st === 5 || st === -1) ytPlayer.playVideo();
      }
    }
  });
}

/* ===== START ===== */
(async function boot() {
  bindEvents();
  await initData();
  startIntroSequence(false);
})();

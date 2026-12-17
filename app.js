// ELITE EMPIRE - Core Storage, Auth, Audio, Dark Mode & Neon Icons
export const STORAGE_REPO = "zenon90/elite.storage";
export const DEV_PHONE = "201117092028";
export const DEV_PASS = "zenfar1357924682058";

export const RANK_HIERARCHY = [
  "الإمبراطور",
  "نائب الإمبراطور",
  "اللورد",
  "نواب اللورد",
  "بالاتينا",
  "نائب بالاتينا",
  "الماركيز",
  "نواب الماركيز",
  "المارشال",
  "المستشار",
  "نواب المستشار",
  "الچيروسي",
  "نواب الچيروسي",
  "الملك",
  "نائب الملك",
  "الدوق",
  "نائب الدوق",
  "أدميرال",
  "نائب أدميرال",
  "قائد",
  "نائب قائد",
  "حامل بيرق",
  "عضو",
  "متدرب"
];

export function hasRankOrAbove(userRank, minRank) {
  if (!userRank) return false;
  const uIdx = RANK_HIERARCHY.indexOf(userRank);
  const mIdx = RANK_HIERARCHY.indexOf(minRank);
  if (uIdx === -1 || mIdx === -1) return false;
  return uIdx <= mIdx;
}

export function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem("elite_current_user") || "null");
  } catch {
    return null;
  }
}

export function setCurrentUser(userObj) {
  if (!userObj) localStorage.removeItem("elite_current_user");
  else localStorage.setItem("elite_current_user", JSON.stringify(userObj));
}

export function isDeveloperUser(user) {
  if (!user) return false;
  return Boolean(user.isDeveloper || String(user.phone) === DEV_PHONE);
}

export function getGitHubToken() {
  return (localStorage.getItem("elite_github_token") || "").trim();
}

export function setGitHubToken(token) {
  localStorage.setItem("elite_github_token", (token || "").trim());
}

// Always Dark Mode Enforcement
export function applyThemeMode() {
  document.documentElement.classList.remove("light-theme");
  document.body.classList.remove("light-theme");
  localStorage.setItem("elite_theme_mode", "dark");
}

// Original Neon SVG Icons & Golden Fleur-de-lis Emblem
export function fleurSVG(cls = "fleur-emblem") {
  return `<svg class="${cls}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 6C28 15 26 24 29 34H35C38 24 36 15 32 6Z" stroke="#ffd700" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M29 34C22 25 11 24 9 32C7 39 16 42 24 38" stroke="#ffd700" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M35 34C42 25 53 24 55 32C57 39 48 42 40 38" stroke="#ffd700" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M18 42H46" stroke="#d4af37" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M26 42L24 55L32 51L40 55L38 42" stroke="#ffd700" stroke-width="2.5" stroke-linejoin="round"/>
  </svg>`;
}

export function neonIcon(name, cls = "neon-icon") {
  const icons = {
    crown: `<svg class="${cls}" viewBox="0 0 24 24" fill="none"><path d="M3 18L5 8L10 13L12 6L14 13L19 8L21 18H3Z" stroke="#ffd700" stroke-width="2" stroke-linejoin="round"/><path d="M4 21H20" stroke="#b026ff" stroke-width="2" stroke-linecap="round"/></svg>`,
    shield: `<svg class="${cls}" viewBox="0 0 24 24" fill="none"><path d="M12 3L4 7V12C4 17 7.5 20.5 12 22C16.5 20.5 20 17 20 12V7L12 3Z" stroke="#b026ff" stroke-width="2" stroke-linejoin="round"/><path d="M12 8V16M8 12H16" stroke="#ffd700" stroke-width="2" stroke-linecap="round"/></svg>`,
    news: `<svg class="${cls}" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="3" stroke="#ffd700" stroke-width="2"/><path d="M8 9H16M8 13H16M8 17H12" stroke="#b026ff" stroke-width="2" stroke-linecap="round"/></svg>`,
    admin: `<svg class="${cls}" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="#ffd700" stroke-width="2"/><path d="M5 20C5 16.5 8 14 12 14C16 14 19 16.5 19 20" stroke="#b026ff" stroke-width="2" stroke-linecap="round"/></svg>`,
    chat: `<svg class="${cls}" viewBox="0 0 24 24" fill="none"><path d="M4 6C4 4.9 4.9 4 6 4H18C19.1 4 20 4.9 20 6V15C20 16.1 19.1 17 18 17H9L4 21V6Z" stroke="#b026ff" stroke-width="2" stroke-linejoin="round"/><path d="M8 9H16M8 13H13" stroke="#ffd700" stroke-width="2" stroke-linecap="round"/></svg>`,
    forms: `<svg class="${cls}" viewBox="0 0 24 24" fill="none"><path d="M6 3H15L19 7V21H6V3Z" stroke="#ffd700" stroke-width="2" stroke-linejoin="round"/><path d="M9 11H16M9 15H16" stroke="#b026ff" stroke-width="2" stroke-linecap="round"/></svg>`,
    rules: `<svg class="${cls}" viewBox="0 0 24 24" fill="none"><path d="M12 3V21M6 7H18M4 13L6 7L8 13C8 14.5 4 14.5 4 13ZM16 13L18 7L20 13C20 14.5 16 14.5 16 13Z" stroke="#ffd700" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    bank: `<svg class="${cls}" viewBox="0 0 24 24" fill="none"><path d="M3 9L12 4L21 9H3Z" stroke="#ffd700" stroke-width="2" stroke-linejoin="round"/><path d="M6 10V18M10 10V18M14 10V18M18 10V18M3 20H21" stroke="#b026ff" stroke-width="2" stroke-linecap="round"/></svg>`,
    empire: `<svg class="${cls}" viewBox="0 0 24 24" fill="none"><polygon points="12,3 21,9 18,20 6,20 3,9" stroke="#ffd700" stroke-width="2"/><circle cx="12" cy="13" r="3" stroke="#b026ff" stroke-width="2"/></svg>`,
    bot: `<svg class="${cls}" viewBox="0 0 24 24" fill="none"><rect x="4" y="7" width="16" height="12" rx="3" stroke="#b026ff" stroke-width="2"/><circle cx="9" cy="13" r="1.5" fill="#ffd700"/><circle cx="15" cy="13" r="1.5" fill="#ffd700"/><path d="M12 3V7" stroke="#ffd700" stroke-width="2" stroke-linecap="round"/></svg>`,
    dev: `<svg class="${cls}" viewBox="0 0 24 24" fill="none"><path d="M8 8L4 12L8 16M16 8L20 12L16 16M13 6L11 18" stroke="#ffd700" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    settings: `<svg class="${cls}" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="#ffd700" stroke-width="2"/><path d="M12 3V5M12 19V21M3 12H5M19 12H21M5.6 5.6L7 7M17 17L18.4 18.4M18.4 5.6L17 7M7 17L5.6 18.4" stroke="#b026ff" stroke-width="2" stroke-linecap="round"/></svg>`,
    home: `<svg class="${cls}" viewBox="0 0 24 24" fill="none"><path d="M3 11L12 4L21 11V20H14V14H10V20H3V11Z" stroke="#ffd700" stroke-width="2" stroke-linejoin="round"/></svg>`
  };
  return icons[name] || icons.crown;
}

export function infinityLoaderHTML() {
  return `<div class="infinity-loader-wrap"><div class="infinity-loader"><span class="orb-gold"></span><span class="orb-purple"></span></div></div>`;
}

// YouTube Shorts / Video Renderer
export function renderDesignMediaHTML(item) {
  if (!item) return "";
  const ytUrl = (item.youtubeUrl || "").trim();
  if (ytUrl) {
    let vidId = "";
    const shortsMatch = ytUrl.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{6,})/);
    const watchMatch = ytUrl.match(/[?&]v=([a-zA-Z0-9_-]{6,})/);
    const shortLinkMatch = ytUrl.match(/youtu\.be\/([a-zA-Z0-9_-]{6,})/);
    if (shortsMatch) vidId = shortsMatch[1];
    else if (watchMatch) vidId = watchMatch[1];
    else if (shortLinkMatch) vidId = shortLinkMatch[1];

    if (vidId) {
      return `<div style="position:relative; width:100%; aspect-ratio:9/16; max-height:360px; border-radius:12px; overflow:hidden; background:#000; border:1px solid var(--gold-main);">
        <iframe src="https://www.youtube.com/embed/${vidId}?autoplay=1&loop=1&playlist=${vidId}&rel=0" style="width:100%; height:100%; border:none;" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
      </div>`;
    }
  }
  if (item.video) {
    return `<video src="${item.video}" controls autoplay loop playsinline preload="metadata" style="width:100%; border-radius:12px; max-height:300px; background:#000; border:1px solid var(--gold-main);"></video>`;
  }
  if (item.avatar) {
    return `<img src="${item.avatar}" style="width:100%; border-radius:12px; max-height:260px; object-fit:cover;">`;
  }
  return "";
}

// GitHub Storage Engine with Fast Cache
const memCache = {};

function toBase64Utf8(str) {
  return btoa(unescape(encodeURIComponent(str)));
}

function fromBase64Utf8(b64) {
  return decodeURIComponent(escape(atob(b64.replace(/\s/g, ""))));
}

export async function ghGet(path, forceFresh = false) {
  const clean = path.replace(/^\/+|\/+$/g, "");
  const cacheKey = `elite_gh_${clean}`;
  if (!forceFresh && memCache[clean] && Date.now() - memCache[clean].t < 3000) {
    return memCache[clean].v;
  }

  const token = getGitHubToken();
  const filePath = `data/${clean}.json`;

  try {
    if (token) {
      const res = await fetch(`https://api.github.com/repos/${STORAGE_REPO}/contents/${filePath}?ref=main&_=${Date.now()}`, {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" }
      });
      if (res.ok) {
        const json = await res.json();
        const parsed = JSON.parse(fromBase64Utf8(json.content));
        memCache[clean] = { v: parsed, t: Date.now() };
        localStorage.setItem(cacheKey, JSON.stringify(parsed));
        return parsed;
      }
    } else {
      const cdnRes = await fetch(`https://cdn.jsdelivr.net/gh/${STORAGE_REPO}@main/${filePath}?_=${Date.now()}`);
      if (cdnRes.ok) {
        const parsed = await cdnRes.json();
        memCache[clean] = { v: parsed, t: Date.now() };
        localStorage.setItem(cacheKey, JSON.stringify(parsed));
        return parsed;
      }
    }
  } catch {}

  try {
    const localVal = JSON.parse(localStorage.getItem(cacheKey) || "null");
    if (localVal !== null) return localVal;
  } catch {}
  return null;
}

export async function ghSet(path, data) {
  const clean = path.replace(/^\/+|\/+$/g, "");
  const cacheKey = `elite_gh_${clean}`;
  memCache[clean] = { v: data, t: Date.now() };
  localStorage.setItem(cacheKey, JSON.stringify(data));

  const token = getGitHubToken();
  if (!token) return true;

  const filePath = `data/${clean}.json`;
  const apiUrl = `https://api.github.com/repos/${STORAGE_REPO}/contents/${filePath}`;

  try {
    let sha = undefined;
    const getRes = await fetch(`${apiUrl}?ref=main&_=${Date.now()}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" }
    });
    if (getRes.ok) {
      const existing = await getRes.json();
      sha = existing.sha;
    }

    const body = {
      message: `Update ${filePath}`,
      content: toBase64Utf8(JSON.stringify(data, null, 2)),
      branch: "main"
    };
    if (sha) body.sha = sha;

    await fetch(apiUrl, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });
  } catch {}
  return true;
}

export async function uploadMediaToGitHub(file, folder = "media") {
  const token = getGitHubToken();
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  if (!token) return dataUrl;

  const base64Content = String(dataUrl).split(",")[1];
  const ext = (file.name.split(".").pop() || "bin").toLowerCase();
  const fileName = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}.${ext}`;
  const filePath = `${folder}/${fileName}`;

  const res = await fetch(`https://api.github.com/repos/${STORAGE_REPO}/contents/${filePath}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      message: `Upload ${filePath}`,
      content: base64Content,
      branch: "main"
    })
  });

  if (!res.ok) return dataUrl;
  return `https://cdn.jsdelivr.net/gh/${STORAGE_REPO}@main/${filePath}`;
}

export async function clearEntireStorageSpace() {
  const token = getGitHubToken();
  const keysToClear = ["users", "ranks", "guilds", "news", "admin", "rules", "forms", "bank", "chats", "statuses", "reports", "leadership", "bot_config", "banned"];
  for (const k of keysToClear) {
    localStorage.removeItem(`elite_gh_${k}`);
    delete memCache[k];
    if (token) {
      try {
        await ghSet(k, k === "reports" ? [] : {});
      } catch {}
    }
  }
  return true;
}

// Presence Helpers (Keep working presence intact)
export function formatPresenceText(userObj, isPrivileged = false) {
  if (!userObj) return "";
  if (userObj.hidePresence && !isPrivileged) return "";
  const lastSeen = Number(userObj.lastSeen || 0);
  if (!lastSeen) return "";
  const diff = Date.now() - lastSeen;
  if (diff < 90 * 1000) return "متصل الآن";
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `آخر ظهور منذ ${mins} دقيقة`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `آخر ظهور منذ ${hrs} ساعة`;
  const days = Math.floor(hrs / 24);
  return `آخر ظهور منذ ${days} يوم`;
}

// WhatsApp-style Link Preview Helpers
export function extractFirstUrl(text) {
  if (!text) return "";
  const m = String(text).match(/(https?:\/\/[^\s<]+)/i);
  return m ? m[1] : "";
}

export async function buildLinkPreviewHTML(text) {
  const url = extractFirstUrl(text);
  if (!url) return "";
  let host = url;
  try {
    host = new URL(url).hostname;
  } catch {}
  return `
    <a href="${url}" target="_blank" rel="noopener noreferrer" class="wa-link-preview">
      <div class="wa-link-host">${host}</div>
      <div class="wa-link-title">${url}</div>
    </a>
  `;
}

// Shared Header, Sidebar, Footer & Continuous Audio Player
export function initLayout(activePage = "") {
  applyThemeMode();

  // Favicon
  let fav = document.querySelector("link[rel='icon']");
  if (!fav) {
    fav = document.createElement("link");
    fav.rel = "icon";
    document.head.appendChild(fav);
  }
  fav.href = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0d061a"/><text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="#ffd700" font-size="38">⚜️</text></svg>')}`;

  const user = getCurrentUser();
  const isDev = isDeveloperUser(user);
  const isLeader = user && (isDev || user.isEmperor || user.isViceEmperor);
  const isRanked = user && user.rank && RANK_HIERARCHY.includes(user.rank);
  const isBannerOrAbove = isDev || isLeader || (user && hasRankOrAbove(user.rank, "حامل بيرق"));

  // Topbar
  const topbar = document.createElement("header");
  topbar.className = "topbar";
  topbar.innerHTML = `
    <button class="sidebar-toggle-btn" id="openSidebarBtn" aria-label="القائمة">☰</button>
    <a href="index" class="brand-logo" style="text-decoration:none;">
      ${fleurSVG("fleur-emblem")}
      <span>ELITE</span>
    </a>
    <a href="${user ? "profile" : "auth"}" class="profile-avatar-btn" title="${user ? "الملف الشخصي" : "تسجيل الدخول"}">
      ${user && user.avatar ? `<img src="${user.avatar}" alt="Profile">` : fleurSVG("fleur-emblem")}
    </a>
  `;
  document.body.prepend(topbar);

  // Sidebar Backdrop & Drawer (No Chrome Install Button - Only Download App)
  const backdrop = document.createElement("div");
  backdrop.className = "sidebar-backdrop";
  backdrop.id = "sidebarBackdrop";

  const drawer = document.createElement("aside");
  drawer.className = "sidebar-drawer";
  drawer.id = "sidebarDrawer";
  drawer.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; padding-bottom:12px; border-bottom:1px solid rgba(212,175,55,0.3); margin-bottom:12px;">
      <div class="brand-logo">${fleurSVG("fleur-emblem")}<span>ELITE</span></div>
      <button class="btn" id="closeSidebarBtn" style="padding:5px 10px;">✕</button>
    </div>
    <nav class="sidebar-nav">
      <a href="index" class="${activePage === "index" ? "active" : ""}">${neonIcon("home")} الشاشة الرئيسية</a>
      <a href="ranks" class="${activePage === "ranks" ? "active" : ""}">${neonIcon("crown")} الرتب</a>
      <a href="guilds" class="${activePage === "guilds" ? "active" : ""}">${neonIcon("shield")} النقابات</a>
      <a href="news" class="${activePage === "news" ? "active" : ""}">${neonIcon("news")} الصحيفة</a>
      ${isBannerOrAbove ? `<a href="admin" class="${activePage === "admin" ? "active" : ""}">${neonIcon("admin")} الأدمن</a>` : ""}
      <a href="chats" class="${activePage === "chats" ? "active" : ""}">${neonIcon("chat")} المحادثات</a>
      ${isRanked || isLeader ? `<a href="forms" class="${activePage === "forms" ? "active" : ""}">${neonIcon("forms")} الإستمارات</a>` : ""}
      <a href="rules" class="${activePage === "rules" ? "active" : ""}">${neonIcon("rules")} القوانين</a>
      <a href="bank" class="${activePage === "bank" ? "active" : ""}">${neonIcon("bank")} البنك</a>
      ${isLeader ? `<a href="empire-panel" class="${activePage === "empire-panel" ? "active" : ""}">${neonIcon("empire")} لوحة تحكم الإمبراطورية</a>` : ""}
      ${isDev ? `<a href="dev-panel" class="${activePage === "dev-panel" ? "active" : ""}">${neonIcon("dev")} لوحة تحكم المطور</a>` : ""}
      ${isDev ? `<a href="bot-panel" class="${activePage === "bot-panel" ? "active" : ""}">${neonIcon("bot")} لوحة تحكم البوت</a>` : ""}
      <a href="settings" class="${activePage === "settings" ? "active" : ""}">${neonIcon("settings")} الإعدادات</a>
      <a href="https://cdn.jsdelivr.net/gh/${STORAGE_REPO}@main/app/ELITE_EMPIRE.apk" download="ELITE_EMPIRE.apk" style="color:var(--gold-light); border-color:var(--gold-main);">${neonIcon("crown")} تحميل التطبيق (APK)</a>
      ${user
        ? `<button id="logoutSideBtn" style="color:#ff6b6b;">تسجيل الخروج</button>`
        : `<a href="auth" style="color:var(--gold-light);">تسجيل الدخول / إنشاء حساب</a>`
      }
    </nav>
  `;
  document.body.appendChild(backdrop);
  document.body.appendChild(drawer);

  const openSidebar = () => {
    drawer.classList.add("open");
    backdrop.classList.add("open");
  };
  const closeSidebar = () => {
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
  };

  document.getElementById("openSidebarBtn").addEventListener("click", openSidebar);
  document.getElementById("closeSidebarBtn").addEventListener("click", closeSidebar);
  backdrop.addEventListener("click", closeSidebar);

  document.getElementById("logoutSideBtn")?.addEventListener("click", () => {
    setCurrentUser(null);
    window.location.href = "auth";
  });

  // Floating Audio Button with Continuous Time Persistence
  const audioBtn = document.createElement("button");
  audioBtn.className = "floating-audio-btn";
  audioBtn.title = "تشغيل / إيقاف الموسيقى";
  audioBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`;
  document.body.appendChild(audioBtn);

  const audio = new Audio("audio.mp3");
  audio.loop = true;
  const savedTime = parseFloat(sessionStorage.getItem("elite_audio_time") || "0");
  const shouldPlay = sessionStorage.getItem("elite_audio_playing") === "true";

  audio.addEventListener("loadedmetadata", () => {
    if (savedTime > 0 && savedTime < audio.duration) audio.currentTime = savedTime;
  });

  if (shouldPlay) {
    audio.play().then(() => audioBtn.classList.add("playing")).catch(() => {});
  }

  setInterval(() => {
    if (!audio.paused) {
      sessionStorage.setItem("elite_audio_time", String(audio.currentTime));
      sessionStorage.setItem("elite_audio_playing", "true");
    }
  }, 500);

  window.addEventListener("beforeunload", () => {
    sessionStorage.setItem("elite_audio_time", String(audio.currentTime));
    sessionStorage.setItem("elite_audio_playing", String(!audio.paused));
  });

  audioBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().then(() => {
        audioBtn.classList.add("playing");
        sessionStorage.setItem("elite_audio_playing", "true");
      }).catch(() => {});
    } else {
      audio.pause();
      audioBtn.classList.remove("playing");
      sessionStorage.setItem("elite_audio_playing", "false");
    }
  });

  // Footer
  const footer = document.createElement("footer");
  footer.className = "footer";
  footer.innerHTML = `<p>جميع الحقوق محفوظة لإمبراطورية ELITE © 2026</p>`;
  document.body.appendChild(footer);

  // Presence Heartbeat
  if (user && user.phone) {
    user.lastSeen = Date.now();
    setCurrentUser(user);
    ghGet("users").then(users => {
      if (users && users[user.phone]) {
        users[user.phone].lastSeen = Date.now();
        ghSet("users", users);
      }
    }).catch(() => {});
  }
}

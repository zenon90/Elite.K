// ELITE EMPIRE - Core Engine (GitHub Storage + Instant Cache + Seamless Audio + Online Presence + PWA)

export const STORAGE_OWNER = "zenon90";
export const STORAGE_REPO = "elite.storage";
export const DEV_PHONE = "201117092028";
export const DEV_PASS = "zenfar1357924682058";
export const TELEGRAM_BOT_TOKEN = "9068631897:AAFRSKxOZZS29lquSD9ACfzqaG4ZXNklIcc";

export const RANK_HIERARCHY = [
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
  "نواب الملك",
  "الدوق",
  "نواب الدوق",
  "الأدميرال",
  "نواب الأدميرال",
  "عميد",
  "تشيبوكاي",
  "ملازم",
  "حامل بيرق",
  "حامل راية",
  "متدرب"
];

export const BUBBLE_DESIGNS = Array.from({ length: 20 }, (_, i) => {
  const n = i + 1;
  const styles = [
    { name: "1. الكلاسيكي الناعم", radius: "18px 18px 4px 18px", border: "1px solid rgba(212,175,55,0.4)" },
    { name: "2. التاج الذهبي", radius: "22px 4px 22px 4px", border: "1.5px solid #ffd700" },
    { name: "3. النيون الحاد", radius: "6px", border: "1.5px solid #b026ff" },
    { name: "4. كبسولة دائرية", radius: "28px", border: "1px solid rgba(255,255,255,0.25)" },
    { name: "5. مزدوج الإطار", radius: "14px", border: "3px double #d4af37" },
    { name: "6. قطرة ملكية", radius: "24px 24px 0px 24px", border: "1px solid #e08aff" },
    { name: "7. مستطيل ناعم", radius: "10px", border: "1px solid rgba(212,175,55,0.5)" },
    { name: "8. زاوية مقصوصة", radius: "18px 0px 18px 0px", border: "1.5px solid #ffd700" },
    { name: "9. متوهج نيون", radius: "16px", border: "1px solid #b026ff; box-shadow:0 0 10px #b026ff" },
    { name: "10. خط ذهبي سفلي", radius: "12px 12px 2px 2px", border: "none; border-bottom:2.5px solid #ffd700" },
    { name: "11. خط جانبي ملكي", radius: "8px", border: "none; border-right:4px solid #ffd700" },
    { name: "12. منقط ذهبي", radius: "16px", border: "1.5px dashed #d4af37" },
    { name: "13. متقطع نيون", radius: "16px", border: "1.5px dashed #e08aff" },
    { name: "14. سحابة ناعمة", radius: "26px 26px 8px 26px", border: "1px solid rgba(255,255,255,0.18)" },
    { name: "15. درع حاد", radius: "4px 20px 4px 20px", border: "1.5px solid #d4af37" },
    { name: "16. إطار ماسي", radius: "14px", border: "1.5px solid #ffd700; box-shadow:inset 0 0 8px rgba(255,215,0,0.25)" },
    { name: "17. زجاجي شفاف", radius: "18px", border: "1px solid rgba(255,255,255,0.3); backdrop-filter:blur(6px)" },
    { name: "18. شريط عريض", radius: "4px 16px 16px 4px", border: "1px solid #b026ff" },
    { name: "19. قوس علوي", radius: "24px 24px 6px 6px", border: "1.5px solid #d4af37" },
    { name: "20. توقيع ELITE", radius: "20px 4px 20px 20px", border: "2px solid #ffd700; box-shadow:0 0 12px rgba(212,175,55,0.4)" }
  ];
  return { id: n, ...styles[i] };
});

export function getFleurSVG(size = 24) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 0 8px #ffd700) drop-shadow(0 0 14px #b026ff); vertical-align:middle;">
    <path d="M32 6C28 15 26 23 28 33H36C38 23 36 15 32 6Z" fill="#ffd700" stroke="#fff3b0" stroke-width="1.5"/>
    <path d="M27 33C20 24 10 23 9 32C8 39 16 42 23 38L27 35" fill="#d4af37" stroke="#ffd700" stroke-width="1.5"/>
    <path d="M37 33C44 24 54 23 55 32C56 39 48 42 41 38L37 35" fill="#d4af37" stroke="#ffd700" stroke-width="1.5"/>
    <rect x="20" y="36" width="24" height="4.5" rx="2.2" fill="#ffd700"/>
    <path d="M26 41L23 54L32 50L41 54L38 41H26Z" fill="#d4af37" stroke="#ffd700" stroke-width="1.5"/>
  </svg>`;
}

export const NEON_ICONS = {
  home: `<svg class="neon-icon" viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z"/></svg>`,
  crown: `<svg class="neon-icon" viewBox="0 0 24 24"><path d="M3 18h18l-1.5-10-5 4-2.5-6-2.5 6-5-4L3 18zm1 3h16"/></svg>`,
  swords: `<svg class="neon-icon" viewBox="0 0 24 24"><path d="M14.5 17.5L3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2M9.5 17.5L21 6V3h-3L6.5 14.5M11 19l-6-6M8 16l-4 4M5 21l-2-2"/></svg>`,
  news: `<svg class="neon-icon" viewBox="0 0 24 24"><path d="M4 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4zm4 4h8M8 12h8M8 16h5"/></svg>`,
  shield: `<svg class="neon-icon" viewBox="0 0 24 24"><path d="M12 2l8 4v6c0 5.2-3.4 9.8-8 11-4.6-1.2-8-5.8-8-11V6l8-4z"/></svg>`,
  chat: `<svg class="neon-icon" viewBox="0 0 24 24"><path d="M4 5h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/></svg>`,
  settings: `<svg class="neon-icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M4.9 4.9l2.1 2.1m10 10l2.1 2.1M2 12h3m14 0h3M4.9 19.1l2.1-2.1m10-10l2.1-2.1"/></svg>`,
  form: `<svg class="neon-icon" viewBox="0 0 24 24"><path d="M9 3h6l1 2h3a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h3l1-2zm0 8h6m-6 4h6"/></svg>`,
  scroll: `<svg class="neon-icon" viewBox="0 0 24 24"><path d="M6 4h11a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6a2 2 0 0 1 2-2zm3 5h6m-6 4h6"/></svg>`,
  bank: `<svg class="neon-icon" viewBox="0 0 24 24"><path d="M3 10l9-6 9 6H3zm2 0v8m5-8v8m4-8v8m5-8v8M2 20h20"/></svg>`,
  empire: `<svg class="neon-icon" viewBox="0 0 24 24"><path d="M12 2v16M8 6l4-4 4 4M5 10c0 5 7 9 7 9s7-4 7-9"/></svg>`,
  code: `<svg class="neon-icon" viewBox="0 0 24 24"><path d="M8 8l-4 4 4 4m8-8l4 4-4 4M14 5l-4 14"/></svg>`,
  bot: `<svg class="neon-icon" viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M9 16h6"/></svg>`,
  download: `<svg class="neon-icon" viewBox="0 0 24 24"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16"/></svg>`,
  logout: `<svg class="neon-icon" viewBox="0 0 24 24"><path d="M15 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h9m-4-9h10m0 0l-3-3m3 3l-3 3"/></svg>`,
  login: `<svg class="neon-icon" viewBox="0 0 24 24"><path d="M9 3h9a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H9m4-9H3m0 0l3-3m-3 3l3 3"/></svg>`,
  trash: `<svg class="neon-icon" viewBox="0 0 24 24" style="width:18px;height:18px;stroke:#ff6b6b;"><path d="M4 7h16M10 11v6m4-6v6M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13M9 7V4h6v3"/></svg>`
};

export const LOADER_HTML = `
  <div class="infinity-loader-wrap">
    <div class="infinity-orbs">
      <span class="orb-gold"></span>
      <span class="orb-purple"></span>
    </div>
  </div>
`;

export function genId(prefix = "id") {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

// GitHub Token Helper
export function getGitHubToken() {
  return localStorage.getItem("elite_gh_token") || "";
}

export function setGitHubToken(token) {
  localStorage.setItem("elite_gh_token", token.trim());
}

function encodeUTF8Base64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function decodeUTF8Base64(b64) {
  const bin = atob(b64.replace(/\n/g, ""));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

// Fast Hybrid GitHub Storage (Instant Local Cache + Raw CDN Read + API Write)
const memCache = {};

export async function ghGet(path, forceFresh = false) {
  const cacheKey = "elite_db_" + path;
  if (!forceFresh && memCache[path] && Date.now() - memCache[path].ts < 6000) {
    return memCache[path].val;
  }

  const token = getGitHubToken();
  try {
    let parsed = null;
    if (token) {
      const res = await fetch(
        `https://api.github.com/repos/${STORAGE_OWNER}/${STORAGE_REPO}/contents/db/${path}.json?t=${Date.now()}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/vnd.github+json"
          }
        }
      );
      if (res.ok) {
        const json = await res.json();
        if (json.content) parsed = JSON.parse(decodeUTF8Base64(json.content));
      }
    } else {
      const rawRes = await fetch(`https://raw.githubusercontent.com/${STORAGE_OWNER}/${STORAGE_REPO}/main/db/${path}.json?t=${Date.now()}`);
      if (rawRes.ok) parsed = await rawRes.json();
    }

    if (parsed !== null) {
      memCache[path] = { val: parsed, ts: Date.now() };
      try { localStorage.setItem(cacheKey, JSON.stringify(parsed)); } catch {}
      return parsed;
    }
  } catch (e) {
    console.warn("ghGet fallback:", path, e.message);
  }

  try {
    const local = localStorage.getItem(cacheKey);
    if (local) return JSON.parse(local);
  } catch {}
  return null;
}

export async function ghSet(path, data) {
  const cacheKey = "elite_db_" + path;
  memCache[path] = { val: data, ts: Date.now() };
  try { localStorage.setItem(cacheKey, JSON.stringify(data)); } catch {}

  const token = getGitHubToken();
  if (!token) {
    alert("تنبيه: يرجى إدخال مفتاح التخزين السحابي (GitHub Token) في لوحة تحكم المطور لحفظ التغييرات على السحابة.");
    return false;
  }

  const url = `https://api.github.com/repos/${STORAGE_OWNER}/${STORAGE_REPO}/contents/db/${path}.json`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json"
  };

  let sha = undefined;
  try {
    const ex = await fetch(`${url}?t=${Date.now()}`, { headers });
    if (ex.ok) sha = (await ex.json()).sha;
  } catch {}

  const body = {
    message: `Update ${path}`,
    content: encodeUTF8Base64(JSON.stringify(data, null, 2))
  };
  if (sha) body.sha = sha;

  const res = await fetch(url, { method: "PUT", headers, body: JSON.stringify(body) });
  return res.ok;
}

// Fast Media Upload with Client-Side Image Compression for Instant Loading
function compressImageIfNeeded(file) {
  return new Promise((resolve) => {
    if (!file.type.startsWith("image/") || file.type === "image/gif" || file.size < 350 * 1024) {
      return resolve(file);
    }
    const img = new Image();
    const reader = new FileReader();
    reader.onload = (e) => { img.src = e.target.result; };
    img.onload = () => {
      const maxDim = 1080;
      let w = img.width, h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
        else { w = Math.round((w * maxDim) / h); h = maxDim; }
      }
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      canvas.toBlob((blob) => {
        if (blob) resolve(new File([blob], file.name.replace(/\.[^.]+$/, ".jpg"), { type: "image/jpeg" }));
        else resolve(file);
      }, "image/jpeg", 0.82);
    };
    img.onerror = () => resolve(file);
    reader.readAsDataURL(file);
  });
}

export async function ghUploadFile(folder, rawFile) {
  const token = getGitHubToken();
  const file = await compressImageIfNeeded(rawFile);

  const b64 = await new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result.split(",")[1]);
    r.onerror = reject;
    r.readAsDataURL(file);
  });

  if (!token) {
    return { url: `data:${file.type};base64,${b64}`, path: "" };
  }

  const ext = (file.name.split(".").pop() || "bin").replace(/[^a-zA-Z0-9]/g, "");
  const filePath = `media/${folder}/${Date.now()}_${Math.random().toString(36).slice(2, 6)}.${ext}`;
  const url = `https://api.github.com/repos/${STORAGE_OWNER}/${STORAGE_REPO}/contents/${filePath}`;

  const res = await fetch(url, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      message: `Upload ${filePath}`,
      content: b64
    })
  });

  if (!res.ok) {
    return { url: `data:${file.type};base64,${b64}`, path: "" };
  }

  // jsDelivr CDN accelerates video & image streaming dramatically over raw.githubusercontent.com
  const cdnUrl = `https://cdn.jsdelivr.net/gh/${STORAGE_OWNER}/${STORAGE_REPO}@main/${filePath}`;
  return { url: cdnUrl, path: filePath };
}

export async function ghDeleteFile(filePath) {
  const token = getGitHubToken();
  if (!token || !filePath) return;
  const url = `https://api.github.com/repos/${STORAGE_OWNER}/${STORAGE_REPO}/contents/${filePath}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json"
  };
  try {
    const ex = await fetch(url, { headers });
    if (!ex.ok) return;
    const sha = (await ex.json()).sha;
    await fetch(url, {
      method: "DELETE",
      headers,
      body: JSON.stringify({ message: `Delete ${filePath}`, sha })
    });
  } catch {}
}

// Auth & User Helpers
export function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem("elite_user")) || null;
  } catch {
    return null;
  }
}

export function setCurrentUser(u) {
  if (u) localStorage.setItem("elite_user", JSON.stringify(u));
  else localStorage.removeItem("elite_user");
}

export function isTopAuthority(u) {
  if (!u) return false;
  return u.role === "developer" || u.phone === DEV_PHONE || Boolean(u.isEmperor) || Boolean(u.isViceEmperor);
}

export function hasRankOrAbove(userRank, minRank) {
  const uIdx = RANK_HIERARCHY.indexOf(userRank);
  const mIdx = RANK_HIERARCHY.indexOf(minRank);
  if (uIdx === -1 || mIdx === -1) return false;
  return uIdx <= mIdx;
}

// Theme Mode Engine
export function applyThemeMode() {
  const mode = localStorage.getItem("elite_theme_mode") || "system";
  const hour = new Date().getHours();
  const isNight = hour >= 18 || hour < 6;
  document.body.classList.remove("light-mode");

  if (mode === "light") document.body.classList.add("light-mode");
  else if (mode === "auto" && !isNight) document.body.classList.add("light-mode");
  else if (mode === "reverse" && isNight) document.body.classList.add("light-mode");
  else if (mode === "system" && window.matchMedia("(prefers-color-scheme: light)").matches) {
    document.body.classList.add("light-mode");
  }
}

// Inject Browser Tab Favicon + PWA Install Prompt Capture
let deferredInstallPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  document.getElementById("installPwaBtn")?.classList.remove("hidden");
});

function injectFavicon() {
  if (document.querySelector("link[rel='icon']")) return;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='16' fill='%23090512'/><path d='M32 6C28 15 26 23 28 33H36C38 23 36 15 32 6Z' fill='%23ffd700'/><path d='M27 33C20 24 10 23 9 32C8 39 16 42 23 38L27 35' fill='%23d4af37'/><path d='M37 33C44 24 54 23 55 32C56 39 48 42 41 38L37 35' fill='%23d4af37'/><rect x='20' y='36' width='24' height='4.5' rx='2' fill='%23ffd700'/><path d='M26 41L23 54L32 50L41 54L38 41H26Z' fill='%23d4af37'/></svg>`;
  const link = document.createElement("link");
  link.rel = "icon";
  link.type = "image/svg+xml";
  link.href = "data:image/svg+xml," + svg;
  document.head.appendChild(link);
}

// Seamless Continuous Background Music across Page Navigation
function initFloatingAudio() {
  const audio = new Audio("audio.mp3");
  audio.loop = true;
  const savedTime = parseFloat(sessionStorage.getItem("elite_audio_time") || "0");
  if (!isNaN(savedTime) && savedTime > 0) audio.currentTime = savedTime;

  const isPausedByUser = localStorage.getItem("elite_audio_paused") === "true";

  const btn = document.createElement("button");
  btn.className = "floating-audio-btn";
  btn.title = "تشغيل / إيقاف الموسيقى";
  btn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffd700" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`;
  document.body.appendChild(btn);

  setInterval(() => {
    if (!audio.paused) {
      sessionStorage.setItem("elite_audio_time", String(audio.currentTime));
    }
  }, 500);

  window.addEventListener("beforeunload", () => {
    sessionStorage.setItem("elite_audio_time", String(audio.currentTime));
  });

  if (!isPausedByUser) {
    btn.classList.add("playing");
    audio.play().catch(() => {
      const resumeOnTouch = () => {
        if (localStorage.getItem("elite_audio_paused") !== "true") {
          audio.play().catch(() => {});
          btn.classList.add("playing");
        }
        document.removeEventListener("click", resumeOnTouch);
      };
      document.addEventListener("click", resumeOnTouch);
    });
  }

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (audio.paused) {
      audio.play().catch(() => {});
      localStorage.setItem("elite_audio_paused", "false");
      btn.classList.add("playing");
    } else {
      audio.pause();
      localStorage.setItem("elite_audio_paused", "true");
      btn.classList.remove("playing");
    }
  });
}

// Real-Time Online & Last Seen Presence Heartbeat + Auto-Cleanup Timer
async function runPresenceAndCleanup() {
  const me = getCurrentUser();
  if (me && me.phone) {
    const updatePresence = async (status) => {
      const users = (await ghGet("users")) || {};
      if (users[me.phone]) {
        users[me.phone].lastSeen = Date.now();
        users[me.phone].online = status;
        await ghSet("users", users);
      }
    };
    updatePresence(true);
    setInterval(() => updatePresence(true), 45000);
    window.addEventListener("beforeunload", () => {
      const users = JSON.parse(localStorage.getItem("elite_db_users") || "{}");
      if (users[me.phone]) {
        users[me.phone].lastSeen = Date.now();
        users[me.phone].online = false;
        localStorage.setItem("elite_db_users", JSON.stringify(users));
      }
    });
  }

  // 7-Day Private Chat Auto-Delete
  const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;
  const chats = await ghGet("chats");
  if (chats) {
    let changed = false;
    for (const [roomId, msgs] of Object.entries(chats)) {
      if (!msgs) continue;
      for (const [mId, m] of Object.entries(msgs)) {
        if (m && Date.now() - m.timestamp > SEVEN_DAYS) {
          if (m.storagePath) await ghDeleteFile(m.storagePath);
          delete chats[roomId][mId];
          changed = true;
        }
      }
    }
    if (changed) await ghSet("chats", chats);
  }
}

export function formatPresenceText(userObj) {
  if (!userObj) return "";
  if (userObj.privacy?.lastSeen === "nobody") return "";
  const now = Date.now();
  if (userObj.online && userObj.lastSeen && now - userObj.lastSeen < 90000) {
    return "متصل الآن";
  }
  if (userObj.lastSeen) {
    const d = new Date(userObj.lastSeen);
    return `آخر ظهور: ${d.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" })} - ${d.toLocaleDateString("ar-EG")}`;
  }
  return "غير متصل";
}

export async function updateUnreadBadges() {
  const me = getCurrentUser();
  if (!me) return;

  const chats = (await ghGet("chats")) || {};
  let unreadMsgs = 0;
  for (const msgs of Object.values(chats)) {
    if (!msgs) continue;
    for (const m of Object.values(msgs)) {
      if (m && m.to === me.phone && !m.read) unreadMsgs++;
    }
  }
  document.querySelectorAll(".badge-chats").forEach(el => {
    el.textContent = String(unreadMsgs);
    el.classList.toggle("hidden", unreadMsgs === 0);
  });

  const lastNewsSeen = Number(localStorage.getItem("elite_last_news_seen") || "0");
  const news = (await ghGet("news")) || {};
  const unreadNews = Object.values(news).filter(p => p && p.timestamp > lastNewsSeen).length;
  document.querySelectorAll(".badge-news").forEach(el => {
    el.textContent = String(unreadNews);
    el.classList.toggle("hidden", unreadNews === 0);
  });

  const lastAdminSeen = Number(localStorage.getItem("elite_last_admin_seen") || "0");
  const adminPosts = (await ghGet("adminBoard")) || {};
  const unreadAdmin = Object.values(adminPosts).filter(p => p && p.timestamp > lastAdminSeen).length;
  document.querySelectorAll(".badge-admin").forEach(el => {
    el.textContent = String(unreadAdmin);
    el.classList.toggle("hidden", unreadAdmin === 0);
  });
}

export function initLayout(activePage = "") {
  injectFavicon();
  applyThemeMode();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  const user = getCurrentUser();
  const isDev = user && (user.role === "developer" || user.phone === DEV_PHONE);
  const isEmpireLeader = isTopAuthority(user);
  const isRanked = user && user.rank && RANK_HIERARCHY.includes(user.rank);
  const isBannerOrAbove = isEmpireLeader || (user && hasRankOrAbove(user.rank, "حامل بيرق"));

  const topbarHTML = `
    <header class="topbar">
      <button class="menu-btn" id="openSidebarBtn" aria-label="القائمة">☰</button>
      <a href="index.html" class="brand-center">
        ${getFleurSVG(22)}
        <span>ELITE</span>
        ${getFleurSVG(22)}
      </a>
      <a href="${user ? "profile" : "auth"}" class="profile-avatar-btn" title="الملف الشخصي">
        ${user && user.avatar ? `<img src="${user.avatar}" alt="avatar">` : getFleurSVG(22)}
      </a>
    </header>
    <div class="sidebar-overlay" id="sidebarOverlay"></div>
    <aside class="sidebar" id="sidebarDrawer">
      <div class="sidebar-header">${getFleurSVG(22)} قائمة ELITE ${getFleurSVG(22)}</div>
      <a href="index.html" class="nav-item ${activePage === "index" ? "active" : ""}">
        <span class="nav-item-label">${NEON_ICONS.home}<span>الشاشة الرئيسية</span></span>
      </a>
      <a href="ranks" class="nav-item ${activePage === "ranks" ? "active" : ""}">
        <span class="nav-item-label">${NEON_ICONS.crown}<span>الرتب</span></span>
      </a>
      <a href="guilds" class="nav-item ${activePage === "guilds" ? "active" : ""}">
        <span class="nav-item-label">${NEON_ICONS.swords}<span>النقابات</span></span>
      </a>
      <a href="news" class="nav-item ${activePage === "news" ? "active" : ""}">
        <span class="nav-item-label">${NEON_ICONS.news}<span>الصحيفة</span></span>
        <span class="notif-badge badge-news hidden">0</span>
      </a>
      ${isBannerOrAbove ? `
      <a href="admin" class="nav-item ${activePage === "admin" ? "active" : ""}">
        <span class="nav-item-label">${NEON_ICONS.shield}<span>الأدمن</span></span>
        <span class="notif-badge badge-admin hidden">0</span>
      </a>` : ""}
      <a href="chats" class="nav-item ${activePage === "chats" ? "active" : ""}">
        <span class="nav-item-label">${NEON_ICONS.chat}<span>المحادثات</span></span>
        <span class="notif-badge badge-chats hidden">0</span>
      </a>
      <a href="settings" class="nav-item ${activePage === "settings" ? "active" : ""}">
        <span class="nav-item-label">${NEON_ICONS.settings}<span>الإعدادات</span></span>
      </a>
      ${(isRanked || isEmpireLeader) ? `
      <a href="forms" class="nav-item ${activePage === "forms" ? "active" : ""}">
        <span class="nav-item-label">${NEON_ICONS.form}<span>الإستمارات</span></span>
      </a>` : ""}
      <a href="rules" class="nav-item ${activePage === "rules" ? "active" : ""}">
        <span class="nav-item-label">${NEON_ICONS.scroll}<span>القوانين</span></span>
      </a>
      <a href="bank" class="nav-item ${activePage === "bank" ? "active" : ""}">
        <span class="nav-item-label">${NEON_ICONS.bank}<span>البنك</span></span>
      </a>
      ${isEmpireLeader ? `
      <a href="empire-panel" class="nav-item ${activePage === "empire-panel" ? "active" : ""}">
        <span class="nav-item-label">${NEON_ICONS.empire}<span>لوحة تحكم الإمبراطورية</span></span>
      </a>` : ""}
      ${isDev ? `
      <a href="dev-panel" class="nav-item ${activePage === "dev-panel" ? "active" : ""}">
        <span class="nav-item-label">${NEON_ICONS.code}<span>لوحة تحكم المطور</span></span>
      </a>
      <a href="bot-panel" class="nav-item ${activePage === "bot-panel" ? "active" : ""}">
        <span class="nav-item-label">${NEON_ICONS.bot}<span>لوحة تحكم البوت</span></span>
      </a>` : ""}
      <a href="#" id="installPwaBtn" class="nav-item">
        <span class="nav-item-label">${NEON_ICONS.download}<span>تثبيت التطبيق (Chrome)</span></span>
      </a>
      <a href="#" id="downloadApkBtn" class="nav-item">
        <span class="nav-item-label">${NEON_ICONS.download}<span>تحميل ملف APK</span></span>
      </a>
      ${user ? `
      <a href="#" id="logoutBtn" class="nav-item" style="color:#ff6b6b;">
        <span class="nav-item-label">${NEON_ICONS.logout}<span>تسجيل الخروج</span></span>
      </a>` : `
      <a href="auth" class="nav-item">
        <span class="nav-item-label">${NEON_ICONS.login}<span>تسجيل الدخول</span></span>
      </a>`}
    </aside>
  `;

  const footerHTML = `
    <footer class="glass-footer">
      <a href="https://wa.me/201117092028" target="_blank" class="blackhole-section">
        <svg class="blackhole-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="100" cy="100" rx="85" ry="26" fill="none" stroke="#e08aff" stroke-width="3" transform="rotate(-20 100 100)" />
          <ellipse cx="100" cy="100" rx="70" ry="20" fill="none" stroke="#b026ff" stroke-width="2" transform="rotate(-20 100 100)" />
          <circle cx="100" cy="100" r="36" fill="#000000" stroke="#d46bff" stroke-width="2.5" />
        </svg>
        <span class="dev-link-text">التواصل مع المطور للشكاوى و الإقتراحات</span>
      </a>
      <div class="copyright-text">جميع الحقوق محفوظة ELITE EMPIRE ☑</div>
    </footer>
  `;

  document.body.insertAdjacentHTML("afterbegin", topbarHTML);
  document.body.insertAdjacentHTML("beforeend", footerHTML);

  const openBtn = document.getElementById("openSidebarBtn");
  const overlay = document.getElementById("sidebarOverlay");
  const drawer = document.getElementById("sidebarDrawer");

  openBtn?.addEventListener("click", () => {
    drawer.classList.add("open");
    overlay.classList.add("active");
  });

  overlay?.addEventListener("click", () => {
    drawer.classList.remove("open");
    overlay.classList.remove("active");
  });

  document.getElementById("logoutBtn")?.addEventListener("click", (e) => {
    e.preventDefault();
    setCurrentUser(null);
    window.location.href = "auth";
  });

  document.getElementById("installPwaBtn")?.addEventListener("click", async (e) => {
    e.preventDefault();
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
    } else {
      alert("لتثبيت التطبيق من Chrome: افتح قائمة المتصفح (⋮) في الأعلى ثم اختر 'تثبيت التطبيق' (Install app).");
    }
  });

  document.getElementById("downloadApkBtn")?.addEventListener("click", async (e) => {
    e.preventDefault();
    const apk = await ghGet("settings/apkFile");
    if (apk && apk.url) {
      const a = document.createElement("a");
      a.href = apk.url;
      a.download = apk.name || "ELITE_EMPIRE.apk";
      a.click();
    } else {
      alert("لم يتم رفع ملف التطبيق APK بعد من قبل المطور.");
    }
  });

  initFloatingAudio();
  updateUnreadBadges();
  runPresenceAndCleanup();
}

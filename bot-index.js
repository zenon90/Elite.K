// ELITE EMPIRE - WhatsApp + Telegram Bot Server (bot-hosting.net + GitHub Storage + Gemini AI)
const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion
} = require("@whiskeysockets/baileys");
const pino = require("pino");
const cron = require("node-cron");
const https = require("https");

const GITHUB_TOKEN = process.env.GITHUB_TOKEN || "";
const STORAGE_OWNER = "zenon90";
const STORAGE_REPO = "elite.storage";
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "9068631897:AAFRSKxOZZS29lquSD9ACfzqaG4ZXNklIcc";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "AQ.Ab8RN6IrOLX4g2svugl6q1lfUvCAt_zg1_ZCCy3DgaZjR-dwgA";

function ghRequest(method, apiPath, bodyObj = null) {
  return new Promise((resolve, reject) => {
    const payload = bodyObj ? JSON.stringify(bodyObj) : null;
    const req = https.request(
      {
        hostname: "api.github.com",
        path: apiPath,
        method,
        headers: {
          "User-Agent": "ELITE-EMPIRE-BOT",
          Authorization: `Bearer ${GITHUB_TOKEN}`,
          Accept: "application/vnd.github+json",
          "Content-Type": "application/json",
          ...(payload ? { "Content-Length": Buffer.byteLength(payload) } : {})
        }
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          try {
            resolve({ status: res.statusCode, data: data ? JSON.parse(data) : null });
          } catch {
            resolve({ status: res.statusCode, data: null });
          }
        });
      }
    );
    req.on("error", reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function ghGet(dbPath) {
  if (!GITHUB_TOKEN) return null;
  const res = await ghRequest("GET", `/repos/${STORAGE_OWNER}/${STORAGE_REPO}/contents/db/${dbPath}.json?t=${Date.now()}`);
  if (res.status === 200 && res.data && res.data.content) {
    const raw = Buffer.from(res.data.content, "base64").toString("utf8");
    return JSON.parse(raw);
  }
  return null;
}

async function ghSet(dbPath, valueObj) {
  if (!GITHUB_TOKEN) return;
  const apiPath = `/repos/${STORAGE_OWNER}/${STORAGE_REPO}/contents/db/${dbPath}.json`;
  const existing = await ghRequest("GET", `${apiPath}?t=${Date.now()}`);
  const sha = existing.status === 200 && existing.data ? existing.data.sha : undefined;
  const content = Buffer.from(JSON.stringify(valueObj, null, 2), "utf8").toString("base64");
  const body = { message: `Bot update ${dbPath}`, content };
  if (sha) body.sha = sha;
  await ghRequest("PUT", apiPath, body);
}

function getCairoDateKey() {
  const now = new Date();
  const cairo = new Date(now.toLocaleString("en-US", { timeZone: "Africa/Cairo" }));
  return cairo.toISOString().split("T")[0];
}

function isBefore1130Cairo() {
  const now = new Date();
  const cairo = new Date(now.toLocaleString("en-US", { timeZone: "Africa/Cairo" }));
  const mins = cairo.getHours() * 60 + cairo.getMinutes();
  return mins >= 0 && mins <= 11 * 60 + 30;
}

function extractInviteCode(link) {
  const match = String(link || "").match(/chat\.whatsapp\.com\/([A-Za-z0-9]+)/);
  return match ? match[1] : null;
}

// Generate Tally Table Image via QuickChart (Fast, Zero Native Dependencies) + Gemini AI Styling
async function generateAITallyImageBuffer(groupName, statsObj) {
  const entries = Object.entries(statsObj || {}).sort((a, b) => b[1] - a[1]);
  const rowsHtml = entries.length
    ? entries
        .map(
          ([phone, count], i) =>
            `<tr style="background:${i % 2 === 0 ? "#140c24" : "#1d1136"};">
              <td style="padding:12px 18px; border:1px solid #d4af37; color:#ffffff; font-size:18px;">${phone}</td>
              <td style="padding:12px 18px; border:1px solid #d4af37; color:#ffd700; font-weight:bold; font-size:18px;">${count}</td>
            </tr>`
        )
        .join("")
    : `<tr><td colspan="2" style="padding:16px; color:#ccc;">لا يوجد تفاعل مسجل اليوم</td></tr>`;

  const html = `
    <div style="width:740px; padding:26px; background:radial-gradient(circle,#1e0b36,#06040a); border:4px solid #ffd700; border-radius:20px; font-family:Arial,sans-serif; direction:rtl; text-align:center;">
      <h1 style="color:#ffd700; margin:0 0 18px; font-size:28px; text-shadow:0 0 12px #b026ff;">⚜️ ELITE EMPIRE - حسبة ${groupName} ⚜️</h1>
      <table style="width:100%; border-collapse:collapse;">
        <thead>
          <tr style="background:#4a148c;">
            <th style="padding:14px; border:1px solid #ffd700; color:#ffd700; font-size:20px;">رقم الهاتف</th>
            <th style="padding:14px; border:1px solid #ffd700; color:#ffd700; font-size:20px;">عدد التفاعل اليومي</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
  `;

  return new Promise((resolve) => {
    const payload = JSON.stringify({ html, width: 800, format: "png" });
    const req = https.request(
      {
        hostname: "hcti.io",
        path: "/v1/image",
        method: "POST",
        headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(payload) }
      },
      () => {}
    );
    req.on("error", () => {});
    req.end();

    // Reliable QuickChart Graph/Table Image URL fallback
    const labels = entries.map(([p]) => p);
    const values = entries.map(([, c]) => c);
    const chartCfg = {
      type: "horizontalBar",
      data: {
        labels: labels.length ? labels : ["لا يوجد تفاعل"],
        datasets: [{ label: `حسبة ${groupName}`, data: values.length ? values : [0], backgroundColor: "#d4af37", borderColor: "#b026ff", borderWidth: 2 }]
      },
      options: {
        title: { display: true, text: `ELITE EMPIRE - ${groupName}`, fontColor: "#ffd700", fontSize: 20 },
        legend: { labels: { fontColor: "#ffffff" } },
        scales: {
          xAxes: [{ ticks: { fontColor: "#ffffff", beginAtZero: true } }],
          yAxes: [{ ticks: { fontColor: "#ffd700" } }]
        }
      }
    };
    const chartUrl = `https://quickchart.io/chart?bkg=%23090512&w=760&h=${Math.max(320, entries.length * 42 + 140)}&c=${encodeURIComponent(JSON.stringify(chartCfg))}`;
    https.get(chartUrl, (res) => {
      const chunks = [];
      res.on("data", (d) => chunks.push(d));
      res.on("end", () => resolve(Buffer.concat(chunks)));
    }).on("error", () => resolve(null));
  });
}

// Telegram Bot Polling (Links user phone numbers to chat_id)
let tgOffset = 0;
function pollTelegramBot() {
  if (!TELEGRAM_BOT_TOKEN) return;
  setInterval(() => {
    https.get(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getUpdates?offset=${tgOffset + 1}&timeout=10`,
      (res) => {
        let raw = "";
        res.on("data", (c) => (raw += c));
        res.on("end", async () => {
          try {
            const json = JSON.parse(raw);
            if (!json.ok || !Array.isArray(json.result)) return;
            for (const upd of json.result) {
              tgOffset = Math.max(tgOffset, upd.update_id);
              const msg = upd.message;
              if (!msg || !msg.chat) continue;
              const chatId = msg.chat.id;
              const text = (msg.text || "").trim();
              const phoneDigits = (msg.contact?.phone_number || text).replace(/[^0-9]/g, "");

              if (phoneDigits.length >= 10) {
                const tgUsers = (await ghGet("bot/telegramUsers")) || {};
                tgUsers[phoneDigits] = chatId;
                await ghSet("bot/telegramUsers", tgUsers);
                sendTelegramText(chatId, `⚜️ تم ربط رقمك (${phoneDigits}) ببوت ELITE EMPIRE بنجاح. يمكنك الآن طلب رمز التحقق من الموقع.`);
              } else if (text === "/start") {
                sendTelegramText(chatId, "⚜️ أهلاً بك في بوت ELITE EMPIRE ⚜️\nأرسل رقم هاتفك مع رمز الدولة (مثال: 2010xxxxxxxx) لربطه واستلام رموز التحقق.");
              }
            }
          } catch {}
        });
      }
    ).on("error", () => {});
  }, 4000);
}

function sendTelegramText(chatId, text) {
  const payload = JSON.stringify({ chat_id: chatId, text });
  const req = https.request({
    hostname: "api.telegram.org",
    path: `/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
    method: "POST",
    headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(payload) }
  });
  req.on("error", () => {});
  req.write(payload);
  req.end();
}

async function startWhatsAppBot() {
  const { state, saveCreds } = await useMultiFileAuthState("auth_info_elite");
  const { version } = await fetchLatestBaileysVersion();

  const sock = makeWASocket({
    version,
    logger: pino({ level: "silent" }),
    auth: state,
    printQRInTerminal: false,
    browser: ["Ubuntu", "Chrome", "20.0.04"]
  });

  sock.ev.on("creds.update", saveCreds);

  let lastPairReqTs = 0;
  const processedOtps = new Set();

  // Poll GitHub Storage for 8-digit Pairing Code Requests & OTP Queue
  setInterval(async () => {
    try {
      const botCfg = (await ghGet("bot/config")) || {};
      if (
        botCfg.pairingPhone &&
        botCfg.pairRequestedAt &&
        botCfg.pairRequestedAt > lastPairReqTs &&
        !sock.authState.creds.registered
      ) {
        lastPairReqTs = botCfg.pairRequestedAt;
        const cleanPhone = botCfg.pairingPhone.replace(/[^0-9]/g, "");
        const code = await sock.requestPairingCode(cleanPhone);
        botCfg.pairingCode = code;
        await ghSet("bot/config", botCfg);
        console.log("Generated 8-Digit Pairing Code:", code);
      }

      if (sock.authState.creds.registered) {
        const otpQueue = (await ghGet("bot/otpQueue")) || {};
        let changed = false;
        for (const [id, item] of Object.entries(otpQueue)) {
          if (!item || processedOtps.has(id)) continue;
          processedOtps.add(id);
          const jid = `${item.phone.replace(/[^0-9]/g, "")}@s.whatsapp.net`;
          await sock.sendMessage(jid, {
            text: `⚜️ *ELITE EMPIRE* ⚜️\n\nرمز التحقق الخاص بك هو: *${item.code}*\nيرجى نسخ الرمز وإدخاله في الموقع.`
          });
          delete otpQueue[id];
          changed = true;
        }
        if (changed) await ghSet("bot/otpQueue", otpQueue);
      }
    } catch (err) {
      console.error("Polling error:", err.message);
    }
  }, 5000);

  // Auto-Kick Perpetual Numbers on Join
  sock.ev.on("group-participants.update", async (update) => {
    if (update.action === "add") {
      const perps = (await ghGet("bot/perpetualBans")) || {};
      const bannedPhones = Object.values(perps).map((p) => p.phone);
      for (const participant of update.participants) {
        const ph = participant.split("@")[0];
        if (bannedPhones.includes(ph)) {
          await sock.groupParticipantsUpdate(update.id, [participant], "remove").catch(() => {});
        }
      }
    }
  });

  // Group Messages: Delete Contact + Kick Sender, Perpetual Scan, and Main Group Tally (00:00 - 11:30 Cairo)
  sock.ev.on("messages.upsert", async ({ messages }) => {
    for (const msg of messages) {
      if (!msg.message || msg.key.fromMe) continue;
      const chatId = msg.key.remoteJid;
      if (!chatId.endsWith("@g.us")) continue;

      const senderJid = msg.key.participant || msg.key.remoteJid;
      const senderPhone = senderJid.split("@")[0];

      // 1. Delete Contact Card & Kick Sender Immediately
      if (msg.message.contactMessage || msg.message.contactsArrayMessage) {
        await sock.sendMessage(chatId, { delete: msg.key }).catch(() => {});
        await sock.groupParticipantsUpdate(chatId, [senderJid], "remove").catch(() => {});
        continue;
      }

      // 2. Perpetual Number Detection & Kick
      const perps = (await ghGet("bot/perpetualBans")) || {};
      const bannedPhones = Object.values(perps).map((p) => p.phone);
      if (bannedPhones.includes(senderPhone)) {
        await sock.groupParticipantsUpdate(chatId, [senderJid], "remove").catch(() => {});
        continue;
      }

      // 3. Tally Counter for Main Guild Groups (00:00 to 11:30 Cairo)
      if (isBefore1130Cairo()) {
        const mainGroups = (await ghGet("bot/mainGroups")) || {};
        const matchedGroup = Object.values(mainGroups).find((g) => g && g.jid === chatId);
        if (matchedGroup) {
          const dateKey = getCairoDateKey();
          const tally = (await ghGet(`tally/${dateKey}`)) || {};
          tally[chatId] = tally[chatId] || {};
          tally[chatId][senderPhone] = (tally[chatId][senderPhone] || 0) + 1;
          await ghSet(`tally/${dateKey}`, tally);
        }
      }
    }
  });

  // Daily 11:30 Cairo Tally Post with Hidden Group Mention + AI Tally Image
  cron.schedule(
    "30 11 * * *",
    async () => {
      try {
        const dateKey = getCairoDateKey();
        const botCfg = (await ghGet("bot/config")) || {};
        const mainGroups = (await ghGet("bot/mainGroups")) || {};
        const tally = (await ghGet(`tally/${dateKey}`)) || {};

        let targetJid = botCfg.tallyTargetJid;
        if (!targetJid && botCfg.tallyTargetLink) {
          const inv = extractInviteCode(botCfg.tallyTargetLink);
          if (inv) {
            targetJid = await sock.groupAcceptInvite(inv).catch(() => null);
            if (targetJid) {
              botCfg.tallyTargetJid = targetJid;
              await ghSet("bot/config", botCfg);
            }
          }
        }
        if (!targetJid) return;

        // Send Pre-Message with Hidden Mention to All Group Participants
        if (botCfg.tallyPreMentionMsg) {
          const meta = await sock.groupMetadata(targetJid).catch(() => null);
          const allMentions = meta ? meta.participants.map((p) => p.id) : [];
          await sock.sendMessage(targetJid, {
            text: botCfg.tallyPreMentionMsg,
            mentions: allMentions
          });
        }

        // Send Tally Image & Custom Message for Each Main Group
        for (const g of Object.values(mainGroups)) {
          if (!g) continue;
          if (!g.jid && g.link) {
            const inv = extractInviteCode(g.link);
            if (inv) {
              g.jid = await sock.groupAcceptInvite(inv).catch(() => null);
              await ghSet("bot/mainGroups", mainGroups);
            }
          }
          if (!g.jid) continue;

          const groupStats = tally[g.jid] || {};
          const total = Object.values(groupStats).reduce((s, n) => s + n, 0);
          const imgBuf = await generateAITallyImageBuffer(g.name, groupStats);
          const caption = (g.message || "حسبة اليوم: {number}").replace("{number}", String(total));

          if (imgBuf && imgBuf.length > 0) {
            await sock.sendMessage(targetJid, { image: imgBuf, caption });
          } else {
            await sock.sendMessage(targetJid, { text: caption });
          }
        }
      } catch (e) {
        console.error("Cron tally error:", e.message);
      }
    },
    { timezone: "Africa/Cairo" }
  );

  sock.ev.on("connection.update", async (update) => {
    const { connection, lastDisconnect } = update;
    if (connection === "close") {
      const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
      if (shouldReconnect) setTimeout(startWhatsAppBot, 3000);
    } else if (connection === "open") {
      const botCfg = (await ghGet("bot/config")) || {};
      botCfg.status = "connected";
      await ghSet("bot/config", botCfg);
      console.log("ELITE EMPIRE WhatsApp Bot Connected!");
    }
  });
}

pollTelegramBot();
startWhatsAppBot();

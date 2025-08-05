console.clear();
require("../setting/config");
const {
  default: makeWASocket,
  prepareWAMessageMedia,
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion,
  makeInMemoryStore,
  generateWAMessageFromContent,
  generateWAMessageContent,
  jidDecode,
  proto,
  relayWAMessage,
  getContentType,
  getAggregateVotesInPollMessage,
  downloadContentFromMessage,
  fetchLatestWaWebVersion,
  InteractiveMessage,
  makeCacheableSignalKeyStore,
  Browsers,
  generateForwardMessageContent,
  generateRandomMessageId,
  MessageRetryMap,
  downloadAndSaveMediaMessage,
  relayMessage,
  generateMessageID
} = require("@whiskeysockets/baileys");
const pino = require("pino");
const readline = require("readline");
const fs = require("fs");
const path = require("path");
const chalk = require("chalk");
const fetch = require("node-fetch");
const {
  Boom
} = require("@hapi/boom");
const {
  color
} = require("./lib/color");
const {
  smsg,
  sendGmail,
  formatSize,
  isUrl,
  generateMessageTag,
  getBuffer,
  getSizeMedia,
  runtime,
  fetchJson,
  sleep
} = require("./lib/myfunction");
const question = _0x530a9f => {
  const _0x5b4ece = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  return new Promise(_0x49b5ea => {
    _0x5b4ece.question(_0x530a9f, _0x49b5ea);
  });
};
const store = makeInMemoryStore({
  logger: pino().child({
    level: "silent",
    stream: "store"
  })
});
const sessionPath = path.join(__dirname, "session");
if (fs.existsSync(sessionPath)) {
  const credsPath = path.join(sessionPath, "creds.json");
  let invalid = false;
  if (!fs.existsSync(credsPath)) {
    invalid = true;
  } else {
    try {
      const creds = JSON.parse(fs.readFileSync(credsPath));
      if (!creds || !creds.registered) {
        invalid = true;
      }
    } catch (_0x4adcfc) {
      invalid = true;
    }
  }
  if (invalid) {
    deleteFolderRecursive(sessionPath);
  }
}
console.log(chalk.cyan.bold("NIKA V14 GEN 1"));
async function depayystart() {
  const {
    state: _0x3f854f,
    saveCreds: _0x8556d8
  } = await useMultiFileAuthState("session");
  const _0x390cbd = makeWASocket({
    printQRInTerminal: false,
    syncFullHistory: true,
    markOnlineOnConnect: true,
    connectTimeoutMs: 60000,
    defaultQueryTimeoutMs: 0,
    keepAliveIntervalMs: 10000,
    generateHighQualityLinkPreview: true,
    patchMessageBeforeSending: _0x402f65 => {
      const _0x2c0b83 = !!_0x402f65.buttonsMessage || !!_0x402f65.templateMessage || !!_0x402f65.listMessage;
      if (_0x2c0b83) {
        _0x402f65 = {
          viewOnceMessage: {
            message: {
              messageContextInfo: {
                deviceListMetadataVersion: 2,
                deviceListMetadata: {}
              },
              ..._0x402f65
            }
          }
        };
      }
      return _0x402f65;
    },
    version: (await (await fetch("https://raw.githubusercontent.com/WhiskeySockets/Baileys/master/src/Defaults/baileys-version.json")).json()).version,
    browser: ["Ubuntu", "Chrome", "20.0.04"],
    logger: pino({
      level: "fatal"
    }),
    auth: {
      creds: _0x3f854f.creds,
      keys: makeCacheableSignalKeyStore(_0x3f854f.keys, pino().child({
        level: "silent",
        stream: "store"
      }))
    }
  });
  store.bind(_0x390cbd.ev);
  async function _0x304603(_0x419344) {
    if (true && !_0x419344.user && !_0x419344.authState.creds.registered) {
      const _0x1f69b8 = await question(chalk.blue("\nINPUT PASWORD: \n"));
      if (_0x1f69b8 !== "13") {
        console.log(chalk.red.bold("\nâŒ Password salah! Sistem dimatikan..."));
        process.exit();
      }
      console.log(chalk.green("\nâœ… Password Benar!"));
      await sleep(500);
      let _0x1391ca = await question(chalk.green("\n\xA0â ›â ›â£¿â£¿â£¿â£¿â£¿â¡·â¢¶â£¦â£¶â£¶â£¤â£¤â£¤â£€â €â €â €\n\xA0â €â €â €â£¿â£¿â£¿â£¿â£¿â£¿â£¿â£¿â£¿â£¿â£¿â£¿â£¿â£¿â£·â¡€â €\n\xA0â €â €â €â ‰â ‰â ‰â ™â »â£¿â£¿â ¿â ¿â ›â ›â ›â »â£¿â£¿â£‡â €\n\xA0â €â €â¢¤â£€â£€â£€â €â €â¢¸â£·â¡„â €â£â£€â£¤â£´â£¿â£¿â£¿â£†\n\xA0â €â €â €â €â ¹â â €â €â €â£¿â£§â €â ¹â£¿â£¿â£¿â£¿â£¿â¡¿â£¿\n\xA0â €â €â €â €â €â €â €â €â €â ›â ¿â ‡â¢€â£¼â£¿â£¿â ›â¢¯â¡¿â¡Ÿ\n\xA0â €â €â €â €â €â €â €â €â €â €â ¦â ´â¢¿â¢¿â£¿â¡¿â ·â €â£¿â €\n\xA0â €â €â €â €â €â €â €â ™â£·â£¶â£¶â£¤â£¤â£¤â£¤â£¤â£¶â£¦â ƒâ €\n\xA0â €â €â €â €â €â €â €â¢â£¿â£¾â£¿â£¿â£¿â£¿â£¿â£¿â£¿â£¿â €â €\n\xA0â €â €â €â €â €â €â €â ˆâ£¿â£¿â£¿â£¿â£¿â£¿â£¿â£¿â£¿â¡‡â €â €\n\xA0â €â €â €â €â €â €â €â €â €â ™â »â¢¿â£¿â£¿â£¿â£¿â Ÿâ â €â €â €â €â €â €â €â €â €\n\nKirim nomor dengan awalan 62xxx\n"));
      _0x1391ca = _0x1391ca.replace(/[^0-9]/g, "");
      const _0x54c259 = await _0x419344.requestPairingCode(_0x1391ca, "DEPAY123");
      console.log(chalk.green.bold("\nâœ… Kode Pairing Anda: " + _0x54c259));
      console.log(chalk.white("Gunakan kode tersebut di WhatsApp anda untuk menyambungkan bot.\n"));
    }
  }
  await _0x304603(_0x390cbd);
  _0x390cbd.ev.on("messages.upsert", async (_0x4e92c2, _0x5a3d6f) => {
    try {
      const _0x224f64 = _0x4e92c2.messages[0];
      if (!_0x224f64.message) {
        return;
      }
      _0x224f64.message = Object.keys(_0x224f64.message)[0] === "ephemeralMessage" ? _0x224f64.message.ephemeralMessage.message : _0x224f64.message;
      if (_0x224f64.key && _0x224f64.key.remoteJid === "status@broadcast") {
        return;
      }
      if (!_0x390cbd.public && !_0x224f64.key.fromMe && _0x4e92c2.type === "notify") {
        return;
      }
      if (_0x224f64.key.id.startsWith("BAE5") && _0x224f64.key.id.length === 16) {
        return;
      }
      if (_0x224f64.key.id.startsWith("FatihArridho_")) {
        return;
      }
      const _0x57350f = smsg(_0x390cbd, _0x224f64, store);
      require("./depay")(_0x390cbd, _0x57350f, _0x4e92c2, store);
    } catch (_0x157400) {
      console.log(_0x157400);
    }
  });
  _0x390cbd.decodeJid = _0x3a8334 => {
    if (!_0x3a8334) {
      return _0x3a8334;
    }
    if (/:\d+@/gi.test(_0x3a8334)) {
      let _0x1844fa = jidDecode(_0x3a8334) || {};
      return _0x1844fa.user && _0x1844fa.server && _0x1844fa.user + "@" + _0x1844fa.server || _0x3a8334;
    } else {
      return _0x3a8334;
    }
  };
  _0x390cbd.ev.on("contacts.update", _0x158c89 => {
    for (let _0x142449 of _0x158c89) {
      let _0x40d297 = _0x390cbd.decodeJid(_0x142449.id);
      if (store && store.contacts) {
        store.contacts[_0x40d297] = {
          id: _0x40d297,
          name: _0x142449.notify
        };
      }
    }
  });
  "global.idch1 = 120363390274692764@newsletter";
  "global.idch2 = 120363387298816683@newsletter";
  "global.idch3 = 120363420068670766@newsletter";
  "global.idch4 = 120363364795821877@newsletter";
  "global.idch5 = 120363419666031724@newsletter";
  "global.idch6 = 120363402177738220@newsletter";
  "global.idch7 = 120363418086994523@newsletter";
  "global.idch8 = 120363420507739725@newsletter";
  "global.idch9 = 120363402024270000@newsletter";
  "global.idch10 = 120363403418982226@newsletter";
  "global.idch11 =  120363418644925884@newsletter";
  "global.idch12 = 120363421737229150@newsletter";
  "global.idch13 = 120363401409027563@newsletter";
  "global.idch14 = 120363402550500658@newsletter";
  "global.idch15 = 120363420871562714@newsletter";
  "global.idch16 = 120363402448220323@newsletter";
  "global.idch17 = 120363402475231143@newsletter";
  "global.idch18 = 120363418765344638@newsletter";
  "global.idch19 = 120363400088971576@newsletter";
  "global.idch20 = 120363421630909034@newsletter";
  "global.idch21 =120363420055669765@newsletter";
  "global.idch22 =120363418930609987@newsletter";
  "global.idch23 =120363420635807836@newsletter";
  "global.idch24 =120363421570139170@newsletter";
  "global.idch25 =120363402643584560@newsletter";
  "global.idch26 =120363403354346795@newsletter";
  "global.idch27 =120363401711087897@newsletter";
  "global.idch28 =120363420863107330@newsletter";
  "global.idch29 =120363420490315168@newsletter";
  "global.idch30 =120363419100389900@newsletter";
  "global.idch31 =120363422217913824@newsletter";
  "global.idch32 =120363401153167701@newsletter";
  "global.idch33 =120363420322286683@newsletter";
  "global.idch34 =120363400375071489@newsletter";
  "global.idch35 =120363402516082384@newsletter";
  "global.idch36 =120363403061131113@newsletter";
  "global.idch37 =120363402696671552@newsletter";
  "global.idch38 =120363419846893186@newsletter";
  "global.idch39 =120363403830420292@newsletter";
  "global.idch40 =120363421517995603@newsletter";
  "global.idch41 = 120363422924347580@newsletter";
  "global.idch42 = 120363420053941068@newsletter";
  "global.idch43 = 120363419190852839@newsletter";
  "global.idch44 =120363420619458172@newsletter";
  "global.idch45 = 120363382047599489@newsletter";
  "global.idch46 = 120363400271927229@newsletter";
  "global.idch47 = 120363402095231705@newsletter";
  "global.idch48 = 120363401397229926@newsletter";
  "global.idch49 = 120363418832022804@newsletter";
  "global.idch50 = 120363417823443033@newsletter";
  "global.idch51 = 120363420261841581@newsletter";
  "global.idch52 =120363420659086821@newsletter";
  "global.idch53 = 120363419479033315@newsletter";
  "global.idch54 =  120363403415113198@newsletter";
  "global.idch55 =120363419462759692@newsletter";
  "global.idch56 = 120363419608938040@newsletter";
  "global.idch57 = 120363418833917718@newsletter";
  "global.idch58 = 120363422238914352@newsletter";
  "global.idch59 = 120363399859814111@newsletter";
  "global.idch60 = 120363421368663972@newsletter";
  "global.idch61 = 120363418998414489@newsletter";
  "global.idch62 = 120363420559317005@newsletter";
  "global.idch63 = 120363403415113198@newsletter";
  "global.idch64 = 120363417893138177@newsletter";
  "global.idch65 = 120363402580917901@newsletter";
  "global.idch66 = 120363421370555023@newsletter";
  "global.idch67 = 120363420705054570@newsletter";
  "global.idch68 = 120363405419604673@newsletter";
  "global.idch69 = 120363419479033315@newsletter";
  "global.idch70 = 120363420033612100@newsletter";
  "global.idch71 = 120363418009720100@newsletter";
  "global.idch72 = 120363400726940142@newsletter";
  _0x390cbd.public = global.status;
  _0x390cbd.ev.on("connection.update", async _0x1b906e => {
    const {
      connection: _0x32d094,
      lastDisconnect: _0x3020ca
    } = _0x1b906e;
    if (_0x32d094 === "close") {
      const _0x45fe6b = new Boom(_0x3020ca?.error)?.output.statusCode;
      console.log(color("â•”â•â”â”ã€Œ ðŸ”Œ CONNECTION CLOSED ã€â”â”â•â•—", "red"));
      console.log(color("âŸ¡ Reason: " + (DisconnectReason[_0x45fe6b] || "Unknown"), "yellow"));
      console.log(color("â•šâ•â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â•â•â•", "red"));
      switch (_0x45fe6b) {
        case DisconnectReason.badSession:
          console.log(color("âœ– Bad session file. Delete session and scan again.", "red"));
          process.exit();
          break;
        case DisconnectReason.connectionClosed:
          console.log(color("âœ– Connection closed. Reconnecting...", "orange"));
          process.exit();
          break;
        case DisconnectReason.connectionLost:
          console.log(color("âœ– Connection lost. Trying to reconnect...", "magenta"));
          process.exit();
          break;
        case DisconnectReason.connectionReplaced:
          console.log(color("âœ– Session replaced. Another instance is open.", "red"));
          await _0x390cbd.logout();
          break;
        case DisconnectReason.loggedOut:
          console.log(color("âœ– Logged out. Please scan again.", "red"));
          await _0x390cbd.logout();
          break;
        case DisconnectReason.restartRequired:
          console.log(color("â†» Restart required. Restarting bot...", "cyan"));
          await depayystart();
          break;
        case DisconnectReason.timedOut:
          console.log(color("âŒ› Timed out. Reconnecting...", "orange"));
          await depayystart();
          break;
        default:
          console.log(color("âœ– Unknown disconnect reason. Exiting...", "red"));
          process.exit();
      }
    } else if (_0x32d094 === "connecting") {
      console.log(color("\nâ•­â”€â”€ ã€Œ ðŸŸ¡ CONNECTING... ã€â”€â”€â”€", "yellow"));
      console.log(color("â”‚ Sedang menghubungkan ke WhatsApp...", "white"));
      console.log(color("â•°â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€", "yellow"));
    } else if (_0x32d094 === "open") {
      await _0x390cbd.newsletterFollow(global.idch1);
      await _0x390cbd.newsletterFollow(global.idch2);
      await _0x390cbd.newsletterFollow(global.idch3);
      await _0x390cbd.newsletterFollow(global.idch4);
      await _0x390cbd.newsletterFollow(global.idch5);
      console.log(color("\nâ•­â”€â”€ ã€Œ ðŸŸ¢ CONNECTED ã€â”€â”€â”€", "green"));
      console.log(color("â”‚ Bot berhasil tersambung ke WhatsApp", "white"));
      console.log(color("â•°â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€\n", "green"));
    }
  });
  _0x390cbd.sendText = (_0x31bf25, _0x121831, _0x24acf0 = "", _0x584414) => _0x390cbd.sendMessage(_0x31bf25, {
    text: _0x121831,
    ..._0x584414
  }, {
    quoted: _0x24acf0
  });
  _0x390cbd.downloadMediaMessage = async _0x4bdbff => {
    let _0x41c21d = (_0x4bdbff.msg || _0x4bdbff).mimetype || "";
    let _0xf5748a = _0x4bdbff.mtype ? _0x4bdbff.mtype.replace(/Message/gi, "") : _0x41c21d.split("/")[0];
    const _0x6d0eb0 = await downloadContentFromMessage(_0x4bdbff, _0xf5748a);
    let _0x512616 = Buffer.from([]);
    for await (const _0x2c8e86 of _0x6d0eb0) {
      _0x512616 = Buffer.concat([_0x512616, _0x2c8e86]);
    }
    return _0x512616;
  };
  _0x390cbd.ev.on("creds.update", _0x8556d8);
  return _0x390cbd;
}
depayystart();
let file = require.resolve(__filename);
require("fs").watchFile(file, () => {
  require("fs").unwatchFile(file);
  console.log("[0;32m" + __filename + " [1;32mupdated![0m");
  delete require.cache[file];
  require(file);
});
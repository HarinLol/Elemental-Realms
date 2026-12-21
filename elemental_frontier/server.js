'use strict';

// Tiny RFC 6455 WebSocket implementation using Node's built-ins only.
// This keeps the project dependency-free, so `npm install` is not needed.
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = Number(process.env.PORT || 3000);
const HOST = '0.0.0.0';
const ROOT = __dirname;
const WORLD = { width: 5400, height: 3600 };
const GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';

const MONSTER_SEEDS = [
 ['m1','Moss Slime','slime',780,500,110,9,28],['m2','Moss Slime','slime',900,700,110,9,28],
 ['m3','Wildfang','wolf',1120,440,220,15,45],['m4','Wildfang','wolf',1320,650,220,15,45],
 ['m5','Stoneback','golem',1540,900,420,24,70],['m6','Stoneback','golem',1800,760,420,24,70],
 ['m7','Glimmer Wisp','wisp',1980,420,650,32,100],['m8','Glimmer Wisp','wisp',2050,1120,650,32,100],
 ['m9','Ancient Treant','boss',1570,1280,2600,54,350],['m10','Cave Brute','brute',460,1120,520,27,85],
 ['m11','Wildfang','wolf',650,1320,220,15,45],['m12','Moss Slime','slime',1180,1120,110,9,28],
 ['m13','Emberfox','emberfox',2670,340,560,23,105],['m14','Frostjaw','frostjaw',3060,360,720,29,135],
 ['m15','Snow Golem','snowgolem',3370,790,1050,36,185],['m16','Dune Serpent','sandwyrm',2620,1450,980,38,190],
 ['m17','Storm Hawk','stormhawk',3240,1360,860,34,175],['m18','Prism Crab','crystalcrab',3370,2020,1120,40,210],
 ['m19','Tide Serpent','tideSerpent',420,2090,1250,42,230],['m20','Magma Troll','magmaTroll',2180,2070,1480,48,280],
 ['m21','Night Stalker','shadowStalker',1540,2070,1380,46,270],['m22','Crystal Guardian','crystalGuardian',3020,1110,3600,68,650],
 ['m23','Cinder Drake','emberDrake',3450,1570,5200,82,950],['m24','Abyssal Behemoth','abyssalBehemoth',1090,2220,6800,94,1200],
  // Mini bosses
 ['e1','Slime King','slime',1020,860,700,16,160,'mini'],['e2','Alpha Wildfang','wolf',820,1560,1100,24,220,'mini'],
 ['e3','Granite Colossus','golem',1700,1080,2000,38,360,'mini'],['e4','Warlord Brute','brute',280,1480,2400,42,420,'mini'],
 ['e5','Brightmare Wisp','wisp',2300,620,3000,48,480,'mini'],['e6','Frostfang Alpha','frostjaw',2760,520,3200,50,520,'mini'],
 ['e7','Elder Sandwyrm','sandwyrm',2850,1300,3400,56,560,'mini'],['e8','Tempest Roc','stormhawk',3100,1780,3300,52,540,'mini'],
 ['e9','Tide Matriarch','tideSerpent',260,1860,3800,60,600,'mini'],['e10','Cinder Warbeast','magmaTroll',2450,2260,4400,70,700,'mini'],
 ['e11','Night Terror','shadowStalker',1300,2250,4200,68,680,'mini'],['e12','Pyre Emberfox','emberfox',2400,260,2800,46,500,'mini'],
  // New bosses
 ['b1','Glacier Titan','frostTitan',2900,720,4200,72,750,'boss'],['b2','Dune Pharaoh','pharaoh',2900,1700,5600,80,900,'boss'],
 ['b3','Leviathan Kraken','kraken',700,1960,6200,88,1050,'boss'],['b4','Inferno Overlord','infernoLord',2750,2150,8000,100,1400,'boss'],
 ['b5','Void Sovereign','voidSovereign',1800,1900,12000,120,2500,'boss'],
 // Expansion: more enemies across the old world, plus four new regions
 ['n1','Gloom Night Stalker','shadowStalker',4626,396,2346,78,459],['n2','Gloom Wildfang','wolf',4540,1205,374,25,76],['n3','Gloom Cave Brute','brute',4882,954,884,45,144],
 ['n4','Gloom Glimmer Wisp','wisp',3960,545,1105,54,170],['n5','Gloom Night Stalker','shadowStalker',3819,698,2346,78,459],['n6','Gloom Wildfang','wolf',5210,796,374,25,76],
 ['n7','Gloom Cave Brute','brute',4811,1144,884,45,144],['n8','Gloom Glimmer Wisp','wisp',4671,988,1105,54,170],['n9','Gloom Night Stalker','shadowStalker',5056,956,2346,78,459],
 ['n10','Gloom Wildfang','wolf',4173,646,374,25,76],['n11','Gloom Cave Brute','brute',3927,879,884,45,144],['n12','Gloom Glimmer Wisp','wisp',5130,644,1105,54,170],
 ['n13','Gloom Night Stalker','shadowStalker',4469,186,2346,78,459],['n14','Gloom Wildfang','wolf',4661,648,374,25,76],['n15','Gloom Cave Brute','brute',4900,240,884,45,144],
 ['n16','Sky Storm Hawk','stormhawk',4285,1798,1720,68,350],['n17','Sky Stoneback','golem',4021,1936,840,48,140],['n18','Sky Snow Golem','snowgolem',4648,1495,2100,72,370],
 ['n19','Sky Prism Crab','crystalcrab',4721,1814,2240,80,420],['n20','Sky Storm Hawk','stormhawk',4464,1853,1720,68,350],['n21','Sky Stoneback','golem',4173,2296,840,48,140],
 ['n22','Sky Snow Golem','snowgolem',5101,2235,2100,72,370],['n23','Sky Prism Crab','crystalcrab',5068,1580,2240,80,420],['n24','Sky Storm Hawk','stormhawk',5040,1986,1720,68,350],
 ['n25','Sky Stoneback','golem',4524,1684,840,48,140],['n26','Sky Snow Golem','snowgolem',4538,2016,2100,72,370],['n27','Sky Prism Crab','crystalcrab',4961,1390,2240,80,420],
 ['n28','Sky Storm Hawk','stormhawk',4236,2103,1720,68,350],['n29','Sky Stoneback','golem',4557,2354,840,48,140],['n30','Barren Dune Serpent','sandwyrm',1997,3097,1862,72,361],
 ['n31','Barren Tide Serpent','tideSerpent',2526,3071,2375,79,437],['n32','Barren Magma Troll','magmaTroll',1763,3329,2812,91,532],['n33','Barren Cave Brute','brute',1086,3319,988,51,161],
 ['n34','Barren Dune Serpent','sandwyrm',1541,2647,1862,72,361],['n35','Barren Tide Serpent','tideSerpent',1258,3016,2375,79,437],['n36','Barren Magma Troll','magmaTroll',1845,2872,2812,91,532],
 ['n37','Barren Cave Brute','brute',1364,2824,988,51,161],['n38','Barren Dune Serpent','sandwyrm',1945,3333,1862,72,361],['n39','Barren Tide Serpent','tideSerpent',2139,2767,2375,79,437],
 ['n40','Barren Magma Troll','magmaTroll',1371,2628,2812,91,532],['n41','Barren Cave Brute','brute',2123,3393,988,51,161],['n42','Barren Dune Serpent','sandwyrm',1267,3211,1862,72,361],
 ['n43','Barren Tide Serpent','tideSerpent',989,3029,2375,79,437],['n44','Void Night Stalker','shadowStalker',3793,2795,3450,115,675],['n45','Void Emberfox','emberfox',4021,2729,1400,57,262],
 ['n46','Void Magma Troll','magmaTroll',3745,3435,3700,120,700],['n47','Void Prism Crab','crystalcrab',4315,2686,2800,100,525],['n48','Void Night Stalker','shadowStalker',3375,3400,3450,115,675],
 ['n49','Void Emberfox','emberfox',3888,2544,1400,57,262],['n50','Void Magma Troll','magmaTroll',2993,3056,3700,120,700],['n51','Void Prism Crab','crystalcrab',3192,2992,2800,100,525],
 ['n52','Void Night Stalker','shadowStalker',3617,2749,3450,115,675],['n53','Void Emberfox','emberfox',4387,3182,1400,57,262],['n54','Void Magma Troll','magmaTroll',4074,3221,3700,120,700],
 ['n55','Void Prism Crab','crystalcrab',3076,2856,2800,100,525],['n56','Void Night Stalker','shadowStalker',3872,3024,3450,115,675],['n57','Void Emberfox','emberfox',3236,2674,1400,57,262],
 ['n58','Void Magma Troll','magmaTroll',3703,3186,3700,120,700],['n59','Void Prism Crab','crystalcrab',3028,3261,2800,100,525],['n60','Moss Slime','slime',464,1080,110,9,28],
 ['n61','Wildfang','wolf',168,424,220,15,45],['n62','Stoneback','golem',278,969,420,24,70],['n63','Glimmer Wisp','wisp',668,278,650,32,100],
 ['n64','Cave Brute','brute',1221,1426,520,27,85],['n65','Wildfang','wolf',864,1311,220,15,45],['n66','Moss Slime','slime',334,1327,110,9,28],
 ['n67','Moss Slime','slime',443,565,110,9,28],['n68','Wildfang','wolf',2122,617,330,22,67],['n69','Stoneback','golem',951,1023,420,24,70],
 ['n70','Glimmer Wisp','wisp',1406,1517,650,32,100],['n71','Cave Brute','brute',1908,591,780,40,127],['n72','Wildfang','wolf',1597,1516,330,22,67],
 ['n73','Moss Slime','slime',1023,720,110,9,28],['n74','Moss Slime','slime',1602,662,165,13,42],['n75','Wildfang','wolf',797,906,220,15,45],
 ['n76','Stoneback','golem',746,742,420,24,70],['n77','Glimmer Wisp','wisp',1980,798,975,48,150],['n78','Cave Brute','brute',1388,1208,520,27,85],
 ['n79','Wildfang','wolf',1130,1625,220,15,45],['n80','Moss Slime','slime',428,771,110,9,28],['n81','Moss Slime','slime',1334,554,110,9,28],
 ['n82','Frostjaw','frostjaw',3505,380,720,29,135],['n83','Snow Golem','snowgolem',2559,328,1050,36,185],['n84','Emberfox','emberfox',2458,729,560,23,105],
 ['n85','Frostjaw','frostjaw',3254,665,720,29,135],['n86','Snow Golem','snowgolem',3162,266,1050,36,185],['n87','Dune Serpent','sandwyrm',2011,1464,980,38,190],
 ['n88','Storm Hawk','stormhawk',2441,1646,860,34,175],['n89','Dune Serpent','sandwyrm',2268,1803,980,38,190],['n90','Storm Hawk','stormhawk',2215,1630,860,34,175],
 ['n91','Magma Troll','magmaTroll',2443,2152,1480,48,280],['n92','Emberfox','emberfox',2693,2019,560,23,105],['n93','Prism Crab','crystalcrab',3166,1816,1120,40,210],
 ['n94','Magma Troll','magmaTroll',2857,1625,1480,48,280],['n95','Emberfox','emberfox',3436,1941,560,23,105],['n96','Tide Serpent','tideSerpent',289,2367,1250,42,230],
 ['n97','Tide Serpent','tideSerpent',671,1802,1250,42,230],['n98','Tide Serpent','tideSerpent',552,2435,1250,42,230],['e13','Gloom Warden','shadowStalker',4450,820,6000,76,800,'mini'],
 ['e14','Skyreach Roc','stormhawk',4650,1750,6500,80,850,'mini'],['e15','Barrens Sandtyrant','sandwyrm',1750,3050,6800,84,880,'mini'],['e16','Void Harbinger','shadowStalker',3700,3100,8200,96,1000,'mini']
];
const LEGACY_BOSSES = ['boss','crystalGuardian','emberDrake','abyssalBehemoth'];
const RESPAWN_MS = { normal: 12000, mini: 40000, boss: 90000 };
function freshMonsters() {
  return MONSTER_SEEDS.map(([id,name,type,x,y,maxHp,damage,coins,tier]) => ({
    id, name, type, x, y, maxHp, hp: maxHp, damage, coins, tier: tier || (LEGACY_BOSSES.includes(type) ? 'boss' : 'normal'), alive: true, respawnAt: 0
  }));
}
let monsters = freshMonsters();
const clients = new Map();
const players = new Map();
const monsterContributors = new Map();

function safeText(value, max = 18) {
  return String(value || '').replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, max) || 'Adventurer';
}
function sendFrame(socket, opcode, payload) {
  if (socket.destroyed || !socket.writable) return;
  const body = Buffer.isBuffer(payload) ? payload : Buffer.from(payload);
  let header;
  if (body.length < 126) {
    header = Buffer.from([0x80 | opcode, body.length]);
  } else if (body.length < 65536) {
    header = Buffer.alloc(4); header[0] = 0x80 | opcode; header[1] = 126; header.writeUInt16BE(body.length, 2);
  } else {
    header = Buffer.alloc(10); header[0] = 0x80 | opcode; header[1] = 127; header.writeBigUInt64BE(BigInt(body.length), 2);
  }
  socket.write(Buffer.concat([header, body]));
}
function send(client, data) {
  sendFrame(client.socket, 0x1, JSON.stringify(data));
}
function broadcast(data, exceptId = null) {
  for (const [id, client] of clients) if (id !== exceptId) send(client, data);
}
function publicPlayer(p) {
  return { id: p.id, name: p.name, x: p.x, y: p.y, skin: p.skin, outfit: p.outfit, element: p.element, facing: p.facing || 1 };
}
function removeClient(client) {
  const id = client.id;
  clients.delete(id);
  players.delete(id);
  broadcast({ type: 'playerLeft', id });
}
function handleMessage(client, text) {
  let msg;
  try { msg = JSON.parse(text); } catch { return; }
  if (!msg || typeof msg.type !== 'string') return;

  if (msg.type === 'join') {
    const p = {
      id: client.id,
      name: safeText(msg.name),
      x: Math.max(40, Math.min(WORLD.width - 40, Number(msg.x) || 600)),
      y: Math.max(40, Math.min(WORLD.height - 40, Number(msg.y) || 650)),
      skin: String(msg.skin || '#e8b98e').slice(0, 20),
      outfit: String(msg.outfit || '#5b8ee6').slice(0, 20),
      element: safeText(msg.element, 14),
      level: Math.max(1, Number(msg.level) || 1),
      facing: 1
    };
    players.set(client.id, p);
    send(client, { type: 'welcome', id: client.id, world: WORLD, monsters, players: [...players.values()].filter(other => other.id !== client.id).map(publicPlayer) });
    broadcast({ type: 'playerJoined', player: publicPlayer(p) }, client.id);
    return;
  }

  const player = players.get(client.id);
  if (!player) return;
  if (msg.type === 'profile') {
    player.name = safeText(msg.name);
    player.skin = String(msg.skin || player.skin).slice(0, 20);
    player.outfit = String(msg.outfit || player.outfit).slice(0, 20);
    player.element = safeText(msg.element, 14);
    if (Number.isFinite(Number(msg.level))) player.level = Math.max(1, Math.floor(Number(msg.level)));
    return; // the periodic 'players' broadcast carries the updated profile
  }
  if (msg.type === 'move') {
    const x = Number(msg.x), y = Number(msg.y);
    if (Number.isFinite(x) && Number.isFinite(y)) {
      player.x = Math.max(24, Math.min(WORLD.width - 24, x));
      player.y = Math.max(24, Math.min(WORLD.height - 24, y));
      player.facing = Number(msg.facing) < 0 ? -1 : 1;
      if (Number.isFinite(Number(msg.level))) player.level = Math.max(1, Math.floor(Number(msg.level)));
    }
    return;
  }
  if (msg.type === 'attack' || msg.type === 'skill' || msg.type === 'pet') {
    const now = Date.now();
    const isSkill = msg.type === 'skill', isPet = msg.type === 'pet';
    const cooldown = isSkill ? 2200 : isPet ? 700 : 380;
    const key = isSkill ? '_lastSkill' : isPet ? '_lastPet' : '_lastAttack';
    if (now - client[key] < cooldown) return;
    client[key] = now;
    const ids = Array.isArray(msg.targets) ? msg.targets.slice(0, (isSkill ? 6 : 1)) : [msg.targetId];
    const hitTargets = [];
    for (const targetId of ids) {
      const mob = monsters.find(m => m.id === targetId && m.alive);
      if (!mob) continue;
      if (Math.hypot(player.x - mob.x, player.y - mob.y) > (isSkill ? 230 : isPet ? 280 : 145)) continue;
      const requested = Number(msg.damage) || 8;
      const damage = Math.max(1, Math.min(isSkill ? 12000 : isPet ? 3000 : 6000, requested));
      mob.hp = Math.max(0, mob.hp - damage);
      if (!monsterContributors.has(mob.id)) monsterContributors.set(mob.id, new Set());
      monsterContributors.get(mob.id).add(client.id);
      hitTargets.push(mob.id);
      if (mob.hp <= 0) {
        mob.alive = false;
        mob.respawnAt = now + (RESPAWN_MS[mob.tier] || 12000);
        // Reward everyone who helped, plus nearby allies fighting alongside them.
        const recipients = new Set(monsterContributors.get(mob.id) || []);
        for (const [pid, teammate] of players) {
          if (Math.hypot(teammate.x - mob.x, teammate.y - mob.y) <= 520) recipients.add(pid);
        }
        const xp = Math.max(100, mob.damage * 14) + Math.floor((player.level || 1) * 3);
        for (const pid of recipients) {
          const recipient = clients.get(pid);
          if (recipient) send(recipient, { type: 'reward', monsterId: mob.id, monsterName: mob.name, tier: mob.tier, coins: mob.coins, xp, elementXp: mob.tier === 'boss' ? 6 : mob.tier === 'mini' ? 3 : 1, shared: true });
        }
      }
      broadcast({ type: 'monsterUpdate', monster: mob });
    }
    if (hitTargets.length) {
      broadcast({ type: 'combat', playerId: client.id, targets: hitTargets, attackType: msg.type, element: player.element, facing: player.facing || 1 }, client.id);
    }
    return;
  }
  if (msg.type === 'chat') {
    const text = safeText(msg.text, 100);
    const nowChat = Date.now();
    if (nowChat - (client._lastChat || 0) < 600) return;
    client._lastChat = nowChat;
    if (text) broadcast({ type: 'chat', playerId: client.id, name: player.name, text, at: Date.now() });
  }
}
function consumeFrames(client, chunk) {
  client.buffer = Buffer.concat([client.buffer, chunk]);
  while (client.buffer.length >= 2) {
    const first = client.buffer[0], second = client.buffer[1];
    const opcode = first & 0x0f, masked = (second & 0x80) !== 0;
    let length = second & 0x7f, offset = 2;
    if (length === 126) { if (client.buffer.length < 4) return; length = client.buffer.readUInt16BE(2); offset = 4; }
    else if (length === 127) { if (client.buffer.length < 10) return; const big = client.buffer.readBigUInt64BE(2); if (big > 1024n * 1024n) return client.socket.destroy(); length = Number(big); offset = 10; }
    const maskBytes = masked ? 4 : 0;
    if (client.buffer.length < offset + maskBytes + length) return;
    let payload = client.buffer.subarray(offset + maskBytes, offset + maskBytes + length);
    if (masked) { const mask = client.buffer.subarray(offset, offset + 4); payload = Buffer.from(payload); for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i % 4]; }
    client.buffer = client.buffer.subarray(offset + maskBytes + length);
    if (opcode === 0x8) { sendFrame(client.socket, 0x8, payload); client.socket.end(); return; }
    if (opcode === 0x9) { sendFrame(client.socket, 0xA, payload); continue; }
    if (opcode === 0x1) handleMessage(client, payload.toString('utf8'));
  }
}

const server = http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent((req.url || '/').split('?')[0]); } catch { res.writeHead(400); return res.end('Bad request'); }
  const requested = urlPath === '/' ? '/index.html' : urlPath;
  if (requested !== '/index.html') { res.writeHead(404); return res.end('Not found'); }
  const filePath = path.normalize(path.join(ROOT, requested));
  if (!filePath.startsWith(ROOT + path.sep) && filePath !== ROOT) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(filePath, (err, content) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    const ext = path.extname(filePath).toLowerCase();
    const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.json':'application/json' };
    res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(content);
  });
});

server.on('upgrade', (req, socket) => {
  const key = req.headers['sec-websocket-key'];
  if (!key || req.headers.upgrade?.toLowerCase() !== 'websocket') { socket.destroy(); return; }
  const accept = crypto.createHash('sha1').update(key + GUID).digest('base64');
  socket.write('HTTP/1.1 101 Switching Protocols\r\n' +
    'Upgrade: websocket\r\nConnection: Upgrade\r\n' +
    `Sec-WebSocket-Accept: ${accept}\r\n\r\n`);
  const client = { id: crypto.randomBytes(5).toString('hex'), socket, buffer: Buffer.alloc(0), _lastAttack: 0, _lastSkill: 0, _lastPet: 0 };
  clients.set(client.id, client);
  socket.on('data', chunk => consumeFrames(client, chunk));
  socket.on('error', () => removeClient(client));
  socket.on('close', () => removeClient(client));
});

setInterval(() => {
  const now = Date.now();
  for (const mob of monsters) {
    if (!mob.alive && mob.respawnAt && now >= mob.respawnAt) {
      mob.hp = mob.maxHp; mob.alive = true; mob.respawnAt = 0;
      monsterContributors.delete(mob.id);
      broadcast({ type: 'monsterUpdate', monster: mob });
    }
  }
  if (players.size) broadcast({ type: 'players', players: [...players.values()].map(publicPlayer) });
}, 125);

server.listen(PORT, HOST, () => console.log(`Elemental Frontier running at http://localhost:${PORT}`));

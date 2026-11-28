const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' }, pingInterval: 25000, pingTimeout: 20000 });
const PORT = process.env.PORT || 3000;
const players = new Map();

app.use(express.static('public'));
app.get('/health', (_req, res) => res.json({ ok: true, players: players.size }));

function safeName(value) {
  return String(value || '莲友').replace(/[<>]/g, '').trim().slice(0, 12) || '莲友';
}
io.on('connection', socket => {
  socket.on('join-world', data => {
    const player = {
      id: socket.id, name: safeName(data?.name),
      x: Number(data?.x) || 0, y: Number(data?.y) || 0, z: Number(data?.z) || 5,
      yaw: Number(data?.yaw) || 0, color: [0x9bb8a6,0xb8a0c8,0xd0ad82,0x91b7c5,0xc28f9b][Math.floor(Math.random()*5)]
    };
    players.set(socket.id, player);
    socket.emit('world-state', { players: [...players.values()].filter(p => p.id !== socket.id), count: players.size });
    socket.broadcast.emit('player-joined', { ...player, count: players.size });
  });
  socket.on('player-move', data => {
    const p = players.get(socket.id); if (!p) return;
    for (const k of ['x','y','z','yaw']) {
      const n = Number(data?.[k]); if (Number.isFinite(n)) p[k] = Math.max(-1000, Math.min(1000, n));
    }
    socket.broadcast.emit('player-moved', { id: socket.id, x:p.x, y:p.y, z:p.z, yaw:p.yaw, pose:String(data?.pose||'idle').slice(0,12) });
  });
  socket.on('world-action', data => {
    const p = players.get(socket.id); if (!p) return;
    const allowed = new Set(['pray','kneel','incense','lamp','bell']);
    if (!allowed.has(data?.type)) return;
    socket.broadcast.emit('world-action', { id:socket.id, name:p.name, type:data.type, label:String(data.label||'进行了互动').slice(0,40) });
  });
  socket.on('chat-message', raw => {
    const p = players.get(socket.id); if (!p) return;
    const text = String(raw||'').replace(/[<>]/g,'').trim().slice(0,180);
    if (text) io.emit('chat-message', { id:socket.id, name:p.name, text, at:Date.now() });
  });
  socket.on('disconnect', () => {
    const p = players.get(socket.id); if (!p) return;
    players.delete(socket.id);
    io.emit('player-left', { id:socket.id, name:p.name, count:players.size });
  });
});
server.listen(PORT, '0.0.0.0', () => console.log(`Lotus Realm online at port ${PORT}`));

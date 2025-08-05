const express = require('express');
const http = require('http');
const socketIO = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIO(server);

app.use(express.static(__dirname + '/public'));

let players = {};

io.on('connection', socket => {
  console.log('New player connected: ' + socket.id);
  players[socket.id] = { x: 0, y: 0, z: 0 };

  socket.on('disconnect', () => {
    delete players[socket.id];
    io.emit('removePlayer', socket.id);
  });

  socket.on('move', data => {
    players[socket.id] = data;
    io.emit('updatePlayers', players);
  });
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});
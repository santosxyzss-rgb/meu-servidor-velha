const io = require('socket.io')(process.env.PORT || 3000, {
  cors: { origin: "*" }
});

io.on('connection', (socket) => {
  socket.on('join-room', (roomId) => {
    socket.join(roomId);
  });

  socket.on('make-move', (data) => {
    socket.to(data.roomId).emit('receive-move', data);
  });
});

console.log("Servidor pronto!");
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Escuchar conexiones de clientes
io.on('connection', (socket) => {
  console.log('👤 Cliente conectado:', socket.id);

  // Escuchar eventos del cliente
  socket.on('mensaje', (data) => {
    console.log('📩 Mensaje recibido:', data);

    // Responder al cliente o enviar a todos
    io.emit('mensaje', `Servidor recibió: ${data}`);
  });

  // Detectar desconexión
  socket.on('disconnect', () => {
    console.log('❌ Cliente desconectado:', socket.id);
  });
});

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

server.listen(3000, () => {
  console.log('🚀 Servidor corriendo en http://localhost:3000');
});

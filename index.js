const express = require('express');
const path = require('path');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const PORT = 3000;

const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(__dirname));

// Track online users globally
let activeUsersCount = 0;

io.on('connection', (socket) => {
    activeUsersCount++;
    
    // YOUR LIVE CONNECTION HYPE! ⚡
    console.log(`⚡ A user connected to the chat hub! ho my yesssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss... Total: ${activeUsersCount}`);
    
    io.emit('user count update', activeUsersCount);

    socket.on('chat message', (data) => {
        io.emit('chat message', data);
    });

    socket.on('disconnect', () => {
        activeUsersCount--;
        
        // YOUR DISCONNECT DRAMA! ❌
        console.log(`❌ A user left the hub.OH noooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo Total: ${activeUsersCount}`);
        
        io.emit('user count update', activeUsersCount);
    });
});

server.listen(PORT, () => {
    console.log(`Chat server active at http://localhost:${PORT}`);
});
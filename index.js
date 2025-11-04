const http = require("http");
const express = require('express');
const app = express();
const { Server } = require("socket.io")
const server = http.createServer(app);

const io = new Server(server);

// establish connection
io.on('connection', socket => {
    console.log("New user connected", socket.id);

    // join room
    socket.on("join_room", (roomName) => {
        socket.join(roomName);
        console.log(` user ${socket.id} joined room ${roomName}`);
        socket.emit("message", `You joined room ${roomName}`)
    })

    socket.on("user_message", ({ roomName, message }) => {
        console.log(`💬 Message from ${socket.id} in ${roomName}: ${message}`);
        // send only to that room
        socket.to(roomName).emit("message", message);
    })

    socket.on("disconnect", () => {
        console.log(`❌ User ${socket.id} disconnected`);
    })
});

app.use(express.static("public"));
app.get("/", (req, res) => {
    return res.sendFile("/public.index.html")
})

server.listen(9000, () => console.log(`Server started at Port:9000`))
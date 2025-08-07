//Import Packeges
const express = require("express");
const http = require("http")
const cors  = require("cors");
const { Server } = require("socket.io");
const { Socket } = require("dgram");

//Let's Create Express Application

const app = express(); //App is the instance of express function
app.use(cors());


const server = http.createServer(app);

const io = new Server(server,{
    cors: {
        origin:"http://localhost:5173",
        methods:["GET","POST"]
    }
})

io.on("connection", (socket)=>{
    console.log(`USER CONNECTED: ${socket.id}`);
//Join Room 
    socket.on("join_room", (roomName)=> {
        socket.join(roomName)
        console.log(`${socket.id} joined the room ${roomName}`);
    })


//leaston for message
    socket.on("send_message", ({msg , roomName}) => {
    socket.to(roomName).emit("receive_message", {msg, roomName});
        
    })

    socket.on("disconnect",()=>{
        console.log("Dev not run")
        console.log(`USER DISSCONNECTED: ${socket.id}`)
    })

})

server.listen(3000,() =>{
    console.log("Server Is Running~");
});
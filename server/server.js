
const io = require('socket.io')(3000 , {
   cors : {
     origin : ['http://localhost:5173'],
   },
})




io.on('connection', (socket) => {
    console.log(socket.id)
    socket.on('send-message', (message,room,socketid) => {

         if(room === ""){
            socket.broadcast.emit("receive-message", message,socketid)
         }
         else{
           
            socket.to(room).emit("receive-message", message,socketid)
         }
        
    })


    socket.on('join-room', (room,cb) => {
        socket.join(room)
        cb(`joind on room : ${room}`)
    })
})
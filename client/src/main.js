import { io } from "socket.io-client";
import "./chat.css";


const joinRoomButton = document.querySelector('#room-button');
const messageInput = document.querySelector('#message-input');
const roomInput = document.querySelector('#room-input');
const form = document.querySelector('form');

const socket = io('http://localhost:3000');

socket.on('connect', () => {
  displayOther(`You are connected: ${socket.id}`, false);
});

socket.on('receive-message', (message,sid) => {
  displayMessage(message,sid, false); // received → left
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const message = messageInput.value;
  const room = roomInput.value;
  const socketid = socket.id

  if (!message) return;

  socket.emit('send-message', message, room ,socketid);
  displayMessage(message, socketid,true); // sent → right
  messageInput.value = "";
});

joinRoomButton.addEventListener('click', () => {
  const room = roomInput.value;
  if (!room) return;

  socket.emit("join-room", room, (msg) => {
    displayOther(msg, true);
  });
});





function displayMessage(msg, did=null,isOwn = false) {
  const wrapper = document.createElement("div");
  wrapper.classList.add("message", isOwn ? "sent" : "received");

  const text = document.createElement("p");
  text.classList.add("msg-text");
  text.textContent = msg;


  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const date = now.toLocaleDateString();

  const stamp = document.createElement("span");
  stamp.classList.add("msg-time");
  stamp.textContent = `${date} ${time}`;

  const id = document.createElement('span');
  id.classList.add('msg-time');
  id.textContent = `id : ${did}`

  wrapper.append(text,stamp,id);
  document.getElementById("message-container").append(wrapper);

 
}

function displayOther (tmsg){
  
   const tdiv = document.createElement('div')
   tdiv.classList.add('other-text')
   tdiv.textContent = tmsg

   document.getElementById('message-container').append(tdiv)
}

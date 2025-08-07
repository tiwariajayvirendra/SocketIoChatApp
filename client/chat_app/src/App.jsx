import React, { useEffect, useState } from 'react'
import { io } from 'socket.io-client'

const socket = io.connect("http://localhost:3000");

const App = () => {

  const [input, setInput] = useState("");
  const [message, setMessages] = useState([]);
  const [roomName, setRoomName] = useState("");

   

//join room functon

const handleRoom = ()=>{
  if(roomName.trim() === "") return
  socket.emit("join_room", roomName)

}


  // send message function 
  const handelMessage = ()=>{
    if(input.trim() === "") return

    socket.emit("send_message",{msg: input , roomName : roomName});
    setInput("");
  }

  useEffect(()=>{
   //Liston

   socket.on("receive_message",(data)=>{  
    setMessages((prev) => [...prev, data.msg]);

   })

   return ()=> socket.off("receive_message")

}, []);

  return (
    <div>
      {/* //sen message Input */}

      <input type="text" placeholder='Enter your message' onChange={
        (e)=> setInput(e.target.value)} value={input} />
        
        <button onClick={handelMessage}>Send</button>
        <br/><br/>

    {/* JOin for room */}
        <input type="text" placeholder='Enter Room Name' 
        onChange={(e)=> setRoomName(e.target.value)} />
        <button onClick={handleRoom}>Join</button>

    
    {/* For displaying massages */}

        <div> {
          message.map((value, index)=> {
            return (<div key={index}>{value} </div> 

            )
          })
          }
          </div>
    </div>
  )
}

export default App
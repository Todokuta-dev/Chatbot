import { useState} from 'react'
import { Chatbot } from 'supersimpledev'
import './ChatInput.css'
import dayjs from 'dayjs'

export function ChatInput ({chatMessages,setchatMessages}) {
        const [firstInput, setfirstInput] = useState('')

        function saveInput(event) {
          setfirstInput(event.target.value)
        }

        function sendMessage() {
          const userTime = dayjs().format("h:mm A");
          const newChatMessages = [
              ...chatMessages,
              {
                message:firstInput,
                sender:"user",
                time: userTime,
                id:crypto.randomUUID()
              }
            ]
          setchatMessages(newChatMessages)
        

          const botTime = dayjs().format("h:mm A");
          const response = Chatbot.getResponse(firstInput)
            setchatMessages([
              ...newChatMessages,
              {
                message:response,
                sender:"robot",
                time:botTime,
                id:crypto.randomUUID()
              }
            ]
            )

          setfirstInput('')
        }
          function enterSend (event) {
            if (event.key === 'Enter') {
              sendMessage();
            }
            if (event.key === 'Escape') {
              setfirstInput('');
            }
            
        }

        
        return(
          <div className="chat-input-div">
            <input
            placeholder="Send a message to Chatbot"
            size="30"
            onChange= {saveInput}
            value= {firstInput}
            onKeyDown = {enterSend}
            className= "input-text"
            />
            <button
              onClick = {sendMessage}
              className = "send-button"
              > Send 
            </button>
          </div>
        );
      }

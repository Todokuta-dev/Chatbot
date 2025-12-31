import { useRef, useEffect } from "react";
import { ChatMessages } from "./ChatMessages";
import './ChatMessage.css'

function ChatMessage ({chatMessages}) {
        const chatMessagesRef = useRef(null)
        useEffect(()=>{
          const containerElem = chatMessagesRef.current;
          containerElem.scrollTop = containerElem.scrollHeight;
        }
          ,[chatMessages]
        );


        return(
          <div
            className="message-div"
            ref = {chatMessagesRef}
            >
            { chatMessages.map((chatMessage)=>{
                  return(
                    <ChatMessages
                      message={chatMessage.message}
                      sender={chatMessage.sender}
                      time = {chatMessage.time}
                      key={chatMessage.id}
                    />
                  )
                  })
                }
          </div>
        )
      }

      export default ChatMessage;

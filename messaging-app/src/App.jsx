import { useEffect, useState} from 'react'
import { ChatInput } from './components/ChatInput'
import ChatMessage from './components/ChatMessage'
import './App.css'
import { Chatbot } from 'supersimpledev'
import dayjs from 'dayjs'

function App () {
        const [chatMessages, setchatMessages] = useState( [
        ])
        useEffect(()=> {
          Chatbot.addResponses(
            {
              "hi":"Hi, how are you doing today?",
              "how far":"i dey my boss",
              "what are you":"I am your simple Chatbot ",
              "okay":"Okay, my boss. do you want anything else",
              "yoo":"Yo my nigga, whats up?",
              "what time is it ":`it is ${dayjs().format("h:mm A")}`
            }
          ) },
        []
      );
        //const [chatMessages, setchatMessages] = array
        //const chatMessages = array[0]
        //const setchatMessages = array[1]
        return(
          <div className="app-div">
            <ChatMessage
              chatMessages  = {chatMessages}
            />
            <ChatInput
              chatMessages = {chatMessages}
              setchatMessages = {setchatMessages}
            />
          </div>
        )
      }
    


export default App

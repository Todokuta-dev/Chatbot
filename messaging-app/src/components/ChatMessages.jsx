import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/mypic.png';
import './ChatMessages.css'

export function ChatMessages (props) {
        //const message = props.message;
        //const sender = props.sender
        const {message,sender,time} = props 

        /* if(sender === 'robot') {
          return(
            <div>
              <img src="robot.png" width="50"/>
              {message}
            </div>
          )
        };*/

        return(
            <div className = {sender === "robot" ? "robot-message" : "user-message"}>
            {sender==='robot' && <img className="profile-img" src={RobotProfileImage} width="50"/>}
            <div className="message-text">
            {message}
            <div className="message-time">
              {time}
            </div>
            </div>
            {sender==='user' && <img className="profile-img" src={UserProfileImage} width="50"/>}
          </div>
        );
      }
import React, { useContext } from "react";
import { MdVideoCameraFront } from "react-icons/md";
import { IoIosPersonAdd } from "react-icons/io";
import { MdOutlineMoreHoriz } from "react-icons/md";
import "./chat.css";
import Messages from "../Messages/Messages";
import Input from "../Input/Input";
import { ChatContext } from "../../Context/ChatContext";

const Chat = () => {
  const { data } = useContext(ChatContext);

  return (
    <div className="chat">
      <div className="chat-info">
        <span>{data.user?.displayName}</span>
        <div className="chat-icon">
          <MdVideoCameraFront />
          <IoIosPersonAdd />
          <MdOutlineMoreHoriz />
        </div>
      </div>
      <Messages />
      <Input />
    </div>
  );
};

export default Chat;

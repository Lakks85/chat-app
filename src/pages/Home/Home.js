import React from "react";
import Register from "../Register/Register";
import Login from "../Login/Login";
import Sidebar from "../../Components/Sidebar/Sidebar";
import Chat from "../../Components/Chat/Chat";
import "./home.css";

const Home = () => {
  return (
    <div className="home">
      <div className="h-container">
        <Sidebar />
        <Chat />
      </div>
    </div>
  );
};

export default Home;

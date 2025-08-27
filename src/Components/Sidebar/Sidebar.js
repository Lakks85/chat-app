import React from "react";
import Navbar from "../Navbar/Navbar";
import Chats from "../Chats/Chats";
import "./sidebar.css";
import Search from "../Search/Search";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <Navbar />
      <Search />
      <Chats />
    </div>
  );
};

export default Sidebar;

import React from "react";
import SidebarS from "./SidebarS";
import { Outlet } from "react-router-dom";

const StudentLayout = () => {
  return (
    <div className="layout">
      <SidebarS />
      <div className="content">
        <Outlet />
      </div>
    </div>
  );
};

export default StudentLayout;

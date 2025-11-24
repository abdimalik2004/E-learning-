import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="w-64 bg-blue-600 text-white p-6 space-y-4">
      <h2 className="text-xl font-bold">Student Panel</h2>
      <nav className="flex flex-col gap-2">
        <Link to="dashboard" className="hover:bg-blue-500 p-2 rounded">
          Dashboard
        </Link>
        <Link to="my-courses" className="hover:bg-blue-500 p-2 rounded">
          My Courses
        </Link>
        <Link to="exams" className="hover:bg-blue-500 p-2 rounded">
          Exams
        </Link>
        <Link to="profile" className="hover:bg-blue-500 p-2 rounded">
          Profile
        </Link>
      </nav>
    </aside>
  );
}

export default Sidebar;

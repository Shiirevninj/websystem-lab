import React, { useState, useEffect } from "react";
import { Bell, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom"; // <-- нэмнэ
import "../styles/MainLayout.css";

const MainLayout = ({ children, currentPage, onNavigate }) => {
  const [role, setRole] = useState("student");
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const navigate = useNavigate(); // <-- нэмнэ

  const toggleRoleDropdown = () => setRoleDropdownOpen(!roleDropdownOpen);

  const selectRole = (newRole) => {
    setRole(newRole);
    setRoleDropdownOpen(false);

    if (newRole === "teacher") {
      navigate("/team2/teacher");
    } else {
      navigate("/team2");
    }
  };

  const menuItems = [];

  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="header-left">
          <div className="header-logo">
            <div className="logo-icon">
              <svg
                className="size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 22 21"
              >
                <path
                  d="M11.3604 0.400024C17.0229 0.400024 21.6137 5.01982 21.6137 10.7168C21.6137 16.4139 17.0229 21.0337 11.3604 21.0337C5.6979 21.0337 1.10706 16.4139 1.10706 10.7168C1.10706 5.01982 5.6979 0.400024 11.3604 0.400024ZM5.43373 10.7168C5.43373 13.8668 7.98706 16.4382 11.1137 16.4382C14.2404 16.4382 16.7937 13.8668 16.7937 10.7168C16.7937 7.56685 14.2404 4.99541 11.1137 4.99541C7.98706 4.99541 5.43373 7.56685 5.43373 10.7168Z"
                  fill="#FF4B00"
                />
              </svg>
            </div>
            <span className="logo-text">ASSIGNMENT</span>
          </div>
        </div>
        <div className="relative inline-block text-left">
          <button
            type="button"
            className="inline-flex justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
            onClick={toggleRoleDropdown}
          >
            {role === "student" ? "Student" : "Teacher"}
            <ChevronDown
              className="ml-2 -mr-1 h-5 w-5 text-gray-500"
              aria-hidden="true"
            />
          </button>

          {roleDropdownOpen && (
            <div className="origin-top-right absolute right-0 mt-2 w-40 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
              <div className="py-1">
                <button
                  className={`${
                    role === "student"
                      ? "bg-orange-100 text-orange-800"
                      : "text-gray-700"
                  } block w-full text-left px-4 py-2 text-sm hover:bg-orange-100 hover:text-orange-800`}
                  onClick={() => selectRole("student")}
                >
                  Student
                </button>
                <button
                  className={`${
                    role === "teacher"
                      ? "bg-orange-100 text-orange-800"
                      : "text-gray-700"
                  } block w-full text-left px-4 py-2 text-sm hover:bg-orange-100 hover:text-orange-800`}
                  onClick={() => selectRole("teacher")}
                >
                  Teacher
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      <div className="main-content">
        <div className="page-content">{children}</div>
      </div>
    </div>
  );
};

export default MainLayout;

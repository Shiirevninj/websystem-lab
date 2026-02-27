import React, { useState } from "react";
import { toast } from "sonner@2.0.3";
import { Upload } from "lucide-react";
import SubmittedAssignmentView from "./SubmittedAssignmentView";
import AssignmentChat from "./AssignmentChat";
import { currentTeacher } from "../data/teacherData";

const AssignmentDetail = ({ assignment, onBack }) => {
  const [activeTab, setActiveTab] = useState("upload");
  const [dragActive, setDragActive] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [youtubeInput, setYoutubeInput] = useState("");
  const [textSubmission, setTextSubmission] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionData, setSubmissionData] = useState(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files) => {
    setSelectedFiles(Array.from(files));
  };

  const handleSubmit = () => {
    if (activeTab === "upload") {
      if (selectedFiles.length > 0) {
        const newSubmissionData = {
          type: selectedFiles.length > 1 ? "mixed" : "file",
          files: selectedFiles,
          fileName: selectedFiles[0].name,
          submittedDate: new Date().toISOString(),
          fileSize: `${(
            selectedFiles.reduce((total, file) => total + file.size, 0) /
            1024 /
            1024
          ).toFixed(2)}MB`,
          status: "complete",
          performanceStatus: "Submission completed",
          lateSubmission: false,
        };
        setSubmissionData(newSubmissionData);
        setIsSubmitted(true);
        toast.success(
          `Successfully submitted ${selectedFiles.length} file(s)!`,
          {
            description: selectedFiles.map((f) => f.name).join(", "),
          }
        );
      } else {
        toast.error("Please select files to upload");
      }
    } else if (activeTab === "youtube") {
      if (youtubeInput.trim()) {
        const newSubmissionData = {
          type: "youtube",
          videoUrl: youtubeInput,
          submittedDate: new Date().toISOString(),
          status: "complete",
          performanceStatus: "Submission completed",
          lateSubmission: false,
        };
        setSubmissionData(newSubmissionData);
        setIsSubmitted(true);
        toast.success("YouTube video submitted successfully!", {
          description: "Your video has been added to the assignment",
        });
      } else {
        toast.error("Please enter a YouTube URL or embed code");
      }
    } else if (activeTab === "text") {
      if (textSubmission.trim()) {
        const newSubmissionData = {
          type: "text",
          content: textSubmission,
          submittedDate: new Date().toISOString(),
          status: "complete",
          performanceStatus: "Submission completed",
          lateSubmission: false,
        };
        setSubmissionData(newSubmissionData);
        setIsSubmitted(true);
        toast.success("Text submission successful!", {
          description: `Submitted ${textSubmission.length} characters`,
        });
      } else {
        toast.error("Please enter your submission text");
      }
    }
  };

  // Format date to match the design
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${year}-${month}-${day} ${hours}:${minutes}AM`;
  };

  // Calculate release date (7 days before due date as example)
  const calculateReleaseDate = (dueDate) => {
    const date = new Date(dueDate);
    date.setDate(date.getDate() - 7);
    return formatDate(date);
  };

  // Get assignment description based on course
  const getAssignmentDescription = () => {
    if (assignment?.course === "Web system and Technology") {
      return {
        intro:
          "In this lab, you will create a basic web application with the following features:",
        requirements: [
          "1. User Registration: Users can create an account by providing a username, email, and password.",
          "2. User Login: Registered users can log in using their username and password.",
          "3. Session Management: The system keeps the user logged in during the session.",
          "4. Basic Web Pages: Implement a home page, registration page, and login page using HTML, CSS, and optionally JavaScript.",
        ],
      };
    }
    return {
      intro: "Complete the following requirements for this assignment:",
      requirements: [],
    };
  };

  const description = getAssignmentDescription();

  // If submitted, show the submitted view
  if (isSubmitted && submissionData) {
    return (
      <SubmittedAssignmentView
        assignment={assignment}
        submissionData={submissionData}
        onBack={onBack}
      />
    );
  }

  // Main view
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        minHeight: "100vh",
        padding: "32px 48px",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* Assignment Header */}
      <div style={{ marginBottom: "32px" }}>
        <h1
          style={{
            color: "#1a1a1a",
            fontSize: "28px",
            fontWeight: "600",
            margin: "0 0 8px 0",
            lineHeight: "1.2",
          }}
        >
          {assignment?.title || "F.ITM301 Laboratory 1"}
        </h1>

        <p
          style={{
            color: "#6b7280",
            fontSize: "15px",
            margin: "0 0 28px 0",
            fontWeight: "400",
          }}
        >
          Upload your assignment
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            maxWidth: "680px",
            marginBottom: "28px",
          }}
        >
          <div>
            <p
              style={{
                color: "#6b7280",
                fontSize: "13px",
                margin: "0 0 4px 0",
                fontWeight: "400",
              }}
            >
              Release date:
            </p>
            <p
              style={{
                color: "#1a1a1a",
                fontSize: "14px",
                margin: 0,
                fontWeight: "500",
              }}
            >
              {assignment?.dueDate
                ? calculateReleaseDate(assignment.dueDate)
                : "2025-09-19 09:00AM"}
            </p>
          </div>
          <div>
            <p
              style={{
                color: "#6b7280",
                fontSize: "13px",
                margin: "0 0 4px 0",
                fontWeight: "400",
              }}
            >
              Due date:
            </p>
            <p
              style={{
                color: "#dc2626",
                fontSize: "14px",
                margin: 0,
                fontWeight: "500",
              }}
            >
              {assignment?.dueDate
                ? formatDate(assignment.dueDate)
                : "2025-09-26 09:00AM"}
            </p>
          </div>
        </div>
      </div>

      {/* Assignment Description */}
      <div
        style={{
          border: "1px solid #e5e7eb",
          borderRadius: "8px",
          padding: "24px 28px",
          maxWidth: "680px",
          marginBottom: "40px",
          backgroundColor: "#ffffff",
        }}
      >
        <p
          style={{
            color: "#4b5563",
            fontSize: "14px",
            margin: "0 0 16px 0",
            lineHeight: "1.6",
            fontWeight: "400",
          }}
        >
          {description.intro}
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {description.requirements.map((req, index) => (
            <p
              key={index}
              style={{
                color: "#4b5563",
                fontSize: "13px",
                lineHeight: "1.6",
                margin: 0,
                fontWeight: "400",
              }}
            >
              {req}
            </p>
          ))}
        </div>
      </div>

      {/* Submit Assignment Section */}
      <div style={{ maxWidth: "680px" }}>
        <h2
          style={{
            color: "#374151",
            fontSize: "16px",
            fontWeight: "600",
            margin: "0 0 20px 0",
          }}
        >
          Submit Assignment
        </h2>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            backgroundColor: "#f3f4f6",
            borderRadius: "8px",
            marginBottom: "24px",
            overflow: "hidden",
          }}
        >
          <button
            onClick={() => setActiveTab("upload")}
            style={{
              flex: 1,
              padding: "12px 20px",
              border: "none",
              background:
                activeTab === "upload"
                  ? "linear-gradient(to bottom, #ffffff, #f9fafb)"
                  : "#f3f4f6",
              color: activeTab === "upload" ? "#1f2937" : "#6b7280",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: "500",
              transition: "all 0.15s ease",
              borderRight: "1px solid #e5e7eb",
              fontFamily: "inherit",
              boxShadow:
                activeTab === "upload" ? "inset 0 -2px 0 #e5e7eb" : "none",
            }}
          >
            Upload Files
          </button>
          <button
            onClick={() => setActiveTab("youtube")}
            style={{
              flex: 1,
              padding: "12px 20px",
              border: "none",
              background:
                activeTab === "youtube"
                  ? "linear-gradient(to bottom, #ffffff, #f9fafb)"
                  : "#f3f4f6",
              color: activeTab === "youtube" ? "#1f2937" : "#6b7280",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: "500",
              transition: "all 0.15s ease",
              borderRight: "1px solid #e5e7eb",
              fontFamily: "inherit",
              boxShadow:
                activeTab === "youtube" ? "inset 0 -2px 0 #e5e7eb" : "none",
            }}
          >
            YouTube Video
          </button>
          <button
            onClick={() => setActiveTab("text")}
            style={{
              flex: 1,
              padding: "12px 20px",
              border: "none",
              background:
                activeTab === "text"
                  ? "linear-gradient(to bottom, #ffffff, #f9fafb)"
                  : "#f3f4f6",
              color: activeTab === "text" ? "#1f2937" : "#6b7280",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: "500",
              transition: "all 0.15s ease",
              fontFamily: "inherit",
              boxShadow:
                activeTab === "text" ? "inset 0 -2px 0 #e5e7eb" : "none",
            }}
          >
            Text Submission
          </button>
        </div>

        {/* Upload Files Tab */}
        {activeTab === "upload" && (
          <div
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              backgroundColor: "#ffffff",
              padding: "48px 40px",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                borderRadius: "8px",
                padding: "48px 40px",
                textAlign: "center",
                backgroundColor: dragActive ? "#fef3f0" : "transparent",
                transition: "all 0.2s ease",
              }}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <Upload
                  size={40}
                  strokeWidth={1.5}
                  style={{
                    color: "#9ca3af",
                    marginBottom: "20px",
                  }}
                />

                <p
                  style={{
                    color: "#4b5563",
                    fontSize: "14px",
                    margin: "0 0 16px 0",
                    fontWeight: "400",
                  }}
                >
                  Drag and drop your files here, or
                </p>

                <input
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  style={{ display: "none" }}
                  id="file-upload"
                  accept=".pdf,.doc,.docx,.txt,.jpg,.png,.zip"
                />
                <label
                  htmlFor="file-upload"
                  style={{
                    color: "#1f2937",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: "500",
                    textDecoration: "underline",
                    fontFamily: "inherit",
                    backgroundColor: "transparent",
                    border: "none",
                    padding: 0,
                    marginBottom: "20px",
                  }}
                >
                  Choose Files
                </label>

                <p
                  style={{
                    color: "#9ca3af",
                    fontSize: "12px",
                    margin: 0,
                    fontWeight: "400",
                  }}
                >
                  Supported formats: PDF, DOC, DOCX, TXT, JPG, PNG, ZIP (Max
                  10MB)
                </p>

                {selectedFiles.length > 0 && (
                  <div
                    style={{
                      marginTop: "28px",
                      textAlign: "left",
                      width: "100%",
                      maxWidth: "500px",
                    }}
                  >
                    <p
                      style={{
                        color: "#374151",
                        fontSize: "14px",
                        fontWeight: "500",
                        margin: "0 0 10px 0",
                      }}
                    >
                      Selected files:
                    </p>
                    <ul
                      style={{
                        listStyle: "none",
                        padding: 0,
                        margin: 0,
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                      }}
                    >
                      {selectedFiles.map((file, index) => (
                        <li
                          key={index}
                          style={{
                            color: "#6b7280",
                            fontSize: "13px",
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                          }}
                        >
                          <span style={{ color: "#9ca3af" }}>•</span>
                          {file.name}{" "}
                          <span style={{ color: "#9ca3af" }}>
                            ({(file.size / 1024).toFixed(2)} KB)
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* YouTube Video Tab */}
        {activeTab === "youtube" && (
          <div
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              backgroundColor: "#ffffff",
              padding: "40px",
              marginBottom: "20px",
            }}
          >
            <h3
              style={{
                color: "#374151",
                fontSize: "15px",
                fontWeight: "500",
                margin: "0 0 20px 0",
              }}
            >
              YouTube Video Embed Code
            </h3>

            <div
              style={{
                backgroundColor: "#f9fafb",
                borderRadius: "6px",
                padding: "16px 18px",
                marginBottom: "20px",
                border: "1px solid #e5e7eb",
              }}
            >
              <p
                style={{
                  color: "#6b7280",
                  fontSize: "12px",
                  lineHeight: "1.6",
                  margin: "0 0 8px 0",
                  fontFamily: "monospace",
                }}
              >
                Paste your YouTube embed code here, e.g.:
                <br />
                <span style={{ fontSize: "11px" }}>
                  {"<"}iframe width="560" height="315"
                  src="https://www.youtube.com/embed/VIDEO_ID"{">"} {"<"}/iframe
                  {">"}
                </span>
              </p>

              <p
                style={{
                  color: "#6b7280",
                  fontSize: "12px",
                  margin: 0,
                }}
              >
                Or just paste the YouTube URL
              </p>
            </div>

            <p
              style={{
                color: "#6b7280",
                fontSize: "13px",
                margin: "0 0 16px 0",
              }}
            >
              You can paste either a YouTube embed code (iframe) or a regular
              YouTube URL
            </p>

            <textarea
              rows={5}
              value={youtubeInput}
              onChange={(e) => setYoutubeInput(e.target.value)}
              placeholder="Paste YouTube URL or embed code here..."
              style={{
                width: "100%",
                border: "1px solid #d1d5db",
                borderRadius: "6px",
                padding: "12px 14px",
                fontSize: "13px",
                fontFamily: "inherit",
                resize: "vertical",
                outline: "none",
                transition: "border-color 0.15s ease",
                color: "#374151",
                backgroundColor: "#ffffff",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#ff5722")}
              onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
            />
          </div>
        )}

        {/* Text Submission Tab */}
        {activeTab === "text" && (
          <div
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              backgroundColor: "#ffffff",
              padding: "40px",
              marginBottom: "20px",
            }}
          >
            <h3
              style={{
                color: "#374151",
                fontSize: "15px",
                fontWeight: "500",
                margin: "0 0 20px 0",
              }}
            >
              Text Submission
            </h3>

            <div
              style={{
                backgroundColor: "#fafafa",
                borderRadius: "6px",
                padding: "14px 16px",
                border: "1px solid #e5e7eb",
              }}
            >
              <textarea
                rows={10}
                value={textSubmission}
                onChange={(e) => setTextSubmission(e.target.value)}
                placeholder="Enter your assignment text here..."
                style={{
                  width: "100%",
                  backgroundColor: "transparent",
                  border: "none",
                  color: "#374151",
                  fontSize: "13px",
                  fontFamily: "inherit",
                  resize: "vertical",
                  outline: "none",
                  lineHeight: "1.6",
                }}
              />
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: "20px",
          }}
        >
          <button
            onClick={handleSubmit}
            style={{
              backgroundColor: "#ff5722",
              color: "#ffffff",
              border: "none",
              borderRadius: "6px",
              padding: "10px 32px",
              fontSize: "14px",
              fontWeight: "500",
              cursor: "pointer",
              transition: "background-color 0.15s ease",
              boxShadow: "0 1px 3px rgba(255, 87, 34, 0.3)",
              fontFamily: "inherit",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#e64a19")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#ff5722")}
          >
            Submit Assignment
          </button>
        </div>
      </div>

      {/* Assignment Chat */}
      <div
        style={{
          maxWidth: "680px",
          marginTop: "48px",
        }}
      >
        <h2
          style={{
            color: "#374151",
            fontSize: "16px",
            fontWeight: "600",
            margin: "0 0 20px 0",
          }}
        >
          Багштай харилцах
        </h2>
        <AssignmentChat
          assignment={assignment}
          teacherName={currentTeacher.name}
        />
      </div>
    </div>
  );
};

export default AssignmentDetail;

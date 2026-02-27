import React, { useState, useEffect } from "react";
import { ChevronLeft, Upload, X } from "lucide-react";
import {
  updateSubmission,
  fileToBase64,
  setAuthUser,
  getMe,
  TEST_USERS,
  parseContent,
} from "../utils/api";
import "../styles/SubmissionCreate.css";

const SubmissionEdit = ({
  assignment,
  existingSubmission,
  onBack,
  onSaveSuccess,
}) => {
  const [activeTab, setActiveTab] = useState("upload");
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [youtubeInput, setYoutubeInput] = useState("");
  const [submittedVideos, setSubmittedVideos] = useState([]);
  const [textSubmission, setTextSubmission] = useState("");
  const [dragActive, setDragActive] = useState(false);
  // Notification state
  const [notification, setNotification] = useState({ message: "", type: "" });
  const [saving, setSaving] = useState(false);
  const [role, setRole] = useState("");

  // Auth setup
  useEffect(() => {
    const initAuth = async () => {
      // Hardcode student for demo; change for role test
      const selectedUser = TEST_USERS.find((u) => u.role === "schoolstudent");
      setAuthUser(selectedUser);
      try {
        const userInfo = await getMe();
        setRole(userInfo.role);
      } catch (err) {
        console.error("Auth error:", err);
      }
    };
    initAuth();
  }, []);

  // Parse existing submission
  useEffect(() => {
    if (existingSubmission?.content) {
      const parsed = parseContent(existingSubmission.content);
      setTextSubmission(parsed.text || "");
      setSubmittedVideos(parsed.videos || []);
      // For files, assume parsed.files are {name, base64, size}; if File objects, adjust
      setSelectedFiles(parsed.files || []);
      // Set tab based on type
      if (parsed.type === "text") setActiveTab("text");
      else if (parsed.type === "youtube" || parsed.videos?.length)
        setActiveTab("youtube");
      else setActiveTab("upload");
    }
  }, [existingSubmission]);

  // Show notification function
  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => setNotification({ message: "", type: "" }), 3000);
  };

  function extractYouTubeId(input) {
    if (!input) return null;
    const embedMatch = input.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]+)/);
    if (embedMatch) return embedMatch[1];
    const urlMatch = input.match(
      /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/
    );
    if (urlMatch) return urlMatch[1];
    const shortMatch = input.match(/^([a-zA-Z0-9_-]{11})$/);
    if (shortMatch) return shortMatch[1];
    return null;
  }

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
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files) => {
    const newFiles = Array.from(files);
    setSelectedFiles([...selectedFiles, ...newFiles]);
    showNotification(`${newFiles.length} файл нэмэгдлээ`, "success");
  };

  const handleRemoveFile = (index) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(newFiles);
    showNotification("Файл устгагдлаа", "success");
  };

  const handleAddVideo = () => {
    if (youtubeInput.trim()) {
      const videoId = extractYouTubeId(youtubeInput);
      if (videoId) {
        setSubmittedVideos([
          ...submittedVideos,
          {
            id: videoId,
            url: youtubeInput,
            addedAt: new Date(),
          },
        ]);
        showNotification("Видео нэмэгдлээ!", "success");
        setYoutubeInput("");
      } else {
        showNotification("Буруу YouTube холбоос эсвэл embed код", "error");
      }
    } else {
      showNotification("YouTube холбоос эсвэл embed код оруулна уу", "error");
    }
  };

  const handleRemoveVideo = (index) => {
    const newVideos = submittedVideos.filter((_, i) => i !== index);
    setSubmittedVideos(newVideos);
    showNotification("Видео устгагдлаа", "success");
  };

  const handleSave = async () => {
    if (saving) return;
    setSaving(true);
    try {
      const hasFiles = selectedFiles.length > 0;
      const hasVideos = submittedVideos.length > 0;
      const hasText = textSubmission.trim().length > 0;

      if (!hasFiles && !hasVideos && !hasText) {
        throw new Error("Даалгавар засахын тулд контент нэмнэ үү");
      }

      // Convert new files to base64 (assume selectedFiles may have File objects)
      let filesData = [];
      if (hasFiles) {
        const base64Promises = selectedFiles
          .filter((f) => f instanceof File) // Only new files
          .map(fileToBase64);
        const base64Results = await Promise.all(base64Promises);
        filesData = selectedFiles.map((file, i) => {
          if (file instanceof File) {
            return {
              name: file.name,
              base64: base64Results.shift(),
              size: `${(file.size / 1024).toFixed(2)} KB`,
            };
          }
          return file; // Existing with base64
        });
      }

      const updatedData = {
        type: hasFiles || hasVideos ? "mixed" : hasText ? "text" : "youtube",
        text: textSubmission,
        videos: submittedVideos,
        files: filesData,
      };

      const content = JSON.stringify(updatedData);

      const userInfo = await getMe();
      const result = await updateSubmission(
        existingSubmission.id,
        content,
        existingSubmission.lesson_id || lessonId, // Assume from props or existing
        userInfo.id
      );

      let message = "Даалгавар амжилттай засагдлаа!";
      const parts = [];
      if (hasFiles) parts.push(`${selectedFiles.length} файл`);
      if (hasVideos) parts.push(`${submittedVideos.length} видео`);
      if (hasText) parts.push("текст");
      if (parts.length > 0) {
        message += ` (${parts.join(", ")})`;
      }

      showNotification(message, "success");
      onSaveSuccess?.({ ...existingSubmission, content, ...updatedData });
    } catch (err) {
      showNotification(err.message || "Хадгалахад алдаа гарлаа", "error");
    }
    setSaving(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${year}-${month}-${day} ${hours}:${minutes}AM`;
  };

  const calculateReleaseDate = (dueDate) => {
    const date = new Date(dueDate);
    date.setDate(date.getDate() - 7);
    return formatDate(date);
  };

  return (
    <>
      {/* Notification UI */}
      {notification.message && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            backgroundColor:
              notification.type === "success" ? "#10b981" : "#ef4444",
            color: "#ffffff",
            padding: "12px 16px",
            borderRadius: "6px",
            fontSize: "14px",
            fontWeight: "500",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
            zIndex: 1000,
            maxWidth: "300px",
            wordWrap: "break-word",
            animation: "slideIn 0.3s ease-out",
          }}
        >
          {notification.message}
        </div>
      )}

      <div
        style={{
          backgroundColor: "#ffffff",
          minHeight: "100vh",
          padding: "32px 48px",
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        {/* Back Button */}
        <button
          onClick={onBack}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            backgroundColor: "transparent",
            border: "none",
            color: "#6b7280",
            fontSize: "14px",
            cursor: "pointer",
            padding: "8px 0",
            marginBottom: "24px",
            fontFamily: "inherit",
          }}
        >
          <ChevronLeft size={16} />
          <span>Буцах</span>
        </button>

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
            Даалгавар засах - Файл нэмэх, устгах, өөрчлөх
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

        {/* Current Submission Info */}
        {existingSubmission && (
          <div
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              padding: "20px 24px",
              maxWidth: "680px",
              marginBottom: "32px",
              backgroundColor: "#f9fafb",
            }}
          >
            <h3
              style={{
                color: "#374151",
                fontSize: "14px",
                fontWeight: "600",
                margin: "0 0 12px 0",
              }}
            >
              Одоогийн илгээсэн:
            </h3>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              {existingSubmission.files &&
                existingSubmission.files.length > 0 && (
                  <span
                    style={{
                      color: "#6b7280",
                      fontSize: "13px",
                      backgroundColor: "#ffffff",
                      padding: "6px 12px",
                      borderRadius: "6px",
                      border: "1px solid #e5e7eb",
                    }}
                  >
                    📎 {existingSubmission.files.length} файл
                  </span>
                )}
              {existingSubmission.videos &&
                existingSubmission.videos.length > 0 && (
                  <span
                    style={{
                      color: "#6b7280",
                      fontSize: "13px",
                      backgroundColor: "#ffffff",
                      padding: "6px 12px",
                      borderRadius: "6px",
                      border: "1px solid #e5e7eb",
                    }}
                  >
                    🎥 {existingSubmission.videos.length} видео
                  </span>
                )}
              {existingSubmission.type === "youtube" &&
                existingSubmission.videoUrl && (
                  <span
                    style={{
                      color: "#6b7280",
                      fontSize: "13px",
                      backgroundColor: "#ffffff",
                      padding: "6px 12px",
                      borderRadius: "6px",
                      border: "1px solid #e5e7eb",
                    }}
                  >
                    🎥 1 видео
                  </span>
                )}
              {(existingSubmission.text || existingSubmission.content) && (
                <span
                  style={{
                    color: "#6b7280",
                    fontSize: "13px",
                    backgroundColor: "#ffffff",
                    padding: "6px 12px",
                    borderRadius: "6px",
                    border: "1px solid #e5e7eb",
                  }}
                >
                  📝 Текст (
                  {
                    (existingSubmission.text || existingSubmission.content)
                      .length
                  }{" "}
                  тэмдэгт)
                </span>
              )}
            </div>
          </div>
        )}

        {/* Edit Assignment Section */}
        <div style={{ maxWidth: "680px" }}>
          <h2
            style={{
              color: "#374151",
              fontSize: "16px",
              fontWeight: "600",
              margin: "0 0 20px 0",
            }}
          >
            Даалгавар засах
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
              Файл ({selectedFiles.length})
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
              YouTube ({submittedVideos.length})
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
              Текст
            </button>
          </div>

          {/* Upload Files Tab */}
          {activeTab === "upload" && (
            <div
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                backgroundColor: "#ffffff",
                padding: "40px",
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  borderRadius: "8px",
                  padding: "40px",
                  textAlign: "center",
                  backgroundColor: dragActive ? "#fef3f0" : "transparent",
                  border: dragActive
                    ? "2px dashed #ff5722"
                    : "2px dashed #e5e7eb",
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
                    Файл нэмэх - чирж оруулах эсвэл
                  </p>

                  <input
                    type="file"
                    multiple
                    onChange={handleFileChange}
                    style={{ display: "none" }}
                    id="file-upload-edit"
                    accept=".pdf,.doc,.docx,.txt,.jpg,.png,.zip"
                  />
                  <label
                    htmlFor="file-upload-edit"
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
                    Файл сонгох
                  </label>

                  <p
                    style={{
                      color: "#9ca3af",
                      fontSize: "12px",
                      margin: 0,
                      fontWeight: "400",
                    }}
                  >
                    Дэмжигдсэн форматууд: PDF, DOC, DOCX, TXT, JPG, PNG, ZIP
                  </p>
                </div>
              </div>

              {selectedFiles.length > 0 && (
                <div
                  style={{
                    marginTop: "28px",
                  }}
                >
                  <p
                    style={{
                      color: "#374151",
                      fontSize: "14px",
                      fontWeight: "500",
                      margin: "0 0 12px 0",
                    }}
                  >
                    Файлууд ({selectedFiles.length}):
                  </p>
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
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
                          justifyContent: "space-between",
                          padding: "10px 14px",
                          backgroundColor: "#f9fafb",
                          borderRadius: "6px",
                          border: "1px solid #e5e7eb",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          <span style={{ color: "#9ca3af" }}>📎</span>
                          <span>{file.name}</span>
                          <span style={{ color: "#9ca3af" }}>
                            (
                            {typeof file.size === "number"
                              ? (file.size / 1024).toFixed(2)
                              : file.size}{" "}
                            KB)
                          </span>
                        </div>
                        <button
                          onClick={() => handleRemoveFile(index)}
                          style={{
                            backgroundColor: "transparent",
                            border: "none",
                            color: "#dc2626",
                            cursor: "pointer",
                            padding: "4px",
                            display: "flex",
                            alignItems: "center",
                          }}
                          title="Файл устгах"
                        >
                          <X size={16} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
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
                YouTube Видео нэмэх/устгах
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
                  YouTube холбоос эсвэл embed код оруулна уу:
                  <br />
                  <span style={{ fontSize: "11px" }}>
                    {"<"}iframe src="https://www.youtube.com/embed/VIDEO_ID"
                    {">"} {"<"}/iframe{">"}
                  </span>
                </p>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <textarea
                  rows={4}
                  value={youtubeInput}
                  onChange={(e) => setYoutubeInput(e.target.value)}
                  placeholder="YouTube URL эсвэл embed код оруулна уу..."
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
                    marginBottom: "12px",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#ff5722")}
                  onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
                />

                <button
                  onClick={handleAddVideo}
                  style={{
                    backgroundColor: "#ff5722",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "6px",
                    padding: "8px 20px",
                    fontSize: "13px",
                    fontWeight: "500",
                    cursor: "pointer",
                    transition: "background-color 0.15s ease",
                    fontFamily: "inherit",
                  }}
                  onMouseEnter={(e) =>
                    (e.target.style.backgroundColor = "#e64a19")
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.backgroundColor = "#ff5722")
                  }
                >
                  Видео нэмэх
                </button>
              </div>

              {submittedVideos.length > 0 && (
                <div style={{ marginTop: "28px" }}>
                  <p
                    style={{
                      color: "#374151",
                      fontSize: "14px",
                      fontWeight: "500",
                      margin: "0 0 12px 0",
                    }}
                  >
                    Видеонууд ({submittedVideos.length}):
                  </p>
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}
                  >
                    {submittedVideos.map((video, index) => (
                      <li
                        key={index}
                        style={{
                          color: "#6b7280",
                          fontSize: "13px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "10px 14px",
                          backgroundColor: "#f9fafb",
                          borderRadius: "6px",
                          border: "1px solid #e5e7eb",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            flex: 1,
                            overflow: "hidden",
                          }}
                        >
                          <span>🎥</span>
                          <span
                            style={{
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {video.url}
                          </span>
                        </div>
                        <button
                          onClick={() => handleRemoveVideo(index)}
                          style={{
                            backgroundColor: "transparent",
                            border: "none",
                            color: "#dc2626",
                            cursor: "pointer",
                            padding: "4px",
                            display: "flex",
                            alignItems: "center",
                            marginLeft: "8px",
                            flexShrink: 0,
                          }}
                          title="Видео устгах"
                        >
                          <X size={16} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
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
                Текст засах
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
                  placeholder="Даалгаврынхаа текстийг энд оруулна уу..."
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

              {textSubmission.trim() && (
                <p
                  style={{
                    color: "#9ca3af",
                    fontSize: "12px",
                    margin: "8px 0 0 0",
                  }}
                >
                  {textSubmission.length} тэмдэгт
                </p>
              )}
            </div>
          )}

          {/* Save Button */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginTop: "20px",
            }}
          >
            <button
              onClick={handleSave}
              disabled={saving}
              style={{
                backgroundColor: "#ff5722",
                color: "#ffffff",
                border: "none",
                borderRadius: "6px",
                padding: "10px 32px",
                fontSize: "14px",
                fontWeight: "500",
                cursor: saving ? "not-allowed" : "pointer",
                transition: "background-color 0.15s ease",
                boxShadow: "0 1px 3px rgba(255, 87, 34, 0.3)",
                fontFamily: "inherit",
                opacity: saving ? 0.7 : 1,
              }}
              onMouseEnter={(e) =>
                !saving && (e.target.style.backgroundColor = "#e64a19")
              }
              onMouseLeave={(e) =>
                !saving && (e.target.style.backgroundColor = "#ff5722")
              }
            >
              {saving ? "Хадгалаж байна..." : "Хадгалах"}
            </button>
          </div>
        </div>
      </div>

      {/* Animation CSS */}
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
};

export default SubmissionEdit;

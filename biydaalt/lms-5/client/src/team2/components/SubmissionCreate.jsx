import React, { useState, useEffect } from "react";
import { ChevronLeft, Upload, Plus, X } from "lucide-react";
import {
  createSubmission,
  fileToBase64,
  setAuthUser,
  getMe,
  TEST_USERS,
} from "../utils/api";
import "../styles/SubmissionCreate.css";

const SubmissionCreate = ({
  courseId,
  lessonId,
  assignment,
  onBack,
  onSubmitSuccess,
}) => {
  const [activeTab, setActiveTab] = useState("upload");
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [youtubeVideos, setYoutubeVideos] = useState([]);
  const [currentVideoInput, setCurrentVideoInput] = useState("");
  const [textSubmission, setTextSubmission] = useState("");
  const [dragActive, setDragActive] = useState(false);
  // Notification state
  const [notification, setNotification] = useState({ message: "", type: "" });
  const [submitting, setSubmitting] = useState(false);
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

  // Show notification function
  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => setNotification({ message: "", type: "" }), 3000);
  };

  // Extract YouTube video ID from URL or embed code
  const getYouTubeId = (input) => {
    if (!input) return null;

    // Check if it's an iframe embed code
    const iframeMatch = input.match(
      /src=["'](?:https?:\/\/)?(?:www\.)?youtube\.com\/embed\/([a-zA-Z0-9_-]+)/
    );
    if (iframeMatch) return iframeMatch[1];

    // Check if it's a regular YouTube URL
    const urlMatch = input.match(
      /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/
    );
    if (urlMatch) return urlMatch[1];

    // Check if it's just a video ID
    if (/^[a-zA-Z0-9_-]{11}$/.test(input.trim())) return input.trim();

    return null;
  };

  // Add YouTube video to list
  const handleAddVideo = () => {
    if (currentVideoInput.trim()) {
      const videoId = getYouTubeId(currentVideoInput.trim());
      if (videoId) {
        setYoutubeVideos([
          ...youtubeVideos,
          { url: currentVideoInput.trim(), id: videoId },
        ]);
        setCurrentVideoInput("");
        showNotification("Видео нэмэгдлээ!", "success");
      } else {
        showNotification(
          "Зөв YouTube холбоос эсвэл embed код оруулна уу",
          "error"
        );
      }
    } else {
      showNotification("YouTube холбоос эсвэл embed код оруулна уу", "error");
    }
  };

  // Remove YouTube video from list
  const handleRemoveVideo = (index) => {
    setYoutubeVideos(youtubeVideos.filter((_, i) => i !== index));
    showNotification("Видео устгагдлаа", "success");
  };

  // Remove file from list
  const handleRemoveFile = (index) => {
    setSelectedFiles(selectedFiles.filter((_, i) => i !== index));
  };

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
    setSelectedFiles([...selectedFiles, ...Array.from(files)]);
  };

  const handleSubmit = async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      let content = "";

      if (activeTab === "upload") {
        if (selectedFiles.length === 0) throw new Error("Файл сонгоно уу");
        const base64Files = await Promise.all(selectedFiles.map(fileToBase64));
        const fileData = {
          type: selectedFiles.length > 1 ? "mixed" : "file",
          files: selectedFiles.map((file, i) => ({
            name: file.name,
            base64: base64Files[i],
            size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
          })),
        };
        content = JSON.stringify(fileData);
      } else if (activeTab === "youtube") {
        if (youtubeVideos.length === 0)
          throw new Error("YouTube видео нэмнэ үү");
        const videoData = {
          type: youtubeVideos.length > 1 ? "mixed" : "youtube",
          videos: youtubeVideos.map((v) => ({ url: v.url, id: v.id })),
        };
        content = JSON.stringify(videoData);
      } else if (activeTab === "text") {
        if (!textSubmission.trim()) throw new Error("Текст оруулна уу");
        content = textSubmission; // Plain text for simple cases
      }

      const userInfo = await getMe();
      const submissionData = {
        content,
        current_user: userInfo.username || userInfo.email,
        user_id: userInfo.id.toString(),
      };

      const result = await createSubmission(
        lessonId,
        content,
        userInfo.id,
        userInfo.username || userInfo.email
      );
      showNotification("Даалгавар амжилттай илгээгдлээ!", "success");
      onSubmitSuccess?.({ id: result.id, ...submissionData }); // Callback with result
    } catch (err) {
      showNotification(err.message || "Илгээхэд алдаа гарлаа", "error");
    }
    setSubmitting(false);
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
          <span>Хичээл рүү буцах</span>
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
            Даалгавраа илгээнэ үү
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
                Эхлэх огноо:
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
                Дуусах огноо:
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
            Энэ лабораторид та дараах функцүүдтэй үндсэн вэб програм хийнэ:
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <p
              style={{
                color: "#4b5563",
                fontSize: "13px",
                lineHeight: "1.6",
                margin: 0,
                fontWeight: "400",
              }}
            >
              1. Хэрэглэгчийн бүртгэл: Хэрэглэгч нэр, имэйл, нууц үгээр данс
              үүсгэх
            </p>
            <p
              style={{
                color: "#4b5563",
                fontSize: "13px",
                lineHeight: "1.6",
                margin: 0,
                fontWeight: "400",
              }}
            >
              2. Хэрэглэгчийн нэвтрэлт: Бүртгэлтэй хэрэглэгч нэр болон нууц
              үгээрээ нэвтрэх
            </p>
            <p
              style={{
                color: "#4b5563",
                fontSize: "13px",
                lineHeight: "1.6",
                margin: 0,
                fontWeight: "400",
              }}
            >
              3. Сешн удирдлага: Систем нь хэрэглэгчийг нэвтрэлтийн хугацаанд
              нэвтэрсэн байлгах
            </p>
            <p
              style={{
                color: "#4b5563",
                fontSize: "13px",
                lineHeight: "1.6",
                margin: 0,
                fontWeight: "400",
              }}
            >
              4. Үндсэн вэб хуудас: HTML, CSS болон JavaScript ашиглан нүүр,
              бүртгэл, нэвтрэх хуудас хийх
            </p>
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
            Даалгавар илгээх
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
              Файл илгээх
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
              YouTube видео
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
              Текст илгээх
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
                    Файлуудаа энд чирж оруулна уу, эсвэл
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
                    Дэмжигдэх формат: PDF, DOC, DOCX, TXT, JPG, PNG, ZIP
                    (Хамгийн ихдээ 10MB)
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
                        Сонгосон файлууд:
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
                              justifyContent: "space-between",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                              }}
                            >
                              <span style={{ color: "#9ca3af" }}>•</span>
                              <span>
                                {file.name}{" "}
                                <span style={{ color: "#9ca3af" }}>
                                  ({(file.size / 1024).toFixed(2)} KB)
                                </span>
                              </span>
                            </div>
                            <button
                              onClick={() => handleRemoveFile(index)}
                              style={{
                                backgroundColor: "#ff5722",
                                color: "#ffffff",
                                border: "none",
                                borderRadius: "4px",
                                padding: "4px 8px",
                                fontSize: "12px",
                                fontWeight: "500",
                                cursor: "pointer",
                                transition: "background-color 0.15s ease",
                                display: "flex",
                                alignItems: "center",
                                gap: "4px",
                                fontFamily: "inherit",
                              }}
                              onMouseEnter={(e) =>
                                (e.target.style.backgroundColor = "#e64a19")
                              }
                              onMouseLeave={(e) =>
                                (e.target.style.backgroundColor = "#ff5722")
                              }
                            >
                              <X size={12} />
                            </button>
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
                YouTube видео embed код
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
                  YouTube embed кодоо энд буулгана уу, жишээ нь:
                  <br />
                  <span style={{ fontSize: "11px" }}>
                    {"<"}iframe width="560" height="315"
                    src="https://www.youtube.com/embed/VIDEO_ID"{">"} {"<"}
                    /iframe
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
                  Эсвэл зүгээр л YouTube холбоосыг буулгана уу
                </p>
              </div>

              <p
                style={{
                  color: "#6b7280",
                  fontSize: "13px",
                  margin: "0 0 16px 0",
                }}
              >
                Та YouTube embed код (iframe) эсвэл энгийн YouTube URL-г оруулж
                болно
              </p>

              <textarea
                rows={5}
                value={currentVideoInput}
                onChange={(e) => setCurrentVideoInput(e.target.value)}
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
                }}
                onFocus={(e) => (e.target.style.borderColor = "#ff5722")}
                onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
              />

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  marginTop: "10px",
                }}
              >
                <button
                  onClick={handleAddVideo}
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

              {youtubeVideos.length > 0 && (
                <div
                  style={{
                    marginTop: "20px",
                    textAlign: "left",
                    width: "100%",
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
                    Нэмсэн видеонууд:
                  </p>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fill, minmax(200px, 1fr))",
                      gap: "16px",
                    }}
                  >
                    {youtubeVideos.map((video, index) => (
                      <div
                        key={index}
                        style={{
                          position: "relative",
                          borderRadius: "8px",
                          overflow: "hidden",
                          border: "1px solid #e5e7eb",
                        }}
                      >
                        <img
                          src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                          alt={`Video ${index + 1}`}
                          style={{
                            width: "100%",
                            height: "auto",
                            display: "block",
                          }}
                        />
                        <button
                          onClick={() => handleRemoveVideo(index)}
                          style={{
                            position: "absolute",
                            top: "8px",
                            right: "8px",
                            backgroundColor: "rgba(255, 87, 34, 0.9)",
                            color: "#ffffff",
                            border: "none",
                            borderRadius: "50%",
                            width: "28px",
                            height: "28px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            transition: "background-color 0.15s ease",
                            fontFamily: "inherit",
                          }}
                          onMouseEnter={(e) =>
                            (e.target.style.backgroundColor =
                              "rgba(230, 74, 25, 0.9)")
                          }
                          onMouseLeave={(e) =>
                            (e.target.style.backgroundColor =
                              "rgba(255, 87, 34, 0.9)")
                          }
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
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
                Текст илгээлт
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
                  placeholder="Даалгаврын текстээ энд бичнэ үү..."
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
              disabled={submitting}
              style={{
                backgroundColor: "#ff5722",
                color: "#ffffff",
                border: "none",
                borderRadius: "6px",
                padding: "10px 32px",
                fontSize: "14px",
                fontWeight: "500",
                cursor: submitting ? "not-allowed" : "pointer",
                transition: "background-color 0.15s ease",
                boxShadow: "0 1px 3px rgba(255, 87, 34, 0.3)",
                fontFamily: "inherit",
                opacity: submitting ? 0.7 : 1,
              }}
              onMouseEnter={(e) =>
                !submitting && (e.target.style.backgroundColor = "#e64a19")
              }
              onMouseLeave={(e) =>
                !submitting && (e.target.style.backgroundColor = "#ff5722")
              }
            >
              {submitting ? "Илгээж байна..." : "Даалгавар илгээх"}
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

export default SubmissionCreate;

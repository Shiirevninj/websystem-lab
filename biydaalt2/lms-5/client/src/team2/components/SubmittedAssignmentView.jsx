import React from "react";
import {
  Download,
  ChevronLeft,
  Edit2,
  Paperclip,
  Video,
  FileText,
  ChevronDown,
  ChevronUp,
  X,
} from "lucide-react";
import AssignmentChat from "./AssignmentChat";
import "../styles/SubmittedAssignmentView.css";

const SubmittedAssignmentView = ({
  assignment,
  submissionData: propSubmissionData,
  onBack,
  onEdit,
  onDelete,
}) => {
  const [activeTab, setActiveTab] = React.useState("edit");
  const [showComments, setShowComments] = React.useState(false);

  // Format date to match the design
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${year}-${month}-${day} ${hours}:${minutes}${
      hours >= 12 ? "PM" : "AM"
    }`;
  };

  const formatDetailedDate = (dateString) => {
    const date = new Date(dateString);
    const options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return date.toLocaleDateString("en-US", options);
  };

  // Calculate release date (7 days before due date)
  const calculateReleaseDate = (dueDate) => {
    const date = new Date(dueDate);
    date.setDate(date.getDate() - 7);
    return formatDate(date);
  };

  // Mock submission data
  const submissionData = propSubmissionData || {
    fileName: "fcsa312_lab2_B232270052.pdf",
    submittedDate: "2025-10-10T23:03:00",
    fileSize: "2.5MB",
    status: "complete",
    performanceStatus: "Submission completed",
    lateSubmission: true,
    lateMinutes: 3,
    lateSeconds: 19,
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

  // Handle mixed type submissions
  const hasMixedContent = submissionData.type === "mixed";
  const hasFiles = submissionData.files && submissionData.files.length > 0;
  const hasVideos = submissionData.videos && submissionData.videos.length > 0;
  const hasText = submissionData.text && submissionData.text.trim().length > 0;

  return (
    <div className="submitted-assignment-view">
      {/* Back Button */}
      <div className="back-nav">
        <button onClick={onBack} className="back-link">
          <ChevronLeft size={16} />
          Буцах
        </button>
      </div>

      {/* Action Buttons */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "24px",
          flexWrap: "wrap",
        }}
      >
        {/* Only show buttons if not graded by teacher */}
        {submissionData.grade === undefined ? (
          <>
            <button
              onClick={onEdit}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "#3b82f6",
                color: "#ffffff",
                border: "none",
                borderRadius: "6px",
                padding: "10px 20px",
                fontSize: "14px",
                fontWeight: "500",
                cursor: "pointer",
                transition: "background-color 0.15s ease",
                fontFamily: "inherit",
                boxShadow: "0 1px 3px rgba(59, 130, 246, 0.3)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#2563eb")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#3b82f6")
              }
            >
              <Edit2 size={16} />
              Даалгаврын гүйцэтгэлийг засах
            </button>

            <button
              onClick={() => setActiveTab("delete")}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "#ef4444",
                color: "#ffffff",
                border: "none",
                borderRadius: "6px",
                padding: "10px 20px",
                fontSize: "14px",
                fontWeight: "500",
                cursor: "pointer",
                transition: "background-color 0.15s ease",
                fontFamily: "inherit",
                boxShadow: "0 1px 3px rgba(239, 68, 68, 0.3)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#dc2626")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#ef4444")
              }
            >
              <X size={16} />
              Даалгаврын гүйцэтгэлийг устгах
            </button>
          </>
        ) : (
          <div
            style={{
              padding: "12px 16px",
              backgroundColor: "#fef3c7",
              border: "1px solid #fbbf24",
              borderRadius: "6px",
              color: "#92400e",
              fontSize: "14px",
              fontWeight: "500",
            }}
          >
            ⚠️ Багш дүгнэсэн даалгаврыг засах болон устгах боломжгүй
          </div>
        )}
      </div>

      {/* Main Content */}
      {activeTab === "edit" && (
        <>
          {/* Title */}
          <h2 className="section-title">Даалгаврын гүйцэтгэлийн төлөв</h2>

          {/* Submission Details Table */}
          <div className="submission-table">
            <div className="table-row">
              <div className="table-label">Даалгаврын гүйцэтгэлийн төлөв</div>
              <div className="table-value status-reviewed">
                Дүгнэж/үзсэн хүсгэсэн
              </div>
            </div>

            <div className="table-row">
              <div className="table-label">Дүгнэсэн төлөв</div>
              <div className="table-value">Дүнэзгүй</div>
            </div>

            <div className="table-row">
              <div className="table-label">Үлдсэн хугацаа</div>
              <div className="table-value status-early">
                {submissionData.lateSubmission
                  ? `Даалгаврын гүйцэтгэлийг хугацаанаасаа хойш ${
                      submissionData.lateMinutes || 0
                    } минут ${
                      submissionData.lateSeconds || 0
                    } секундээр илгээсэн`
                  : "Даалгаврын гүйцэтгэлийг 3 өдрүүд 15 цаг эрт илгээсэн байна"}
              </div>
            </div>

            <div className="table-row">
              <div className="table-label">Хамгийн сүүлд өөрчлөгдсөн</div>
              <div className="table-value">
                пүрэв, 11 арван хоёрдүгаар сар 2025, 3:19 PM
              </div>
            </div>

            {/* File Submissions - Always show this row */}
            <div className="table-row">
              <div className="table-label">Файл илгээх</div>
              <div className="table-value">
                {hasFiles ||
                (submissionData.type === "file" && submissionData.fileName) ? (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                    }}
                  >
                    {/* For mixed type with multiple files */}
                    {hasFiles &&
                      submissionData.files.map((file, index) => (
                        <div
                          key={index}
                          className="file-item"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                            padding: "12px",
                            backgroundColor: "#f9fafb",
                            borderRadius: "8px",
                            border: "1px solid #e5e7eb",
                          }}
                        >
                          <div
                            className="file-icon-wrapper"
                            style={{
                              width: "40px",
                              height: "40px",
                              borderRadius: "8px",
                              backgroundColor: "#fff",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              border: "1px solid #e5e7eb",
                            }}
                          >
                            <FileText size={20} style={{ color: "#6b7280" }} />
                          </div>
                          <div className="file-info-wrapper">
                            <div
                              className="file-name-text"
                              style={{
                                color: "#1f2937",
                                fontSize: "14px",
                                fontWeight: "500",
                                marginBottom: "4px",
                              }}
                            >
                              {file.name}
                            </div>
                            <div
                              className="file-date-text"
                              style={{
                                color: "#6b7280",
                                fontSize: "12px",
                              }}
                            >
                              {formatDetailedDate(submissionData.submittedDate)}{" "}
                              • {(file.size / 1024).toFixed(2)} KB
                            </div>
                          </div>
                        </div>
                      ))}

                    {/* For single file type */}
                    {!hasFiles &&
                      submissionData.type === "file" &&
                      submissionData.fileName && (
                        <div
                          className="file-item"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                            padding: "12px",
                            backgroundColor: "#f9fafb",
                            borderRadius: "8px",
                            border: "1px solid #e5e7eb",
                          }}
                        >
                          <div
                            className="file-icon-wrapper"
                            style={{
                              width: "40px",
                              height: "40px",
                              borderRadius: "8px",
                              backgroundColor: "#fff",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              border: "1px solid #e5e7eb",
                            }}
                          >
                            <FileText size={20} style={{ color: "#6b7280" }} />
                          </div>
                          <div className="file-info-wrapper">
                            <div
                              className="file-name-text"
                              style={{
                                color: "#1f2937",
                                fontSize: "14px",
                                fontWeight: "500",
                                marginBottom: "4px",
                              }}
                            >
                              {submissionData.fileName}
                            </div>
                            <div
                              className="file-date-text"
                              style={{
                                color: "#6b7280",
                                fontSize: "12px",
                              }}
                            >
                              {formatDetailedDate(submissionData.submittedDate)}{" "}
                              • {submissionData.fileSize}
                            </div>
                          </div>
                        </div>
                      )}
                  </div>
                ) : (
                  <span style={{ color: "#9ca3af", fontSize: "13px" }}>
                    Файл илгээгдээгүй
                  </span>
                )}
              </div>
            </div>

            {/* Video Submissions */}
            {(hasVideos || submissionData.type === "youtube") && (
              <div className="table-row">
                <div className="table-label">Видео илгээлтүүд</div>
                <div className="table-value">
                  {/* For mixed type with multiple videos */}
                  {hasVideos &&
                    submissionData.videos.map((video, index) => {
                      const videoId = getYouTubeId(video.url);
                      return videoId ? (
                        <div key={index} className="video-item-new">
                          <iframe
                            width="560"
                            height="315"
                            src={`https://www.youtube.com/embed/${videoId}`}
                            title={`YouTube video ${index + 1}`}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          ></iframe>
                        </div>
                      ) : null;
                    })}

                  {/* For single video type */}
                  {!hasVideos &&
                    submissionData.type === "youtube" &&
                    submissionData.videoUrl && (
                      <div className="video-item-new">
                        <iframe
                          width="560"
                          height="315"
                          src={`https://www.youtube.com/embed/${getYouTubeId(
                            submissionData.videoUrl
                          )}`}
                          title="Submitted YouTube video"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                      </div>
                    )}
                </div>
              </div>
            )}

            {/* Text Submission */}
            {hasText && (
              <div className="table-row">
                <div className="table-label">Текст илгээлт</div>
                <div className="table-value">
                  <div className="text-box">{submissionData.text}</div>
                </div>
              </div>
            )}

            {/* Teacher's Grade and Feedback */}
            {submissionData.grade !== undefined && (
              <>
                <div className="table-row">
                  <div className="table-label">Багшийн үнэлгээ</div>
                  <div className="table-value">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "12px",
                        backgroundColor: "#f0fdf4",
                        borderRadius: "8px",
                        border: "1px solid #86efac",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "24px",
                          fontWeight: "700",
                          color: "#15803d",
                        }}
                      >
                        {submissionData.grade}
                      </span>
                      <span
                        style={{
                          fontSize: "16px",
                          color: "#6b7280",
                        }}
                      >
                        / {submissionData.maxGrade || 100}
                      </span>
                      <span
                        style={{
                          marginLeft: "8px",
                          fontSize: "14px",
                          fontWeight: "500",
                          color: "#15803d",
                        }}
                      >
                        (
                        {(
                          (submissionData.grade /
                            (submissionData.maxGrade || 100)) *
                          100
                        ).toFixed(1)}
                        %)
                      </span>
                    </div>
                  </div>
                </div>

                {submissionData.teacherFeedback && (
                  <div className="table-row">
                    <div className="table-label">Багшийн тайлбар</div>
                    <div className="table-value">
                      <div
                        style={{
                          padding: "12px",
                          backgroundColor: "#f9fafb",
                          borderRadius: "8px",
                          border: "1px solid #e5e7eb",
                          fontSize: "14px",
                          color: "#374151",
                          lineHeight: "1.6",
                        }}
                      >
                        {submissionData.teacherFeedback}
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Comments Section */}
            <div className="table-row comments-row">
              <div className="table-label">Илгээх материалд тайлбар хийх</div>
              <div className="table-value">
                <button
                  className="comments-toggle"
                  onClick={() => setShowComments(!showComments)}
                >
                  <ChevronDown size={16} />
                  Сэтгэгдлүүд
                </button>

                {showComments && (
                  <div className="comments-section">
                    <AssignmentChat assignment={assignment} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === "delete" && (
        <div className="delete-confirmation">
          <h2 className="section-title">Даалгаврын гүйцэтгэлийг устгах</h2>
          <p className="delete-warning">
            Та үнэхээр энэ даалгаврын гүйцэтгэлийг устгахыг хүсэж байна уу?
          </p>
          <div className="delete-actions">
            <button className="btn-cancel" onClick={() => setActiveTab("edit")}>
              Цуцлах
            </button>
            <button className="btn-delete" onClick={onDelete}>
              Устгах
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubmittedAssignmentView;

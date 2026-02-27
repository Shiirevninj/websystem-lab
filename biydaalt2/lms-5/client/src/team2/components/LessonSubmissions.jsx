import React, { useState, useEffect } from "react";
import { ChevronLeft, Calendar, Download, Edit2 } from "lucide-react";
import SubmittedAssignmentView from "./SubmittedAssignmentView";
import {
  getSubmissions,
  parseContent,
  setAuthUser,
  getMe,
  TEST_USERS,
  getCurrentUser,
} from "../utils/api";
import "../styles/LessonSubmissions.css";

const LessonSubmissions = ({
  courseId,
  lessonId,
  lesson,
  onBack,
  onViewSubmission,
}) => {
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [submittedAssignments, setSubmittedAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState("");

  // Auth setup
  useEffect(() => {
    const initAuth = async () => {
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

  // Fetch submissions
  useEffect(() => {
    const fetchSubmissions = async () => {
      if (!lessonId || !getCurrentUser()) return; // getCurrentUser() ашигла
      setLoading(true);
      try {
        const data = await getSubmissions(lessonId);
        const assignments = data.items
          .map((sub) => {
            const parsed = parseContent(sub.content);
            return {
              id: sub.id,
              title:
                lesson.assignments.find((a) => a.id === sub.lesson_id)?.title ||
                "Assignment",
              submittedDate: sub.created_on,
              type: parsed.type || "text",
              fileName: parsed.files?.[0]?.name,
              fileSize: parsed.files?.[0]?.size,
              videoUrl: parsed.videos?.[0]?.url,
              textContent: parsed.text,
              status: "submitted",
              grade: sub.grade_point ?? null,
              maxGrade: 100,
              dueDate: lesson.dueDate,
              ...sub,
              parsedContent: parsed,
            };
          })
          .filter((sub) => sub.id);
        setSubmittedAssignments(assignments);
      } catch (err) {
        console.error("Fetch error:", err);
      }
      setLoading(false);
    };
    fetchSubmissions();
  }, [lessonId, role]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (selectedSubmission) {
    const assignmentData = {
      title: selectedSubmission.title,
      dueDate: selectedSubmission.dueDate,
    };
    const submissionData = {
      fileName: selectedSubmission.fileName,
      submittedDate: selectedSubmission.submittedDate,
      fileSize: selectedSubmission.fileSize,
      status: selectedSubmission.status || "complete",
      performanceStatus: "Submission completed",
      lateSubmission: false,
      lateMinutes: 0,
      lateSeconds: 0,
      type: selectedSubmission.type,
      videoUrl: selectedSubmission.videoUrl,
      textContent: selectedSubmission.textContent,
      grade: selectedSubmission.grade,
      maxGrade: selectedSubmission.maxGrade,
      teacherFeedback: "",
    };
    return (
      <SubmittedAssignmentView
        assignment={assignmentData}
        submissionData={submissionData}
        onBack={() => setSelectedSubmission(null)}
        onEdit={() => onViewSubmission?.(selectedSubmission)}
        source="lesson-submissions"
      />
    );
  }

  if (loading) return <div>Loading submissions...</div>;

  return (
    <div className="lesson-submissions-page">
      <div className="lesson-submissions-header">
        <button className="back-button" onClick={onBack}>
          <ChevronLeft size={16} />
          <span>Сэдэв рүү буцах</span>
        </button>
        <h1 className="submissions-title">
          Сэдэвт Илгээсэн Даалгаврууд ({role})
        </h1>
        <p className="submissions-subtitle">
          Долоо хоног {lessonId}: {lesson?.title} - Илгээсэн даалгаврууд
        </p>
      </div>
      <div className="lesson-submissions-list">
        {submittedAssignments.length === 0 ? (
          <div
            style={{
              padding: "40px",
              textAlign: "center",
              color: "#6b7280",
              fontSize: "14px",
            }}
          >
            Энэ долоо хоногт илгээсэн даалгавар байхгүй байна
          </div>
        ) : (
          submittedAssignments.map((submission) => (
            <div key={submission.id} className="lesson-submission-card">
              <div className="submission-header">
                <h3 className="submission-title">{submission.title}</h3>
                <div className="submission-actions">
                  {role === "schoolstudent" && (
                    <button
                      className="edit-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        onViewSubmission?.(submission);
                      }}
                    >
                      <Edit2 size={16} />
                      <span>Засах</span>
                    </button>
                  )}
                </div>
              </div>
              <div className="submission-details">
                <div className="detail-item">
                  <Calendar size={14} />
                  <span>{formatDate(submission.submittedDate)}</span>
                </div>
                {submission.type === "file" && (
                  <div className="file-info-row">
                    <span className="file-name">{submission.fileName}</span>
                    <span className="file-size">{submission.fileSize}</span>
                    <button className="download-mini-btn">
                      <Download size={14} />
                    </button>
                  </div>
                )}
                {submission.type === "youtube" && submission.videoUrl && (
                  <div className="video-info-row">
                    <span className="video-label">YouTube Видео</span>
                    <a
                      href={submission.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Видео үзэх
                    </a>
                  </div>
                )}
                {submission.type === "text" && submission.textContent && (
                  <div className="text-info-row">
                    <span className="text-label">Текст илгээлт</span>
                    <p
                      style={{
                        marginTop: "8px",
                        fontSize: "13px",
                        color: "#4b5563",
                        maxHeight: "60px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {submission.textContent.substring(0, 100)}...
                    </p>
                  </div>
                )}
              </div>
              {submission.grade !== null && (
                <div className="grade-section">
                  <span className="grade-label">Оноо:</span>
                  <span className="grade-value">
                    {submission.grade}/{submission.maxGrade || 100}
                  </span>
                </div>
              )}
              <div className="submission-card-actions">
                <button
                  className="view-detail-btn"
                  onClick={() => setSelectedSubmission(submission)}
                >
                  Дэлгэрэнгүй үзэх
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default LessonSubmissions;

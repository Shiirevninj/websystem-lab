import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  Calendar,
  CheckCircle,
  AlertCircle,
  Clock,
} from "lucide-react";
import SubmittedAssignmentView from "./SubmittedAssignmentView";
import {
  getCourseGrades,
  getSubmissions,
  parseContent,
  setAuthUser,
  getMe,
  TEST_USERS,
  getCurrentUser,
} from "../utils/api"; // getCurrentUser нэм
import "../styles/CourseSubmissions.css";

const CourseSubmissions = ({ courseId, course, onBack, onViewSubmission }) => {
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

  // Fetch all submissions
  useEffect(() => {
    const fetchAll = async () => {
      if (!courseId || !course?.weeks || !getCurrentUser()) return; // getCurrentUser() ашигла
      setLoading(true);
      const allSubs = [];
      for (const week of course.weeks) {
        try {
          const data = await getSubmissions(week.id || week.week);
          const subs = data.items.map((sub) => {
            const parsed = parseContent(sub.content);
            const assignment = week.assignments.find(
              (a) => a.id === sub.lesson_id
            );
            return {
              ...sub,
              assignmentTitle: assignment?.title || "Assignment",
              week: week.week,
              weekTitle: week.title,
              type: parsed.type || "text",
              fileName: parsed.files?.[0]?.name,
              fileSize: parsed.files?.[0]?.size,
              videoUrl: parsed.videos?.[0]?.url,
              textContent: parsed.text,
              status: sub.grade_point
                ? "graded"
                : new Date(sub.created_on) > new Date(assignment?.dueDate)
                ? "late"
                : "submitted",
              parsedContent: parsed,
            };
          });
          allSubs.push(...subs);
        } catch (err) {
          console.error(`Error fetching week ${week.week}:`, err);
        }
      }
      setSubmittedAssignments(allSubs);
      setLoading(false);
    };
    fetchAll();
  }, [courseId, role]);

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
      title: selectedSubmission.assignmentTitle,
      dueDate: "2025-09-26T09:00:00",
    };
    const submissionDataForView = {
      fileName: selectedSubmission.fileName,
      submittedDate: selectedSubmission.created_on,
      fileSize: selectedSubmission.fileSize,
      status: selectedSubmission.status || "complete",
      performanceStatus: "Submission completed",
      lateSubmission: selectedSubmission.status === "late",
      lateMinutes: selectedSubmission.status === "late" ? 3 : 0,
      lateSeconds: selectedSubmission.status === "late" ? 19 : 0,
      type: selectedSubmission.type,
      videoUrl: selectedSubmission.videoUrl,
      textContent: selectedSubmission.textContent,
      grade: selectedSubmission.grade_point,
      maxGrade: 100,
    };
    return (
      <SubmittedAssignmentView
        assignment={assignmentData}
        submissionData={submissionDataForView}
        onBack={() => setSelectedSubmission(null)}
        onEdit={() => console.log("Edit:", selectedSubmission)}
        source="course-submissions"
      />
    );
  }

  if (loading) return <div>Loading course submissions...</div>;

  const isLate = (sub) =>
    sub.created_on &&
    sub.dueDate &&
    new Date(sub.created_on) > new Date(sub.dueDate);
  const hasGrade = (sub) =>
    sub.grade_point !== undefined && sub.grade_point !== null;

  return (
    <div className="course-submissions-page">
      <div className="submissions-header">
        <button className="back-button" onClick={onBack}>
          <ChevronLeft size={16} />
          <span>Хичээл рүү буцах</span>
        </button>
        <h1 className="submissions-title">Илгээсэн Даалгаврууд ({role})</h1>
        <p className="submissions-subtitle">
          {course?.title} хичээлийн бүх илгээсэн даалгаврууд
        </p>
      </div>
      <div className="submissions-list">
        {submittedAssignments.length === 0 ? (
          <div
            style={{
              padding: "40px",
              textAlign: "center",
              color: "#6b7280",
              fontSize: "14px",
            }}
          >
            Одоогоор илгээсэн даалгавар байхгүй байна
          </div>
        ) : (
          submittedAssignments.map((assignment) => (
            <div key={assignment.id} className="submission-card">
              <div className="submission-main">
                <div className="submission-info">
                  <h3 className="assignment-title">
                    {assignment.assignmentTitle}
                  </h3>
                  <p className="lesson-title">
                    Долоо хоног {assignment.week}: {assignment.weekTitle}
                  </p>
                  {assignment.created_on && (
                    <div className="submission-meta">
                      <Calendar size={14} />
                      <span>{formatDate(assignment.created_on)}</span>
                    </div>
                  )}
                  {hasGrade(assignment) && (
                    <div
                      className="submission-grade"
                      style={{
                        marginTop: "8px",
                        padding: "6px 12px",
                        backgroundColor: "#f0fdf4",
                        borderRadius: "6px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "13px",
                          color: "#15803d",
                          fontWeight: "600",
                        }}
                      >
                        Оноо: {assignment.grade_point}/{100}
                      </span>
                    </div>
                  )}
                </div>
                <div className="submission-status">
                  {hasGrade(assignment) ? (
                    <span className="status-badge graded">
                      <CheckCircle size={14} /> Үнэлсэн
                    </span>
                  ) : isLate(assignment) ? (
                    <span className="status-badge late">
                      <AlertCircle size={14} /> Хоцорсон
                    </span>
                  ) : (
                    <span className="status-badge submitted">
                      <Clock size={14} /> Илгээсэн
                    </span>
                  )}
                </div>
              </div>
              <div className="submission-actions">
                <button
                  className="view-submission"
                  onClick={() => {
                    const week = course.weeks.find(
                      (w) => w.week === assignment.week
                    );
                    onViewSubmission(assignment, week);
                  }}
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

export default CourseSubmissions;

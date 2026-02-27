import React, { useState } from "react";
import {
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Calendar,
  FileText,
  Download,
  Eye,
  Play,
  Upload,
  Clock,
  CheckCircle2,
} from "lucide-react";
import CourseMaterialDetail from "./CourseMaterialDetail";
import VideoPlayer from "./VideoPlayer";
import CourseSubmissions from "./CourseSubmissions";
import LessonSubmissions from "./LessonSubmissions";
import SubmissionCreate from "./SubmissionCreate";
import SubmissionEdit from "./SubmissionEdit";
import SubmittedAssignmentView from "./SubmittedAssignmentView";
import "../styles/Courses.css";

const Courses = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [expandedWeeks, setExpandedWeeks] = useState([1, 2]);
  const [searchQuery, setSearchQuery] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(2);

  // New states for submission pages
  const [viewMode, setViewMode] = useState(null); // 'course-submissions', 'lesson-submissions', 'create-submission', 'edit-submission', 'view-submission'
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [selectedSubmissionId, setSelectedSubmissionId] = useState(null);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [submittedData, setSubmittedData] = useState(null); // Store submitted assignment data
  const [assignmentFilter, setAssignmentFilter] = useState("all"); // 'all', 'overdue', 'due-soon', 'submitted'

  // Store submissions for each assignment (key: assignment.id, value: submission data)
  const [assignmentSubmissions, setAssignmentSubmissions] = useState({
    // Pre-populate F.CSA312 Лаб№2 with submitted data and teacher grade
    a2: {
      fileName: "fcsa312_lab2_B232270052.pdf",
      submittedDate: "2025-01-09T14:30:00",
      fileSize: "2.5MB",
      status: "graded",
      type: "file",
      performanceStatus: "Submission graded",
      lateSubmission: false,
      grade: 45,
      maxGrade: 50,
      teacherFeedback: "Маш сайн ажилласан байна! Код цэвэрхэн, логик зөв.",
    },
  });

  const courses = [
    {
      id: "1",
      title: "Вэб систем ба технологи",
      instructor: "Доктор Э.Асанте",
      semester: "1-р улирал, 2025/2026",
      image:
        "https://images.unsplash.com/photo-1604591259403-81d6c9cf87d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYyOTkwOTc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      weeks: [
        {
          week: 1,
          title: "Дижитал логикийн үндэс",
          description: "Дижитал логик систем болон Булын алгебрийн суурь",
          icon: "🔷",
          iconBg: "#e0e7ff",
          materials: [
            {
              type: "pdf",
              title: "Дижитал логик слайд.pdf",
              size: "1.95 MB",
              date: "2025-01-01",
            },
            {
              type: "pdf",
              title: "Булын алгебрийн жишээ.pdf",
              size: "1000.56 KB",
              date: "2025-01-01",
            },
          ],
          assignments: [
            {
              id: "a1",
              title: "F.CSA312 Лаб№1 илгээх хэсэг (1-2 пар)",
              releaseDate: "2025-01-01T09:00:00",
              dueDate: "2025-01-08T23:59:00",
              submitted: false,
            },
            {
              id: "a2",
              title: "F.CSA312 Лаб№2 илгээх хэсэг (1-2 пар)",
              releaseDate: "2025-01-03T09:00:00",
              dueDate: "2025-01-10T23:59:00",
              submitted: true,
              submittedDate: "2025-01-09T14:30:00",
            },
          ],
        },
        {
          week: 2,
          title: "Логик хаалга ба үнэний хүснэгт",
          description:
            "Үндсэн логик хаалганууд болон тэдгээрийн хэрэглээний дэлгэрэнгүй судалгаа",
          icon: "⚡",
          iconBg: "#fef3c7",
          materials: [
            {
              type: "pdf",
              title: "Дижитал логик слайд.pdf",
              size: "1.95 MB",
              date: "2025-01-01",
            },
            {
              type: "pdf",
              title: "Булын алгебрийн жишээ.pdf",
              size: "1000.56 KB",
              date: "2025-01-01",
            },
            {
              type: "video",
              title: "Логик хаалга хичээл.mp4",
              size: "100 MB",
              date: "2025-01-02",
              duration: "52 мин",
            },
          ],
          assignments: [
            {
              id: "a3",
              title: "F.CSA312 Лаб№3 илгээх хэсэг (3-4 пар)",
              releaseDate: "2025-01-08T09:00:00",
              dueDate: "2025-01-15T23:59:00",
              submitted: false,
            },
          ],
        },
      ],
    },
    {
      id: "2",
      title: "Дизайн сэтгэлгээ",
      instructor: "Доктор С.Жонсон",
      semester: "1-р улирал, 2025/2026",
      image:
        "https://images.unsplash.com/photo-1622784043149-82f7c74f8678?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjB0aGlua2luZyUyMGNyZWF0aXZlfGVufDF8fHx8MTc2MjkzMzY1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      weeks: [],
    },
    {
      id: "3",
      title: "Харааны дизайны тойм",
      instructor: "Профессор М.Чэн",
      semester: "1-р улирал, 2025/2026",
      image:
        "https://images.unsplash.com/photo-1611532736787-039db068611c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXN1YWwlMjBkZXNpZ24lMjBncmFwaGljc3xlbnwxfHx8fDE3NjMwMzczNjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      weeks: [],
    },
    {
      id: "4",
      title: "Нэр томъёоны соёл",
      instructor: "Доктор Л.Андерсон",
      semester: "1-р улирал, 2025/2026",
      image:
        "https://images.unsplash.com/photo-1542725752-e9f7259b3881?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBsZWFybmluZyUyMGJvb2tzfGVufDF8fHx8MTc2Mjk5NDEyOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      weeks: [],
    },
  ];

  const toggleWeek = (week) => {
    setExpandedWeeks((prev) =>
      prev.includes(week) ? prev.filter((w) => w !== week) : [...prev, week]
    );
  };

  const getMaterialIcon = (type) => {
    switch (type) {
      case "video":
        return <Play size={16} className="material-type-icon video" />;
      case "pdf":
        return <FileText size={16} className="material-type-icon pdf" />;
      default:
        return <FileText size={16} className="material-type-icon" />;
    }
  };

  const handleMaterialClick = (material, week) => {
    if (material.type === "video") {
      setSelectedVideo({ ...material, week, course: selectedCourse });
    } else {
      setSelectedMaterial({ ...material, week, course: selectedCourse });
    }
  };

  const handleWatchVideo = (week) => {
    const videoMaterial = week.materials.find((m) => m.type === "video");
    if (videoMaterial) {
      setSelectedVideo({ ...videoMaterial, week, course: selectedCourse });
    }
  };

  const formatAssignmentDate = (dateString) => {
    const date = new Date(dateString);
    const months = [
      "1-р сар",
      "2-р сар",
      "3-р сар",
      "4-р сар",
      "5-р сар",
      "6-р сар",
      "7-р сар",
      "8-р сар",
      "9-р сар",
      "10-р сар",
      "11-р сар",
      "12-р сар",
    ];
    const month = months[date.getMonth()];
    const day = date.getDate();
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    const ampm = date.getHours() >= 12 ? "PM" : "AM";

    return `${month} ${day}, ${year}, ${hours}:${minutes} ${ampm}`;
  };

  const handleAssignmentSubmit = (assignment, week) => {
    setSelectedLesson(week);
    setSelectedSubmissionId(assignment.id);
    setSelectedAssignment(assignment);
    setViewMode("create-submission");
  };

  const handleAssignmentEdit = (assignment, week) => {
    setSelectedLesson(week);
    setSelectedSubmissionId(assignment.id);
    setSelectedAssignment(assignment);
    setViewMode("edit-submission");
  };

  const handleAssignmentClick = (assignment, week) => {
    setSelectedLesson(week);
    setSelectedSubmissionId(assignment.id);
    setSelectedAssignment(assignment);

    // Check if submitted either in the assignment object or in assignmentSubmissions
    const isSubmitted =
      assignment.submitted || assignmentSubmissions[assignment.id];

    if (isSubmitted) {
      setViewMode("view-submission");
    } else {
      setViewMode("create-submission");
    }
  };

  // If viewing video, show video player
  if (selectedVideo) {
    return (
      <VideoPlayer
        video={selectedVideo}
        course={selectedCourse}
        onBack={() => setSelectedVideo(null)}
      />
    );
  }

  // If viewing material detail, show that view
  if (selectedMaterial) {
    return (
      <CourseMaterialDetail
        material={selectedMaterial}
        course={{
          ...selectedCourse,
          subtitle: "Digital and Logic Systems Design",
          weekTitle: selectedMaterial.week.title,
        }}
        onBack={() => setSelectedMaterial(null)}
      />
    );
  }

  // Submission views
  if (viewMode === "course-submissions") {
    return (
      <CourseSubmissions
        courseId={selectedCourse?.id}
        course={selectedCourse}
        assignmentSubmissions={assignmentSubmissions}
        onBack={() => setViewMode(null)}
        onViewSubmission={(assignment, week) => {
          setSelectedLesson(week);
          setSelectedAssignment(assignment);
          setViewMode("view-submission");
        }}
      />
    );
  }

  if (viewMode === "lesson-submissions") {
    return (
      <LessonSubmissions
        courseId={selectedCourse?.id}
        lessonId={selectedLesson?.week}
        lesson={selectedLesson}
        assignmentSubmissions={assignmentSubmissions}
        onBack={() => setViewMode(null)}
        onEdit={(submissionId) => {
          setSelectedSubmissionId(submissionId);
          setViewMode("edit-submission");
        }}
        onViewSubmission={(assignment) => {
          setSelectedAssignment(assignment);
          setViewMode("view-submission");
        }}
      />
    );
  }

  if (viewMode === "create-submission") {
    return (
      <SubmissionCreate
        courseId={selectedCourse?.id}
        lessonId={selectedLesson?.week}
        assignment={selectedAssignment}
        onBack={() => setViewMode(null)}
        onSubmitSuccess={(data) => {
          console.log("Submission successful:", data);
          // Store submission for this specific assignment
          setAssignmentSubmissions((prev) => ({
            ...prev,
            [selectedAssignment.id]: data,
          }));

          // After successful submission, mark as submitted and show view-submission
          if (selectedAssignment) {
            selectedAssignment.submitted = true;
            selectedAssignment.submittedDate = new Date().toISOString();
          }
          setViewMode("view-submission");
        }}
      />
    );
  }

  if (viewMode === "edit-submission") {
    const assignmentData = {
      title:
        selectedAssignment?.title || "F.CSA312 Лаб№8_2 илгээх хэсэг (5-3 пар)",
      dueDate: selectedAssignment?.dueDate || "2025-05-03T11:55:00",
    };

    // Get existing submission for this assignment
    const existingSubmission =
      assignmentSubmissions[selectedAssignment?.id] || null;

    return (
      <SubmissionEdit
        assignment={assignmentData}
        courseId={selectedCourse?.id}
        lessonId={selectedLesson?.week}
        submissionId={selectedSubmissionId}
        existingSubmission={existingSubmission}
        onBack={() => setViewMode("view-submission")}
        onSaveSuccess={(data) => {
          console.log("Submission updated:", data);
          // Update submission for this specific assignment
          setAssignmentSubmissions((prev) => ({
            ...prev,
            [selectedAssignment.id]: data,
          }));
          // After successful update, show the view-submission page with updated data
          setViewMode("view-submission");
        }}
      />
    );
  }

  if (viewMode === "view-submission") {
    // Create mock submission data based on the selected assignment
    const assignmentData = {
      title:
        selectedAssignment?.title || "F.CSA312 Лаб№8_2 илгээх хсэг (5-3 пар)",
      dueDate: selectedAssignment?.dueDate || "2025-05-03T11:55:00",
    };

    // Get the submission data for the current assignment
    const submissionData = assignmentSubmissions[selectedAssignment?.id] || {
      fileName: "lab8_team1.pdf",
      submittedDate: selectedAssignment?.submittedDate || "2025-05-05T11:57:00",
      fileSize: "2.5MB",
      status: "complete",
      performanceStatus: "Submission completed",
      lateSubmission: true,
      lateMinutes: 2,
      lateSeconds: 39,
      type: "file",
    };

    return (
      <SubmittedAssignmentView
        assignment={assignmentData}
        submissionData={submissionData}
        onBack={() => setViewMode(null)}
        onEdit={() => {
          setViewMode("edit-submission");
        }}
        onDelete={() => {
          // Remove the submission from state
          setAssignmentSubmissions((prev) => {
            const newSubmissions = { ...prev };
            delete newSubmissions[selectedAssignment?.id];
            return newSubmissions;
          });

          // Mark assignment as not submitted
          if (selectedAssignment) {
            selectedAssignment.submitted = false;
            selectedAssignment.submittedDate = undefined;
          }

          // Go back to course view
          setViewMode(null);
        }}
      />
    );
  }

  if (selectedCourse) {
    // Collect all assignments from all weeks and sort by due date
    const allAssignments = selectedCourse.weeks
      .flatMap((week) =>
        (week.assignments || []).map((assignment) => ({
          ...assignment,
          week: week.week,
          weekTitle: week.title,
        }))
      )
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

    // Calculate filtered assignments count
    const filteredAssignments = allAssignments.filter((assignment) => {
      const dueDate = new Date(assignment.dueDate);
      const now = new Date();
      const isSubmitted =
        assignment.submitted || assignmentSubmissions[assignment.id];
      const isOverdue = dueDate < now && !isSubmitted;
      const daysUntilDue = Math.ceil((dueDate - now) / (1000 * 60 * 60 * 24));

      if (assignmentFilter === "all") return true;
      if (assignmentFilter === "overdue") return isOverdue;
      if (assignmentFilter === "due-soon")
        return daysUntilDue <= 3 && !isSubmitted && !isOverdue;
      if (assignmentFilter === "submitted") return isSubmitted;
      return true;
    });

    return (
      <div className="courses-container">
        <h1 className="courses-title">{selectedCourse.title}</h1>

        <button className="back-button" onClick={() => setSelectedCourse(null)}>
          <ChevronLeft size={18} />
          Хичээлүүд рүү буцах
        </button>

        {/* Course Submissions Button */}
        <div className="course-actions-bar">
          <button
            className="view-all-submissions-btn"
            onClick={() => setViewMode("course-submissions")}
          >
            <Upload size={16} />
            Бүх илгээсэн даалгаврууд
          </button>
        </div>

        {/* Main content with assignments sidebar */}
        <div className="course-detail-layout">
          {/* Left side - Course weeks */}
          <div className="course-weeks-container">
            <div className="course-weeks">
              {selectedCourse.weeks.map((week) => (
                <div key={week.week} className="week-card">
                  <div
                    className="week-header"
                    onClick={() => toggleWeek(week.week)}
                  >
                    <span className="week-label">Долоо хоног {week.week}</span>
                    <ChevronDown
                      size={16}
                      className={`week-chevron ${
                        expandedWeeks.includes(week.week) ? "expanded" : ""
                      }`}
                    />
                  </div>

                  {expandedWeeks.includes(week.week) && (
                    <div className="week-content">
                      <div className="week-topic">
                        <div
                          className="topic-icon"
                          style={{ backgroundColor: week.iconBg }}
                        >
                          <span>{week.icon}</span>
                        </div>
                        <div className="topic-info">
                          <h3>{week.title}</h3>
                          <p>{week.description}</p>
                        </div>
                      </div>

                      <div className="materials-section">
                        {week.materials.map((material, idx) => (
                          <div
                            key={idx}
                            className="material-card"
                            onClick={() => handleMaterialClick(material, week)}
                          >
                            <div className="material-info">
                              <div className="material-icon">
                                {material.type === "video" ? (
                                  <Play
                                    size={16}
                                    className="material-type-icon video"
                                  />
                                ) : (
                                  <FileText
                                    size={16}
                                    className="material-type-icon pdf"
                                  />
                                )}
                              </div>
                              <div className="material-details">
                                <div className="material-name">
                                  {material.title}
                                </div>
                                <div className="material-meta">
                                  {material.size} - {material.date}
                                </div>
                              </div>
                            </div>
                            <div className="material-actions">
                              <button
                                className="material-action-btn"
                                title="Preview"
                              >
                                <Eye size={14} />
                              </button>
                              <button
                                className="material-action-btn"
                                title="Download"
                              >
                                <Download size={14} />
                              </button>
                            </div>
                          </div>
                        ))}

                        {week.materials.find((m) => m.type === "video") && (
                          <button
                            className="watch-video-button"
                            onClick={() => handleWatchVideo(week)}
                          >
                            <Play size={15} />
                            Видео үзэх (
                            {
                              week.materials.find((m) => m.type === "video")
                                ?.duration
                            }
                            )
                          </button>
                        )}

                        {/* View Submitted Assignments Button */}
                        {week.assignments &&
                          week.assignments.some(
                            (a) => a.submitted || assignmentSubmissions[a.id]
                          ) && (
                            <button
                              className="view-submissions-button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedLesson(week);
                                setViewMode("lesson-submissions");
                              }}
                            >
                              <Upload size={15} />
                              Илгээсэн даалгаврууд харах
                            </button>
                          )}

                        {/* Assignments Section */}
                        {week.assignments && week.assignments.length > 0 && (
                          <div className="assignments-section">
                            <h4 className="assignments-title">Даалгаврууд</h4>
                            {week.assignments.map((assignment) => (
                              <div
                                key={assignment.id}
                                className="assignment-card"
                                onClick={() =>
                                  handleAssignmentClick(assignment, week)
                                }
                              >
                                <div className="assignment-content">
                                  <h5 className="assignment-title">
                                    {assignment.title}
                                  </h5>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right sidebar - Assignments list */}
          {allAssignments.length > 0 && (
            <div className="assignments-sidebar">
              <div className="assignments-sidebar-card">
                {/* Header */}
                <div className="assignments-sidebar-header">
                  <h3>Даалгаврууд</h3>
                  <span className="assignments-count-badge">
                    {allAssignments.length}
                  </span>
                </div>

                {/* Filter Pills */}
                <div className="assignment-filters">
                  <button
                    className={`filter-pill ${
                      assignmentFilter === "all" ? "active" : ""
                    }`}
                    onClick={() => setAssignmentFilter("all")}
                  >
                    Бүгд
                  </button>
                  <button
                    className={`filter-pill ${
                      assignmentFilter === "overdue" ? "active" : ""
                    }`}
                    onClick={() => setAssignmentFilter("overdue")}
                  >
                    <Clock size={12} />
                    Хугацаа дууссан
                  </button>
                  <button
                    className={`filter-pill ${
                      assignmentFilter === "due-soon" ? "active" : ""
                    }`}
                    onClick={() => setAssignmentFilter("due-soon")}
                  >
                    <Clock size={12} />
                    Дуусах гэж байгаа
                  </button>
                  <button
                    className={`filter-pill ${
                      assignmentFilter === "submitted" ? "active" : ""
                    }`}
                    onClick={() => setAssignmentFilter("submitted")}
                  >
                    <CheckCircle2 size={12} />
                    Илгээсэн
                  </button>
                </div>

                {/* Assignments List */}
                <div className="assignments-sidebar-content">
                  <div className="assignments-list">
                    {filteredAssignments.length === 0 ? (
                      <div className="no-assignments-message">
                        <p>Шүүлтэд тохирох даалгавар олдсонгүй</p>
                      </div>
                    ) : (
                      filteredAssignments.map((assignment) => {
                        const dueDate = new Date(assignment.dueDate);
                        const now = new Date();
                        const isSubmitted =
                          assignment.submitted ||
                          assignmentSubmissions[assignment.id];
                        const isOverdue = dueDate < now && !isSubmitted;
                        const daysUntilDue = Math.ceil(
                          (dueDate - now) / (1000 * 60 * 60 * 24)
                        );

                        return (
                          <div
                            key={assignment.id}
                            className="sidebar-assignment-card"
                            onClick={() => {
                              const week = selectedCourse.weeks.find(
                                (w) => w.week === assignment.week
                              );
                              handleAssignmentClick(assignment, week);
                            }}
                          >
                            {/* Status Badge */}
                            <div className="assignment-badges">
                              <span className="week-badge">
                                Долоо хоног {assignment.week}
                              </span>
                              {isSubmitted ? (
                                <span className="status-badge submitted">
                                  <CheckCircle2 size={12} />
                                  Илгээсэн
                                </span>
                              ) : isOverdue ? (
                                <span className="status-badge overdue">
                                  <Clock size={12} />
                                  Хугацаа дууссан
                                </span>
                              ) : (
                                <span className="status-badge pending">
                                  <Clock size={12} />
                                  {daysUntilDue === 0
                                    ? "Өнөөдөр"
                                    : daysUntilDue === 1
                                    ? "Маргааш"
                                    : `${daysUntilDue} хоног`}
                                </span>
                              )}
                            </div>

                            {/* Assignment Title */}
                            <h4 className="sidebar-assignment-title">
                              {assignment.title}
                            </h4>

                            {/* Due Date */}
                            <div className="assignment-due-date">
                              <Calendar size={13} />
                              <span>
                                {formatAssignmentDate(assignment.dueDate)}
                              </span>
                            </div>

                            {/* Progress Indicator */}
                            {!isSubmitted && !isOverdue && (
                              <div className="assignment-progress">
                                <div className="progress-info">
                                  <span className="label">Дуусах хүртэл:</span>
                                  <span
                                    className={`value ${
                                      daysUntilDue <= 1
                                        ? "urgent"
                                        : daysUntilDue <= 3
                                        ? "warning"
                                        : "normal"
                                    }`}
                                  >
                                    {daysUntilDue === 0
                                      ? "Өнөөдөр дуусна"
                                      : daysUntilDue === 1
                                      ? "Маргааш дуусна"
                                      : `${daysUntilDue} хоног`}
                                  </span>
                                </div>
                                {/* Progress bar */}
                                <div className="progress-bar">
                                  <div
                                    className={`progress-bar-fill ${
                                      daysUntilDue <= 1
                                        ? "urgent"
                                        : daysUntilDue <= 3
                                        ? "warning"
                                        : "normal"
                                    }`}
                                    style={{
                                      width: `${Math.max(
                                        10,
                                        Math.min(100, 100 - daysUntilDue * 10)
                                      )}%`,
                                    }}
                                  />
                                </div>
                              </div>
                            )}

                            {/* Submitted indicator */}
                            {isSubmitted &&
                              (() => {
                                const submissionData =
                                  assignmentSubmissions[assignment.id];
                                const displayDate =
                                  submissionData?.submittedDate ||
                                  assignment.submittedDate;

                                return displayDate ? (
                                  <div className="assignment-submitted-info">
                                    <CheckCircle2 size={14} />
                                    <span>
                                      {formatAssignmentDate(displayDate)}{" "}
                                      илгээсэн
                                    </span>
                                  </div>
                                ) : null;
                              })()}
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Footer Summary */}
                <div className="assignments-sidebar-footer">
                  <div className="footer-stats">
                    <span className="total">Нийт: {allAssignments.length}</span>
                    <div className="stats-group">
                      <span className="stat completed">
                        ✓{" "}
                        {
                          allAssignments.filter(
                            (a) => a.submitted || assignmentSubmissions[a.id]
                          ).length
                        }
                      </span>
                      <span className="stat pending">
                        ⏳{" "}
                        {
                          allAssignments.filter((a) => {
                            const isSubmitted =
                              a.submitted || assignmentSubmissions[a.id];
                            return (
                              !isSubmitted && new Date(a.dueDate) > new Date()
                            );
                          }).length
                        }
                      </span>
                      <span className="stat overdue">
                        ⚠{" "}
                        {
                          allAssignments.filter((a) => {
                            const isSubmitted =
                              a.submitted || assignmentSubmissions[a.id];
                            return (
                              !isSubmitted && new Date(a.dueDate) < new Date()
                            );
                          }).length
                        }
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="courses-container">
      <div className="courses-header-section">
        <div>
          <h1 className="courses-main-title">Бүх хичээлүүд</h1>
          <p className="courses-subtitle">
            Өнгөрсөн хичээлүүдээ үзэж дахин хянаарай
          </p>
        </div>
      </div>

      <div className="courses-filters">
        <div className="filter-calendar-hint">
          <button className="filter-calendar-btn">
            <Calendar size={19} />
          </button>
          <span className="filter-text">
            Шүүх: <span className="highlight">огноо</span> |{" "}
            <span className="highlight">хичээл</span>
          </span>
        </div>
      </div>

      <div className="courses-grid">
        {courses.slice(0, rowsPerPage).map((course) => (
          <div
            key={course.id}
            className="course-card"
            onClick={() => setSelectedCourse(course)}
          >
            <div className="course-image-wrapper">
              <img
                src={course.image}
                alt={course.title}
                className="course-image"
              />
            </div>
            <div className="course-card-info">
              <h3 className="course-card-title">{course.title}</h3>
              <p className="course-card-meta">
                {course.instructor} - {course.semester}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="courses-pagination">
        <div className="pagination-left">
          <span>Хуудсанд:</span>
          <select
            className="rows-dropdown"
            value={rowsPerPage}
            onChange={(e) => setRowsPerPage(Number(e.target.value))}
          >
            <option value={2}>2</option>
            <option value={4}>4</option>
            <option value={6}>6</option>
          </select>
          <span>
            1-{Math.min(rowsPerPage, courses.length)} of {courses.length}
          </span>
        </div>
        <div className="pagination-controls">
          <button className="pagination-btn" disabled>
            <ChevronLeft size={16} />
          </button>
          <button className="pagination-btn active">1</button>
          <button className="pagination-btn">2</button>
          <button className="pagination-btn">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Courses;

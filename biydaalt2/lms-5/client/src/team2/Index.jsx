import React from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import Courses from "./components/Courses"; // student default
import CoursesListPage from "./pages/CoursesListPage"; // teacher dashboard
import CourseSubmissions from "./components/CourseSubmissions";
import LessonSubmissions from "./components/LessonSubmissions";
import SubmissionCreate from "./components/SubmissionCreate";
import SubmissionEdit from "./components/SubmissionEdit";
import { CourseProvider } from "./context/CourseContext";
import { SubmissionProvider } from "./context/SubmissionContext";
import SubmissionsPage from "./pages/SubmissionsPage";
import LessonSubmissionsPage from "./pages/LessonSubmissionsPage";
import SubmissionDetailPage from "./pages/SubmissionDetailPage";
import GradeSubmissionPage from "./pages/GradeSubmissionPage";
import LabsListPage from "./pages/LabsListPage";
import LabRankingsPage from "./pages/LabRankingPage";
import TeamGradingPage from "./pages/TeamGradingPage";
// import SmartGradingRouter from "./components/SmartGradingRouter";

const Team2 = () => {
  return (
    <CourseProvider>
      <SubmissionProvider>
        <MainLayout>
          <div className="container mx-auto px-4 py-8 bg-gray-50">
            <Routes>
              {/* Student Default */}
              <Route index element={<Courses />} />

              {/* Teacher Default */}
              <Route path="teacher" element={<CoursesListPage />} />

              {/* Submissions (Student) */}
              <Route
                path=":courseId/submissions"
                element={<CourseSubmissions />}
              />
              <Route
                path=":courseId/lessons/:lessonId/submissions"
                element={<LessonSubmissions />}
              />
              <Route
                path=":courseId/lessons/:lessonId/submissions/create"
                element={<SubmissionCreate />}
              />
              <Route
                path=":courseId/lessons/:lessonId/submissions/:submissionId/edit"
                element={<SubmissionEdit />}
              />

              {/* Teacher alternative routes */}
              <Route
                path="courses/:course_id/submissions"
                element={<SubmissionsPage />}
              />
              <Route
                path="courses/:course_id/lessons/:lesson_id/submissions"
                element={<LessonSubmissionsPage />}
              />
              <Route
                path="courses/:course_id/lessons/:lesson_id/submissions/:submission_id"
                element={<SubmissionDetailPage />}
              />
              <Route
                path="courses/:course_id/lessons/:lesson_id/labs"
                element={<LabsListPage />}
              />
              <Route
                path="courses/:course_id/lessons/:lesson_id/rankings"
                element={<LabRankingsPage />}
              />
              <Route
                path="courses/:course_id/lessons/:lesson_id/submissions/:submission_id/team-grade"
                element={<TeamGradingPage />}
              />
              {/* <Route path="courses/:course_id/lessons/:lesson_id/submissions/:submission_id/grade-smart" element={<SmartGradingRouter/>} /> */}
              <Route
                path="courses/:course_id/lessons/:lesson_id/submissions/:submission_id/grade"
                element={<GradeSubmissionPage />}
              />
            </Routes>
          </div>
        </MainLayout>
      </SubmissionProvider>
    </CourseProvider>
  );
};

export {
  CoursesListPage,
  SubmissionsPage,
  LessonSubmissionsPage,
  GradeSubmissionPage,
  SubmissionDetailPage,
  LabsListPage,
  LabRankingsPage,
  TeamGradingPage,
};

export { CourseProvider, SubmissionProvider };

export default Team2;

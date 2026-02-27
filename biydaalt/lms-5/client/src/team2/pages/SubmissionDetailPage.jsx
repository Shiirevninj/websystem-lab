// team2/pages/SubmissionDetailPage.jsx
// NEW PAGE - View detailed submission info (TEACHER & STUDENT can view)
// Route: /courses/:course_id/lessons/:lesson_id/submissions/:submission_id

import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSubmission } from '../context/SubmissionContext';
import { useCourse } from '../context/CourseContext';
import { lessonAPI } from '../api/lessonAPI';
import { getUserById } from '../utils/mockData';
import { formatDateTime } from '../utils/formatDate';
import { getGradeColor, getGradeLabel } from '../utils/calculatePoints';

const SubmissionDetailPage = () => {
  const { course_id, lesson_id, submission_id } = useParams();
  const navigate = useNavigate();
  const { currentSubmission, fetchSubmission } = useSubmission();
  const { currentCourse, fetchCourse } = useCourse();
  const [currentLesson, setCurrentLesson] = useState(null);
  const [currentUser] = useState({ id: 1, role_id: 1 }); // Change based on auth
  const isTeacher = currentUser.role_id === 1;

  useEffect(() => {
    const loadData = async () => {
      await fetchCourse(course_id);
      const lessonResponse = await lessonAPI.getLesson(lesson_id);
      setCurrentLesson(lessonResponse.data);
      await fetchSubmission(submission_id);
    };
    loadData();
  }, [course_id, lesson_id, submission_id]);

  if (!currentSubmission || !currentLesson) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-400"></div>
      </div>
    );
  }

  const student = getUserById(currentSubmission.user_id);
  const canEdit = !isTeacher && currentSubmission.user_id === currentUser.id && currentSubmission.status !== 'graded';

  const isTeamSubmission = currentSubmission?.team_id !== null && currentSubmission?.team_id !== undefined;

  // Update the grading button section in SubmissionDetailPage:
  {
    isTeacher && (
      <div className="space-y-3">
        {isTeamSubmission ? (
          <Link
            to={`/team2/courses/${course_id}/lessons/${lesson_id}/submissions/${submission_id}/team-grade`}
            className="block w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-500 hover:to-pink-500 transition-all font-medium text-center"
          >
            {currentSubmission.status === 'graded' ? 'Багийн үнэлгээ засах' : 'Багийн үнэлгээ өгөх'}
          </Link>
        ) : (
          <Link
            to={`/team2/courses/${course_id}/lessons/${lesson_id}/submissions/${submission_id}/grade`}
            className="block w-full px-4 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl hover:from-orange-500 hover:to-red-500 transition-all font-medium text-center"
          >
            {currentSubmission.status === 'graded' ? 'Дахин үнэлэх' : 'Үнэлэх'}
          </Link>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl top-20 right-20 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl bottom-20 left-20 animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center text-sm mb-6 space-x-2">
            <Link to="/team2/teacher" className="text-blue-300 hover:text-blue-200 transition-colors">
              Хичээлүүд
            </Link>
            <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link to={`/team2/courses/${course_id}/submissions`} className="text-blue-300 hover:text-blue-200 transition-colors">
              {currentCourse?.name}
            </Link>
            <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link to={`/team2/courses/${course_id}/lessons/${lesson_id}/submissions`} className="text-blue-300 hover:text-blue-200 transition-colors">
              {currentLesson?.name}
            </Link>
            <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-slate-300">Дэлгэрэнгүй</span>
          </div>

          {/* Header */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <img
                  src={student?.picture}
                  alt={student?.first_name}
                  className="w-20 h-20 rounded-full border-4 border-blue-500/50"
                />
                <div>
                  <h1 className="text-3xl font-bold text-white">
                    {student?.first_name} {student?.last_name}
                  </h1>
                  <p className="text-slate-400 mt-1">{student?.email}</p>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-slate-400">
                    <span>Student ID: {student?.id}</span>
                    <span>•</span>
                    <span>Submission ID: {submission_id}</span>
                  </div>
                </div>
              </div>

              {/* Status Badge */}
              <div className={`px-6 py-3 rounded-xl font-bold text-lg ${currentSubmission.status === 'graded'
                  ? 'bg-green-500/20 text-green-300 border-2 border-green-500/40'
                  : 'bg-orange-500/20 text-orange-300 border-2 border-orange-500/40'
                }`}>
                {currentSubmission.status === 'graded' ? 'Үнэлэгдсэн' : 'Хүлээгдэж буй'}
              </div>
            </div>

            {/* Lesson Info */}
            <div className="p-6 bg-blue-900/20 rounded-xl border border-blue-500/30">
              <div className="flex items-center space-x-3 mb-2">
                <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <h3 className="text-xl font-bold text-white">{currentLesson?.name}</h3>
              </div>
              <p className="text-blue-200">{currentLesson?.content}</p>
              <div className="mt-3 flex items-center space-x-6 text-sm">
                <span className="text-blue-300">Нийт оноо: <strong>{currentLesson?.point}</strong></span>
                <span className="text-blue-300">Lesson ID: <strong>{lesson_id}</strong></span>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* LEFT: Submission Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Content */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
                <h2 className="text-xl font-bold text-white mb-4 flex items-center">
                  <svg className="w-6 h-6 text-blue-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Даалгаврын агуулга
                </h2>
                <div className="p-5 bg-slate-700/30 rounded-lg border border-slate-600/30">
                  <p className="text-slate-200 leading-relaxed whitespace-pre-wrap text-base">
                    {currentSubmission.content}
                  </p>
                </div>
              </div>

              {/* File Attachment */}
              {currentSubmission.file_url && (
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
                  <h2 className="text-xl font-bold text-white mb-4 flex items-center">
                    <svg className="w-6 h-6 text-blue-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                    </svg>
                    Хавсралт файл
                  </h2>
                  <a
                    href={currentSubmission.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center p-5 bg-blue-900/20 rounded-xl border border-blue-500/30 hover:bg-blue-900/30 transition-all group"
                  >
                    <div className="w-14 h-14 rounded-xl bg-blue-500/20 flex items-center justify-center mr-4">
                      <svg className="w-7 h-7 text-blue-400 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="text-blue-300 font-bold text-lg">Файл татах</div>
                      <div className="text-sm text-slate-400">Даалгаврын хавсралт материал</div>
                    </div>
                    <svg className="w-6 h-6 text-blue-400 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </div>
              )}

              {/* Grade & Comment (if graded) */}
              {currentSubmission.status === 'graded' && (
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
                  <h2 className="text-xl font-bold text-white mb-4 flex items-center">
                    <svg className="w-6 h-6 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Үнэлгээ
                  </h2>
                  <div className={`p-6 rounded-xl ${getGradeColor((currentSubmission.grade_point / currentLesson.point) * 100)}`}>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-semibold">Авсан оноо:</span>
                      <div className="flex items-center space-x-3">
                        <span className="text-4xl font-bold">
                          {currentSubmission.grade_point}
                        </span>
                        <span className="text-2xl text-slate-600">/ {currentLesson.point}</span>
                        <span className="px-4 py-2 bg-white/30 rounded-xl font-bold text-2xl">
                          {getGradeLabel((currentSubmission.grade_point / currentLesson.point) * 100)}
                        </span>
                      </div>
                    </div>

                    {currentSubmission.teacher_comment && (
                      <div className="pt-4 border-t border-white/20">
                        <div className="flex items-start">
                          <svg className="w-6 h-6 mr-2 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                          </svg>
                          <div>
                            <p className="font-semibold mb-2">Багшийн санал:</p>
                            <p className="italic leading-relaxed">{currentSubmission.teacher_comment}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT: Info & Actions */}
            <div className="space-y-6">
              {/* Timestamps */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
                <h3 className="font-bold text-white mb-4">Мэдээлэл</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <div className="text-slate-400 mb-1">Илгээсэн:</div>
                    <div className="text-white font-medium">{formatDateTime(currentSubmission.created_at)}</div>
                  </div>
                  {currentSubmission.updated_at !== currentSubmission.created_at && (
                    <div>
                      <div className="text-slate-400 mb-1">Засагдсан:</div>
                      <div className="text-yellow-400 font-medium">{formatDateTime(currentSubmission.updated_at)}</div>
                    </div>
                  )}
                  {currentSubmission.graded_at && (
                    <div>
                      <div className="text-slate-400 mb-1">Үнэлэгдсэн:</div>
                      <div className="text-green-400 font-medium">{formatDateTime(currentSubmission.graded_at)}</div>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <button
                  onClick={() => navigate(`/team2/courses/${course_id}/lessons/${lesson_id}/submissions`)}
                  className="w-full px-4 py-3 bg-slate-700/50 text-slate-300 rounded-xl hover:bg-slate-600/50 transition-all font-medium border border-slate-600/50"
                >
                  ← Буцах
                </button>

                {isTeacher && (
                  <Link
                    to={`/team2/courses/${course_id}/lessons/${lesson_id}/submissions/${submission_id}/grade`}
                    className="block w-full px-4 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl hover:from-orange-500 hover:to-red-500 transition-all font-medium text-center"
                  >
                    {currentSubmission.status === 'graded' ? 'Дахин үнэлэх' : 'Үнэлэх'}
                  </Link>
                )}

                {canEdit && (
                  <Link
                    to={`/team2/courses/${course_id}/lessons/${lesson_id}/submissions/${submission_id}/edit`}
                    className="block w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl hover:from-blue-500 hover:to-blue-400 transition-all font-medium text-center"
                  >
                    Засах
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmissionDetailPage;
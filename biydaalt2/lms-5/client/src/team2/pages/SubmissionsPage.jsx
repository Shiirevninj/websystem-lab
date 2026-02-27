// team2/pages/SubmissionsPage.jsx  
// UPDATED: Added link to lessons/labs list
// Route: /courses/:course_id/submissions

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSubmission } from '../context/SubmissionContext';
import { useCourse } from '../context/CourseContext';
import { SubmissionList } from '../components/SubmissionList';
import { calculateAverageGrade } from '../utils/calculatePoints';
import { getTeamById, getUserById, getMainLessons } from '../utils/mockData';
import { formatDate } from '../utils/formatDate';


const SubmissionsPage = () => {
  const { course_id } = useParams();
  const { submissions, loading, fetchSubmissionsByCourse } = useSubmission();
  const { currentCourse, lessons, fetchCourse, fetchLessons } = useCourse();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentUser] = useState({ id: 1, role_id: 1 }); // TEACHER
  const isTeacher = true;

  useEffect(() => {
    const loadData = async () => {
      await Promise.all([
        fetchCourse(course_id),
        fetchLessons(course_id),
        fetchSubmissionsByCourse(course_id)
      ]);
    };
    loadData();
  }, [course_id]);

  // Get main lessons (not labs)
  const mainLessons = getMainLessons(parseInt(course_id));

  // Filter & search
  // Update the filter logic in filteredSubmissions calculation:

  const filteredSubmissions = submissions.filter(sub => {
    if (filter === 'team' && !sub.team_id) return false;
    if (filter !== 'all' && filter !== 'team' && sub.status !== filter) return false;

    if (searchTerm) {
      const user = getUserById(sub.user_id);
      const userName = `${user?.first_name} ${user?.last_name}`.toLowerCase();
      const lesson = lessons.find(l => l.id === sub.lesson_id);
      const lessonName = lesson?.name.toLowerCase() || '';
      const search = searchTerm.toLowerCase();

      return userName.includes(search) || lessonName.includes(search);
    }

    return true;
  });

  const stats = {
    total: submissions.length,
    graded: submissions.filter(s => s.status === 'graded').length,
    submitted: submissions.filter(s => s.status === 'submitted').length,
    students: [...new Set(submissions.map(s => s.user_id))].length,
    averageGrade: calculateAverageGrade(submissions)
  };

//   

  if (loading && !currentCourse) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-400 mx-auto"></div>
          <p className="text-blue-200 mt-4 text-lg">Ачааллаж байна...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl top-20 left-20 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl bottom-20 right-20 animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center text-sm mb-6 space-x-2">
            <Link to="/team2/teacher" className="text-blue-300 hover:text-blue-200 transition-colors">
              Хичээлүүд
            </Link>
            <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-slate-300">{currentCourse?.name}</span>
          </div>

          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <div>
                <h1 className="text-5xl font-bold">
                  <span className="text-white">Оюутдын </span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Даалгаврууд</span>
                </h1>
                <p className="text-slate-300 text-lg mt-2">
                  {currentCourse?.name} - Бүх оюутдын илгээсэн даалгаврууд
                </p>
              </div>
            </div>
          </div>

          {/* NEW: Main Lessons Quick Access */}
          {mainLessons.length > 0 && (
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white flex items-center">
                  <svg className="w-6 h-6 text-blue-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  Сэдвүүдээр харах
                </h2>
                <span className="text-sm text-slate-400">{mainLessons.length} сэдэв</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mainLessons.map((lesson) => {
                  const lessonSubmissions = submissions.filter(s => {
                    const subLesson = lessons.find(l => l.id === s.lesson_id);
                    return subLesson?.id === lesson.id || subLesson?.parent_id === lesson.id;
                  });

                  const needsGrading = lessonSubmissions.filter(s => s.status === 'submitted').length;

                  return (
                    <Link
                      key={lesson.id}
                      to={`/team2/courses/${course_id}/lessons/${lesson.id}/labs`}
                      className="group p-5 bg-slate-700/30 rounded-xl border border-slate-600/50 hover:border-blue-500/50 hover:bg-slate-700/50 transition-all duration-300"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-semibold text-white group-hover:text-blue-300 transition-colors flex-1">
                          {lesson.name}
                        </h3>
                        {needsGrading > 0 && (
                          <div className="px-2 py-1 bg-orange-500/20 rounded-lg border border-orange-500/30">
                            <span className="text-xs font-bold text-orange-300">{needsGrading}</span>
                          </div>
                        )}
                      </div>

                      <p className="text-sm text-slate-400 mb-3 line-clamp-2">
                        {lesson.content}
                      </p>

                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500">
                          {lessonSubmissions.length} даалгавар
                        </span>
                        <span className="text-blue-400 font-medium flex items-center">
                          <span>Харах</span>
                          <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 hover:border-blue-500/50 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-400 text-sm font-medium">Нийт даалгавар</span>
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
              <div className="text-4xl font-bold text-white">{stats.total}</div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 hover:border-purple-500/50 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-400 text-sm font-medium">Оюутан</span>
                <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
              </div>
              <div className="text-4xl font-bold text-purple-400">{stats.students}</div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 hover:border-green-500/50 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-400 text-sm font-medium">Үнэлэгдсэн</span>
                <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="text-4xl font-bold text-green-400">{stats.graded}</div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 hover:border-orange-500/50 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-400 text-sm font-medium">Үнэлэх хэрэгтэй</span>
                <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
                  <svg className="w-6 h-6 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="text-4xl font-bold text-orange-400">{stats.submitted}</div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 hover:border-cyan-500/50 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-400 text-sm font-medium">Дундаж оноо</span>
                <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                  <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
              <div className="text-4xl font-bold text-cyan-400">{stats.averageGrade}</div>
            </div>

          </div>

          {/* Filters & Search */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              <span className="text-sm font-medium text-slate-300">Шүүлт:</span>
            </div>

            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === 'all'
                ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg'
                : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 border border-slate-600/50'
                }`}
            >
              Бүгд ({stats.total})
            </button>

            <button
              onClick={() => setFilter('submitted')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === 'submitted'
                ? 'bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-lg'
                : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 border border-slate-600/50'
                }`}
            >
              Үнэлэх ({stats.submitted})
            </button>

            <button
              onClick={() => setFilter('graded')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === 'graded'
                ? 'bg-gradient-to-r from-green-600 to-green-500 text-white shadow-lg'
                : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 border border-slate-600/50'
                }`}
            >
              Үнэлэгдсэн ({stats.graded})
            </button>

            {/* Add Team filter button */}
            {(() => {
              const teamSubCount = submissions.filter(s => s.team_id).length;
              if (teamSubCount > 0) {
                return (
                  <button
                    onClick={() => setFilter('team')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === 'team'
                      ? 'bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg'
                      : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 border border-slate-600/50'
                      }`}
                  >
                    <div className="flex items-center space-x-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <span>Багийн ({teamSubCount})</span>
                    </div>
                  </button>
                );
              }
              return null;
            })()}
          </div>

          {/* Submissions List */}
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-400"></div>
            </div>
          ) : (
            <SubmissionList
              submissions={filteredSubmissions}
              lessons={lessons}
              isTeacher={isTeacher}
              showLesson={true}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default SubmissionsPage;
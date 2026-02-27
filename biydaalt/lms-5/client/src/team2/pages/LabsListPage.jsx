// team2/pages/LabsListPage.jsx
// NEW PAGE - Shows all labs for a lesson, click to see submissions
// Route: /courses/:course_id/lessons/:lesson_id/labs

import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCourse } from '../context/CourseContext';
import { useSubmission } from '../context/SubmissionContext';
import { lessonAPI } from '../api/lessonAPI';
import { getLabs } from '../utils/mockData';

const LabsListPage = () => {
  const { course_id, lesson_id } = useParams();
  const navigate = useNavigate();
  const { currentCourse, fetchCourse } = useCourse();
  const { submissions, fetchSubmissionsByCourse } = useSubmission();
  const [currentLesson, setCurrentLesson] = useState(null);
  const [labs, setLabs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        await fetchCourse(course_id);
        const lessonResponse = await lessonAPI.getLesson(lesson_id);
        setCurrentLesson(lessonResponse.data);
        
        // Get all labs for this lesson
        const lessonLabs = getLabs(parseInt(lesson_id));
        setLabs(lessonLabs);
        
        // Get all submissions for statistics
        await fetchSubmissionsByCourse(course_id);
      } catch (error) {
        console.error('Error loading labs:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [course_id, lesson_id]);

  // Calculate stats for each lab
  const getLabStats = (labId) => {
    const labSubmissions = submissions.filter(s => s.lesson_id === labId);
    return {
      total: labSubmissions.length,
      graded: labSubmissions.filter(s => s.status === 'graded').length,
      pending: labSubmissions.filter(s => s.status === 'submitted').length,
      students: [...new Set(labSubmissions.map(s => s.user_id))].length
    };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-400"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl top-20 right-20 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl bottom-20 left-20 animate-pulse delay-1000"></div>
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
            <Link to={`/team2/courses/${course_id}/submissions`} className="text-blue-300 hover:text-blue-200 transition-colors">
              {currentCourse?.name}
            </Link>
            <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-slate-300">{currentLesson?.name}</span>
          </div>

          {/* Header */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-8 mb-8 shadow-xl">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <svg className="w-11 h-11 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">
                  {currentLesson?.name}
                </h1>
                <p className="text-slate-300 text-lg">{currentLesson?.content}</p>
                <div className="flex items-center space-x-6 mt-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    <span className="text-slate-300">Нийт оноо: <strong className="text-white">{currentLesson?.point}</strong></span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                    <span className="text-slate-300">Лабораторууд: <strong className="text-white">{labs.length}</strong></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Labs Grid */}
          {labs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {labs.map((lab) => {
                const stats = getLabStats(lab.id);
                
                return (
                  <div
                    key={lab.id}
                    className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20"
                  >
                    {/* Lab Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                          <span className="text-white font-bold text-lg">{lab.lab_number}</span>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                            {lab.name}
                          </h3>
                          <p className="text-sm text-slate-400">Lab {lab.lab_number}</p>
                        </div>
                      </div>
                      
                      {/* Team Work Badge */}
                      {lab.is_team_work && (
                        <div className="px-3 py-1 bg-purple-500/20 rounded-lg border border-purple-500/30">
                          <div className="flex items-center space-x-1">
                            <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <span className="text-xs font-semibold text-purple-300">{lab.team_size}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Lab Description */}
                    <p className="text-slate-300 text-sm mb-4 line-clamp-2 leading-relaxed">
                      {lab.content}
                    </p>

                    {/* Lab Info */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="p-3 bg-slate-700/30 rounded-lg border border-slate-600/30 text-center">
                        <div className="text-xs text-slate-400 mb-1">Оноо</div>
                        <div className="text-xl font-bold text-blue-400">{lab.point}</div>
                      </div>
                      <div className="p-3 bg-slate-700/30 rounded-lg border border-slate-600/30 text-center">
                        <div className="text-xs text-slate-400 mb-1">Даалгавар</div>
                        <div className="text-xl font-bold text-purple-400">{stats.total}</div>
                      </div>
                    </div>

                    {/* Statistics */}
                    <div className="flex items-center justify-between text-sm mb-4 p-3 bg-slate-700/20 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 rounded-full bg-green-400"></div>
                        <span className="text-slate-300">Үнэлэгдсэн: <strong className="text-green-400">{stats.graded}</strong></span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                        <span className="text-slate-300">Хүлээгдэж буй: <strong className="text-orange-400">{stats.pending}</strong></span>
                      </div>
                    </div>

                    {/* Needs Grading Badge */}
                    {stats.pending > 0 && (
                      <div className="mb-4 p-3 bg-orange-900/20 rounded-lg border border-orange-500/30">
                        <div className="flex items-center space-x-2">
                          <svg className="w-5 h-5 text-orange-400 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="text-sm font-semibold text-orange-300">
                            {stats.pending} үнэлэх хэрэгтэй!
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Action Button */}
                    <Link
                      to={`/team2/courses/${course_id}/lessons/${lab.id}/submissions`}
                      className="block w-full text-center px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-500 hover:to-indigo-500 transition-all duration-300 font-semibold shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50"
                    >
                      <span className="flex items-center justify-center space-x-2">
                        <span>Даалгаврууд харах</span>
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </span>
                    </Link>
                  </div>
                );
              })}
            </div>
          ) : (
            // Empty State
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-slate-700/50 border border-slate-600/50 mb-6">
                <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">Лаб байхгүй</h3>
              <p className="text-slate-400">Энэ сэдэвт лабораторийн даалгавар байхгүй байна.</p>
            </div>
          )}

          {/* Summary Card */}
          {labs.length > 0 && (
            <div className="mt-8 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
              <h3 className="text-lg font-bold text-white mb-4">Нэгдсэн статистик</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400">{labs.length}</div>
                  <div className="text-sm text-slate-400 mt-1">Нийт лаб</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400">
                    {labs.reduce((sum, lab) => sum + getLabStats(lab.id).total, 0)}
                  </div>
                  <div className="text-sm text-slate-400 mt-1">Нийт даалгавар</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400">
                    {labs.reduce((sum, lab) => sum + getLabStats(lab.id).graded, 0)}
                  </div>
                  <div className="text-sm text-slate-400 mt-1">Үнэлэгдсэн</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-400">
                    {labs.reduce((sum, lab) => sum + getLabStats(lab.id).pending, 0)}
                  </div>
                  <div className="text-sm text-slate-400 mt-1">Үнэлэх хэрэгтэй</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LabsListPage;
// team2/pages/GradeSubmissionPage.jsx
// NEW PAGE - Teacher grades student submission
// Route: /courses/:course_id/lessons/:lesson_id/submissions/:submission_id/grade

// team2/pages/GradeSubmissionPage.jsx
// Swagger API-тай холбосон хувилбар

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSubmission } from '../context/SubmissionContext';
import { useCourse } from '../context/CourseContext';
import { lessonAPI } from '../api/lessonAPI';
import { api } from '../utils/api'; // Шинэ API
import { formatDate } from '../utils/formatDate';
import { getGradeColor, getGradeLabel } from '../utils/calculatePoints';

const GradeSubmissionPage = () => {
  const { course_id, lesson_id, submission_id } = useParams();
  const navigate = useNavigate();
  const { currentSubmission, gradeSubmission, fetchSubmission } = useSubmission();
  const { currentCourse, fetchCourse } = useCourse();
  const [currentLesson, setCurrentLesson] = useState(null);
  const [student, setStudent] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  
  // Grade form state
  const [gradePoint, setGradePoint] = useState('');
  const [teacherComment, setTeacherComment] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        // Хэрэглэгчийн мэдээлэл авах
        const userResponse = await api.getCurrentUser();
        setCurrentUser(userResponse.data);
        
        // Курс, хичээл, даалгаврын мэдээлэл авах
        await fetchCourse(course_id);
        
        const lessonResponse = await lessonAPI.getLesson(lesson_id);
        setCurrentLesson(lessonResponse.data);
        
        await fetchSubmission(submission_id);
        
        // Оюутны мэдээлэл (mock)
        const mockStudents = [
          { id: 2, first_name: 'Сар', last_name: 'Цэцэг', email: 'sar.tsetseg@student.mn', picture: 'https://example.com/avatar.jpg' },
          { id: 3, first_name: 'Болд', last_name: 'Эрдэнэ', email: 'bold.erdene@student.mn', picture: 'https://example.com/avatar.jpg' },
        ];
        
        const foundStudent = mockStudents.find(s => s.id === currentSubmission?.user_id) || mockStudents[0];
        setStudent(foundStudent);
        
        // Өмнөх үнэлгээ байвал дүүргэх
        if (currentSubmission?.grade_point !== null) {
          setGradePoint(currentSubmission.grade_point?.toString() || '');
        }
        
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };
    
    loadData();
  }, [course_id, lesson_id, submission_id]);

  const validate = () => {
    const newErrors = {};
    const maxPoint = currentLesson?.point || 100;
    const pointNum = parseFloat(gradePoint);

    if (!gradePoint) {
      newErrors.gradePoint = 'Оноо оруулна уу';
    } else if (isNaN(pointNum)) {
      newErrors.gradePoint = 'Зөвхөн тоо оруулна уу';
    } else if (pointNum < 0) {
      newErrors.gradePoint = 'Оноо 0-ээс их байх ёстой';
    } else if (pointNum > maxPoint) {
      newErrors.gradePoint = `Оноо ${maxPoint}-аас их байж болохгүй`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;

    try {
      setIsSubmitting(true);
      setErrors({});

      await gradeSubmission(submission_id, {
        grade_point: parseFloat(gradePoint),
        teacher_comment: teacherComment.trim() || null
      });

      setSuccessMessage('Үнэлгээ амжилттай хадгалагдлаа!');
      setTimeout(() => {
        navigate(`/team2/courses/${course_id}/lessons/${lesson_id}/submissions`);
      }, 2000);
    } catch (error) {
      setErrors({ submit: error.message || 'Үнэлгээ өгөхөд алдаа гарлаа' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const percentage = gradePoint && currentLesson ? 
    (parseFloat(gradePoint) / currentLesson.point) * 100 : 0;

  // UI код нь өмнөхтэй адилхан, зөвхөн API холболт өөрчлөгдсөн
  // Бусад хэсэг нь ижил хэвээр үлдэнэ
  // ...
  if (!currentSubmission || !currentLesson || !student) {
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
        <div className="absolute w-96 h-96 bg-orange-500/10 rounded-full blur-3xl top-20 right-20 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl bottom-20 left-20 animate-pulse delay-1000"></div>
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
            <Link to={`/team2/courses/${course_id}/lessons/${lesson_id}/submissions`} className="text-blue-300 hover:text-blue-200 transition-colors">
              {currentLesson?.name}
            </Link>
            <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-slate-300">Үнэлэх</span>
          </div>

          {/* Header */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-8 mb-8 shadow-xl">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
                <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">
                  Даалгавар үнэлэх
                </h1>
                <p className="text-slate-400 mt-1">
                  {student.first_name} {student.last_name} - {currentLesson?.name}
                </p>
              </div>
            </div>

            {/* Student Info Card */}
            <div className="flex items-center space-x-6 p-6 bg-blue-900/20 rounded-xl border border-blue-500/30">
              <img 
                src={student.picture} 
                alt={student.first_name}
                className="w-20 h-20 rounded-full border-4 border-blue-500/50"
              />
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-1">
                  {student.first_name} {student.last_name}
                </h3>
                <p className="text-blue-300 text-sm mb-2">{student.email}</p>
                <div className="flex items-center space-x-4 text-sm text-slate-400">
                  <span>Илгээсэн: {formatDate(currentSubmission.created_at)}</span>
                  {currentSubmission.updated_at !== currentSubmission.created_at && (
                    <span className="text-yellow-400">• Засагдсан: {formatDate(currentSubmission.updated_at)}</span>
                  )}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-slate-400 mb-1">Lesson ID</div>
                <div className="text-2xl font-bold text-blue-400">{lesson_id}</div>
              </div>
            </div>
          </div>

          {/* Success Message */}
          {successMessage && (
            <div className="mb-8 p-6 bg-green-900/30 border border-green-500/50 rounded-xl backdrop-blur-sm animate-fadeIn">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center mr-3">
                  <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-green-300 font-medium text-lg">{successMessage}</span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* LEFT: Submission Content */}
            <div className="xl:col-span-2 space-y-6">
              {/* Content */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
                <h2 className="text-lg font-bold text-white mb-4 flex items-center">
                  <svg className="w-6 h-6 text-blue-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Даалгаврын агуулга
                </h2>
                <div className="p-4 bg-slate-700/30 rounded-lg border border-slate-600/30">
                  <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                    {currentSubmission.content}
                  </p>
                </div>
              </div>

              {/* File Attachment */}
              {currentSubmission.file_url && (
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
                  <h2 className="text-lg font-bold text-white mb-4 flex items-center">
                    <svg className="w-6 h-6 text-blue-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                    </svg>
                    Хавсралт файл
                  </h2>
                  <a 
                    href={currentSubmission.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center p-4 bg-blue-900/20 rounded-lg border border-blue-500/30 hover:bg-blue-900/30 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-blue-400 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="text-blue-300 font-semibold">Файл татах</div>
                      <div className="text-sm text-slate-400">Даалгаврын хавсралт</div>
                    </div>
                    <svg className="w-6 h-6 text-blue-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </div>
              )}

              {/* Chat Component */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 overflow-hidden">
                <SubmissionChat 
                  submissionId={submission_id} 
                  currentUserId={currentUser.id} 
                />
              </div>
            </div>

            {/* RIGHT: Grading Form */}
            <div className="xl:col-span-1">
              <form onSubmit={handleSubmit} className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 sticky top-8">
                <h2 className="text-lg font-bold text-white mb-6 flex items-center">
                  <svg className="w-6 h-6 text-orange-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                  Үнэлгээ оруулах
                </h2>

                {/* Grade Input */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-slate-300 mb-3">
                    Оноо <span className="text-red-400">*</span>
                  </label>
                  <div className="flex items-center space-x-4">
                    <input
                      type="number"
                      value={gradePoint}
                      onChange={(e) => setGradePoint(e.target.value)}
                      min="0"
                      max={currentLesson.point}
                      step="0.5"
                      className={`flex-1 px-6 py-4 bg-slate-700/50 border rounded-xl text-white text-2xl font-bold text-center focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all ${
                        errors.gradePoint ? 'border-red-500/50' : 'border-slate-600/50'
                      }`}
                      placeholder="0"
                    />
                    <div className="text-center">
                      <div className="text-3xl font-bold text-slate-400">/</div>
                    </div>
                    <div className="flex-1 px-6 py-4 bg-slate-700/30 border border-slate-600/30 rounded-xl text-center">
                      <div className="text-2xl font-bold text-blue-400">{currentLesson.point}</div>
                    </div>
                  </div>
                  {errors.gradePoint && (
                    <p className="mt-2 text-sm text-red-400 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.gradePoint}
                    </p>
                  )}
                </div>

                {/* Grade Preview */}
                {gradePoint && !errors.gradePoint && (
                  <div className={`p-4 rounded-xl mb-6 ${getGradeColor(percentage)}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">Үнэлгээ:</span>
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl font-bold">{percentage.toFixed(1)}%</span>
                        <span className="px-3 py-1 bg-white/20 rounded-lg font-bold text-lg">
                          {getGradeLabel(percentage)}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Comment */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-slate-300 mb-3">
                    Багшийн тайлбар (сонголттой)
                  </label>
                  <textarea
                    value={teacherComment}
                    onChange={(e) => setTeacherComment(e.target.value)}
                    rows="6"
                    className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all resize-none"
                    placeholder="Сайн ажил хийсэн байна. Гэхдээ..."
                  />
                  <p className="mt-2 text-xs text-slate-500">
                    {teacherComment.length} тэмдэгт
                  </p>
                </div>

                {/* Error Message */}
                {errors.submit && (
                  <div className="mb-6 p-4 bg-red-900/30 border border-red-500/50 rounded-lg">
                    <p className="text-sm text-red-300">{errors.submit}</p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex space-x-3">
                  <button
                    type="button"
                    onClick={() => navigate(`/team2/courses/${course_id}/lessons/${lesson_id}/submissions`)}
                    className="flex-1 px-6 py-3.5 bg-slate-700/50 text-slate-300 rounded-xl hover:bg-slate-600/50 transition-all font-medium border border-slate-600/50"
                    disabled={isSubmitting}
                  >
                    Болих
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 px-6 py-3.5 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl hover:from-orange-500 hover:to-red-500 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-lg shadow-orange-500/30"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Хадгалж байна...</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>Үнэлгээ хадгалах</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GradeSubmissionPage;
// team2/pages/TeamGradingPage.jsx
// Grade team members individually or give same grade to all
// Route: /courses/:course_id/lessons/:lesson_id/submissions/:submission_id/team-grade

import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSubmission } from '../context/SubmissionContext';
import { useCourse } from '../context/CourseContext';
import { lessonAPI } from '../api/lessonAPI';
import { getUserById, getTeamMembers, getTeamById } from '../utils/mockData';
import { getGradeColor, getGradeLabel } from '../utils/calculatePoints';

const TeamGradingPage = () => {
  const { course_id, lesson_id, submission_id } = useParams();
  const navigate = useNavigate();
  const { currentSubmission, gradeSubmission, fetchSubmission } = useSubmission();
  const { currentCourse, fetchCourse } = useCourse();
  const [currentLesson, setCurrentLesson] = useState(null);
  const [gradingMode, setGradingMode] = useState('same'); // 'same' or 'individual'
  const [sameGrade, setSameGrade] = useState('');
  const [individualGrades, setIndividualGrades] = useState({});
  const [teacherComment, setTeacherComment] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const loadData = async () => {
      await fetchCourse(course_id);
      const lessonResponse = await lessonAPI.getLesson(lesson_id);
      setCurrentLesson(lessonResponse.data);
      await fetchSubmission(submission_id);
    };
    loadData();
  }, [course_id, lesson_id, submission_id]);

  // Update the useEffect to use real API
useEffect(() => {
  const loadData = async () => {
    try {
      setIsLoading(true);
      
      // Fetch course
      const courseResponse = await courseAPI.getCourse(course_id);
      setCurrentCourse(courseResponse.data);
      
      // Fetch lesson
      const lessonResponse = await lessonAPI.getLesson(lesson_id);
      setCurrentLesson(lessonResponse.data);
      
      // Fetch submission with team data
      const submissionResponse = await submissionAPI.getSubmissionWithTeam(submission_id);
      setCurrentSubmission(submissionResponse.data);
      
      // If submission has team, fetch team members
      if (submissionResponse.data.team) {
        setTeamName(submissionResponse.data.team.name);
        setTeamMembers(submissionResponse.data.team_members || []);
      }
      
    } catch (error) {
      console.error('Error loading data:', error);
      setErrors({ load: 'Өгөгдөл ачааллахад алдаа гарлаа' });
    } finally {
      setIsLoading(false);
    }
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

  const team = getTeamById(currentSubmission.team_id);
  const teamMembers = getTeamMembers(currentSubmission.team_id);

  const validate = () => {
    const newErrors = {};
    const maxPoint = currentLesson.point;

    if (gradingMode === 'same') {
      const grade = parseFloat(sameGrade);
      if (!sameGrade) {
        newErrors.sameGrade = 'Оноо оруулна уу';
      } else if (isNaN(grade) || grade < 0 || grade > maxPoint) {
        newErrors.sameGrade = `Оноо 0-${maxPoint} хооронд байх ёстой`;
      }
    } else {
      teamMembers.forEach(member => {
        const grade = parseFloat(individualGrades[member.id]);
        if (!individualGrades[member.id]) {
          newErrors[`grade_${member.id}`] = 'Оноо оруулна уу';
        } else if (isNaN(grade) || grade < 0 || grade > maxPoint) {
          newErrors[`grade_${member.id}`] = `0-${maxPoint}`;
        }
      });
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

      const gradeData = {
        teacher_comment: teacherComment.trim() || null
      };

      if (gradingMode === 'same') {
        gradeData.grade_point = parseFloat(sameGrade);
        gradeData.individual_grades = null;
      } else {
        const grades = {};
        teamMembers.forEach(member => {
          grades[member.id] = parseFloat(individualGrades[member.id]);
        });
        gradeData.grade_point = Math.round(
          Object.values(grades).reduce((sum, g) => sum + g, 0) / teamMembers.length
        );
        gradeData.individual_grades = grades;
      }

      await gradeSubmission(submission_id, gradeData);
      setSuccessMessage('Багийн үнэлгээ амжилттай хадгалагдлаа!');
      
      setTimeout(() => {
        navigate(`/team2/courses/${course_id}/lessons/${lesson_id}/submissions`);
      }, 2000);
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl top-20 right-20 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-orange-500/10 rounded-full blur-3xl bottom-20 left-20 animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center text-sm mb-6 space-x-2">
            <Link to="/team2/teacher" className="text-blue-300 hover:text-blue-200">
              Хичээлүүд
            </Link>
            <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link to={`/team2/courses/${course_id}/submissions`} className="text-blue-300 hover:text-blue-200">
              {currentCourse?.name}
            </Link>
            <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-slate-300">Багийн үнэлгээ</span>
          </div>

          {/* Header */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-8 mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Багийн үнэлгээ өгөх</h1>
                <p className="text-slate-400 mt-1">{team?.name} - {currentLesson?.name}</p>
              </div>
            </div>

            {/* Team Members */}
            <div className="p-6 bg-purple-900/20 rounded-xl border border-purple-500/30">
              <h3 className="font-bold text-purple-300 mb-4">Багийн гишүүд:</h3>
              <div className="flex -space-x-3">
                {teamMembers.map(member => (
                  <img
                    key={member.id}
                    src={member.picture}
                    alt={member.first_name}
                    className="w-16 h-16 rounded-full border-4 border-slate-800"
                    title={`${member.first_name} ${member.last_name}`}
                  />
                ))}
              </div>
              <div className="mt-3 text-sm text-purple-200">
                {teamMembers.map(m => m.first_name).join(', ')}
              </div>
            </div>
          </div>

          {/* Success Message */}
          {successMessage && (
            <div className="mb-8 p-6 bg-green-900/30 border border-green-500/50 rounded-xl">
              <div className="flex items-center">
                <svg className="w-6 h-6 text-green-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-green-300 font-medium text-lg">{successMessage}</span>
              </div>
            </div>
          )}

          {/* Grading Mode Selector */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 mb-8">
            <h2 className="text-xl font-bold text-white mb-4">Үнэлгээний арга сонгох</h2>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setGradingMode('same')}
                className={`p-6 rounded-xl border-2 transition-all ${
                  gradingMode === 'same'
                    ? 'border-blue-500 bg-blue-500/20'
                    : 'border-slate-600 bg-slate-700/30 hover:border-slate-500'
                }`}
              >
                <div className="text-4xl mb-3">🟰</div>
                <h3 className="font-bold text-white mb-2">Ижил оноо</h3>
                <p className="text-sm text-slate-400">Бүх гишүүн ижил оноо авна</p>
              </button>

              <button
                type="button"
                onClick={() => setGradingMode('individual')}
                className={`p-6 rounded-xl border-2 transition-all ${
                  gradingMode === 'individual'
                    ? 'border-purple-500 bg-purple-500/20'
                    : 'border-slate-600 bg-slate-700/30 hover:border-slate-500'
                }`}
              >
                <div className="text-4xl mb-3">👥</div>
                <h3 className="font-bold text-white mb-2">Өөр өөр оноо</h3>
                <p className="text-sm text-slate-400">Гишүүн бүр өөр оноо авна</p>
              </button>
            </div>
          </div>

          {/* Grading Form */}
          <form onSubmit={handleSubmit} className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-8">
            {gradingMode === 'same' ? (
              /* Same Grade for All */
              <div className="mb-8">
                <label className="block text-lg font-bold text-white mb-4">
                  Багийн нэгдсэн оноо
                </label>
                <div className="flex items-center space-x-4">
                  <input
                    type="number"
                    value={sameGrade}
                    onChange={(e) => setSameGrade(e.target.value)}
                    min="0"
                    max={currentLesson.point}
                    step="0.5"
                    className={`flex-1 px-6 py-4 bg-slate-700/50 border rounded-xl text-white text-2xl font-bold text-center ${
                      errors.sameGrade ? 'border-red-500' : 'border-slate-600'
                    }`}
                    placeholder="0"
                  />
                  <div className="text-3xl font-bold text-slate-400">/</div>
                  <div className="px-6 py-4 bg-slate-700/30 border border-slate-600 rounded-xl text-center">
                    <div className="text-2xl font-bold text-blue-400">{currentLesson.point}</div>
                  </div>
                </div>
                {errors.sameGrade && (
                  <p className="mt-2 text-sm text-red-400">{errors.sameGrade}</p>
                )}
                
                {sameGrade && !errors.sameGrade && (
                  <div className={`mt-4 p-4 rounded-xl ${getGradeColor((parseFloat(sameGrade) / currentLesson.point) * 100)}`}>
                    <div className="text-center font-bold">
                      Бүх гишүүн: {getGradeLabel((parseFloat(sameGrade) / currentLesson.point) * 100)} ({((parseFloat(sameGrade) / currentLesson.point) * 100).toFixed(1)}%)
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Individual Grades */
              <div className="mb-8 space-y-6">
                <h3 className="text-lg font-bold text-white">Гишүүн тус бүрийн оноо</h3>
                {teamMembers.map((member) => {
                  const grade = individualGrades[member.id] || '';
                  const percentage = grade ? (parseFloat(grade) / currentLesson.point) * 100 : 0;
                  
                  return (
                    <div key={member.id} className="p-5 bg-slate-700/30 rounded-xl border border-slate-600/30">
                      <div className="flex items-center mb-4">
                        <img
                          src={member.picture}
                          alt={member.first_name}
                          className="w-12 h-12 rounded-full border-2 border-slate-600 mr-3"
                        />
                        <div>
                          <h4 className="font-bold text-white">
                            {member.first_name} {member.last_name}
                          </h4>
                          <p className="text-sm text-slate-400">{member.email}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <input
                          type="number"
                          value={grade}
                          onChange={(e) => setIndividualGrades({
                            ...individualGrades,
                            [member.id]: e.target.value
                          })}
                          min="0"
                          max={currentLesson.point}
                          step="0.5"
                          className={`flex-1 px-4 py-3 bg-slate-700/50 border rounded-lg text-white text-xl font-bold text-center ${
                            errors[`grade_${member.id}`] ? 'border-red-500' : 'border-slate-600'
                          }`}
                          placeholder="0"
                        />
                        <span className="text-xl text-slate-400">/</span>
                        <span className="text-xl font-bold text-blue-400">{currentLesson.point}</span>
                        
                        {grade && !errors[`grade_${member.id}`] && (
                          <span className={`px-3 py-1 rounded-lg font-bold ${getGradeColor(percentage)}`}>
                            {getGradeLabel(percentage)}
                          </span>
                        )}
                      </div>
                      
                      {errors[`grade_${member.id}`] && (
                        <p className="mt-2 text-sm text-red-400">{errors[`grade_${member.id}`]}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Teacher Comment */}
            <div className="mb-8">
              <label className="block text-lg font-bold text-white mb-3">
                Багшийн санал (сонголттой)
              </label>
              <textarea
                value={teacherComment}
                onChange={(e) => setTeacherComment(e.target.value)}
                rows="5"
                className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 resize-none"
                placeholder="Багийн ажлын талаар санал хүсэлт..."
              />
            </div>

            {/* Error */}
            {errors.submit && (
              <div className="mb-6 p-4 bg-red-900/30 border border-red-500/50 rounded-lg">
                <p className="text-sm text-red-300">{errors.submit}</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex space-x-4">
              <button
                type="button"
                onClick={() => navigate(`/team2/courses/${course_id}/lessons/${lesson_id}/submissions`)}
                className="flex-1 px-6 py-4 bg-slate-700/50 text-slate-300 rounded-xl hover:bg-slate-600/50 font-medium border border-slate-600/50"
                disabled={isSubmitting}
              >
                Болих
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-500 hover:to-pink-500 font-medium disabled:opacity-50 shadow-lg"
              >
                {isSubmitting ? 'Хадгалж байна...' : 'Үнэлгээ хадгалах'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TeamGradingPage;
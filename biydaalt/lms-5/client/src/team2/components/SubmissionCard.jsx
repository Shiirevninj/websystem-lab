import React from 'react';
import { Link } from 'react-router-dom';
import { formatDate } from '../utils/formatDate';
import { getGradeColor, getGradeLabel, getStatusBadge } from '../utils/calculatePoints';
import { getUserById, getTeamById, getTeamMembers } from '../utils/mockData';
import TeamGradingButton from './TeamGradingButton';

export const SubmissionCard = ({ submission, lesson, showLesson = false, isTeacher = true }) => {
  const user = getUserById(submission.user_id);
  const statusBadge = getStatusBadge(submission.status);
  const isTeamWork = submission.team_id !== null;
  const team = isTeamWork ? getTeamById(submission.team_id) : null;
  const teamMembers = isTeamWork ? getTeamMembers(submission.team_id) : [];

  const getStatusColor = (status) => {
    if (status === 'graded') return 'bg-green-500/20 text-green-300 border-green-500/30';
    if (status === 'submitted') return 'bg-orange-500/20 text-orange-300 border-orange-500/30';
    return 'bg-slate-500/20 text-slate-300 border-slate-500/30';
  };

  return (
    <div className="group bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          {/* Team Work Badge */}
          {isTeamWork && (
            <div className="mb-3 inline-flex items-center space-x-2 px-3 py-1.5 bg-purple-500/20 rounded-lg border border-purple-500/30">
              <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="text-sm font-semibold text-purple-300">Багийн ажил</span>
            </div>
          )}

          {/* Submitter or Team */}
          {isTeamWork ? (
            <div className="mb-3">
              <div className="flex items-center space-x-2 mb-2">
                <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <h3 className="font-bold text-white text-lg">{team?.name}</h3>
              </div>
              <div className="flex -space-x-2">
                {teamMembers.map((member, idx) => (
                  <img
                    key={member.id}
                    src={member.picture}
                    alt={member.first_name}
                    className="w-10 h-10 rounded-full border-2 border-slate-800"
                    title={`${member.first_name} ${member.last_name}`}
                  />
                ))}
              </div>
              <div className="mt-2 text-sm text-slate-400">
                Гишүүд: {teamMembers.map(m => m.first_name).join(', ')}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                Илгээсэн: {user?.first_name} {user?.last_name}
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-3 mb-3">
              <div className="relative">
                <img
                  src={user?.picture || 'https://via.placeholder.com/48'}
                  alt={user?.first_name}
                  className="w-14 h-14 rounded-full border-2 border-slate-600 group-hover:border-blue-500 transition-colors"
                />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-slate-800"></div>
              </div>
              <div>
                <h3 className="font-bold text-white text-lg">
                  {user?.first_name} {user?.last_name}
                </h3>
                <p className="text-sm text-slate-400">{user?.email}</p>
              </div>
            </div>

          )}

          <p className="text-sm text-slate-400">
            {formatDate(submission.created_at)}
            {submission.updated_at !== submission.created_at && (
              <span className="ml-2 text-yellow-400">(засагдсан)</span>
            )}
          </p>
        </div>

        <span className={`px-4 py-2 rounded-lg text-sm font-semibold border ${getStatusColor(submission.status)}`}>
          {statusBadge.label}
        </span>
      </div>

      {/* Lesson Info */}
      {showLesson && lesson && (
        <div className="mb-4 pb-4 border-b border-slate-700/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <p className="text-sm font-semibold text-slate-300">{lesson.name}</p>
            </div>
            <span className="text-xs text-slate-400">Оноо: {lesson.point}</span>
          </div>
        </div>
      )}

      {/* Content Preview */}
      <p className="text-slate-300 text-sm mb-4 line-clamp-3 leading-relaxed">
        {submission.content}
      </p>

      {/* File Attachment */}
      {submission.file_url && (
        <div className="mb-4 p-3 bg-slate-700/30 rounded-lg border border-slate-600/30">
          <a
            href={submission.file_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-sm text-blue-400 hover:text-blue-300 transition-colors group/link"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center mr-3">
              <svg className="w-4 h-4 group-hover/link:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
            </div>
            <span className="font-medium">Хавсралт файл татах</span>
          </a>
        </div>
      )}

      {/* Grade Display - Updated for team grades */}
      {submission.status === 'graded' && submission.grade_point !== null && (
        <div className="p-5 rounded-xl bg-gradient-to-r from-green-900/40 to-emerald-900/40 border border-green-500/40 mb-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-green-300 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {isTeamWork && submission.individual_grades ? 'Багийн үнэлгээ:' : 'Үнэлгээ:'}
            </span>
            <div className="flex items-center space-x-3">
              <span className="text-3xl font-bold text-green-400">
                {submission.grade_point}
              </span>
              <span className="text-slate-400 text-lg">/ {lesson?.point || 100}</span>
              <span className="px-3 py-1.5 bg-green-500/30 text-green-300 text-sm font-bold rounded-lg border border-green-500/40">
                {getGradeLabel((submission.grade_point / (lesson?.point || 100)) * 100)}
              </span>
            </div>
          </div>

          {isTeamWork && submission.individual_grades && (
            <div className="mt-4 p-4 bg-green-900/30 rounded-xl border border-green-500/20 w-full">
              <h4 className="text-sm font-semibold text-green-200 mb-3 flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                Багийн гишүүдийн үнэлгээ:
              </h4>
              <div className="space-y-2">
                {Object.entries(submission.individual_grades).map(([userId, grade]) => {
                  const member = getUserById(parseInt(userId));
                  const percentage = (grade / (lesson?.point || 100)) * 100;
                  return member ? (
                    <div key={userId} className="flex items-center justify-between p-2 bg-green-900/20 rounded w-full">
                      <div className="flex items-center">
                        <img src={member.picture} alt={member.first_name} className="w-6 h-6 rounded-full mr-2" />
                        <span className="text-sm text-green-100">{member.first_name}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="font-bold text-green-300">{grade}</span>
                        <span className="text-xs text-green-400/70">/ {lesson?.point}</span>
                        <span className={`text-xs px-3 py-1 rounded font-medium ${getGradeColor(percentage)}`}>
                          {getGradeLabel(percentage)}
                        </span>
                      </div>
                    </div>
                  ) : null;
                })}
              </div>
            </div>
          )}

          {submission.teacher_comment && (
            <div className="mt-3 pt-3 border-t border-green-500/20">
              <p className="text-sm text-slate-300 italic flex items-start">
                <svg className="w-5 h-5 mr-2 text-green-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <span>{submission.teacher_comment}</span>
              </p>
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex space-x-3">
        <Link
          to={`/team2/courses/${lesson?.course_id}/lessons/${submission.lesson_id}/submissions/${submission.id}`}
          className="flex-1 text-center px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl hover:from-blue-500 hover:to-blue-400 transition-all duration-300 text-sm font-semibold shadow-lg shadow-blue-500/20"
        >
          Дэлгэрэнгүй
        </Link>

        {isTeacher && isTeamWork && (
          <div className="flex flex-col space-y-2">
            {/* Team Grading Button - Always show for team submissions */}
            <TeamGradingButton
              courseId={lesson?.course_id}
              lessonId={submission.lesson_id}
              submissionId={submission.id}
              submission={submission}
            />

            {/* Regular grade button for non-graded submissions */}
            {submission.status !== 'graded' && (
              <Link
                to={`/team2/courses/${lesson?.course_id}/lessons/${submission.lesson_id}/submissions/${submission.id}/grade`}
                className="inline-flex items-center justify-center px-4 py-2 bg-gradient-to-r from-orange-600 to-orange-500 text-white rounded-xl hover:from-orange-500 hover:to-orange-400 transition-all duration-300 text-sm font-semibold shadow-lg shadow-orange-500/20"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Ердийн үнэлэх
              </Link>
            )}
          </div>
        )}

        {isTeacher && !isTeamWork && submission.status !== 'graded' && (
          <Link
            to={`/team2/courses/${lesson?.course_id}/lessons/${submission.lesson_id}/submissions/${submission.id}/grade`}
            className="flex-1 text-center px-4 py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white rounded-xl hover:from-orange-500 hover:to-orange-400 transition-all duration-300 text-sm font-semibold shadow-lg shadow-orange-500/20 flex items-center justify-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <span>Үнэлэх</span>
          </Link>
        )}

        {isTeacher && !isTeamWork && submission.status === 'graded' && (
          <Link
            to={`/team2/courses/${lesson?.course_id}/lessons/${submission.lesson_id}/submissions/${submission.id}/grade`}
            className="px-4 py-3 bg-slate-700/50 text-slate-300 rounded-xl hover:bg-slate-600/50 transition-all duration-300 text-sm font-semibold border border-slate-600/50"
          >
            Дахин үнэлэх
          </Link>
        )}
      </div>
    </div>
  );
};
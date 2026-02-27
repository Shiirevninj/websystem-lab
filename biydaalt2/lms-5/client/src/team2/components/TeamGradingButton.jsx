import React from 'react';
import { Link } from 'react-router-dom';

const TeamGradingButton = ({ courseId, lessonId, submissionId, submission }) => {
  // Only show for team submissions that are submitted and not graded yet
  // Or for graded team submissions that have individual grading enabled
  if (!submission || !submission.team_id) {
    return null;
  }

  const isGraded = submission.status === 'graded';
  const hasIndividualGrades = submission.individual_grades !== null;

  return (
    <Link
      to={`/team2/courses/${courseId}/lessons/${lessonId}/submissions/${submissionId}/team-grade`}
      className={`inline-flex items-center px-4 py-2 rounded-lg transition-all shadow-md text-sm font-medium ${
        isGraded && hasIndividualGrades
          ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30 hover:bg-purple-500/30'
          : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-500 hover:to-pink-500'
      }`}
    >
      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
      {isGraded && hasIndividualGrades ? 'Багийн үнэлгээ харах' : 'Багийн үнэлгээ'}
    </Link>
  );
};

export default TeamGradingButton;
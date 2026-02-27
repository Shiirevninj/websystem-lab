import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getSubmissions } from '../utils/api';

export const LessonCard = ({ lesson, courseId }) => {
  const [submissionCount, setSubmissionCount] = useState(0);

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const data = await getSubmissions(lesson.id); // API call
        setSubmissionCount(data.items.length);
      } catch (err) {
        console.error(err);
      }
    };
    fetchSubmissions();
  }, [lesson.id]);

  return (
    <div className="bg-slate-800/50 ...">
      <h3>{lesson.name}</h3>
      <p>{lesson.content}</p>
      <div>
        <span>Оноо: {lesson.point}</span>
        <span>Даалгавар: {submissionCount}</span>
      </div>
      <Link to={`/team2/courses/${courseId}/lessons/${lesson.id}/submissions`}>
        Даалгаврууд харах
      </Link>
    </div>
  );
};

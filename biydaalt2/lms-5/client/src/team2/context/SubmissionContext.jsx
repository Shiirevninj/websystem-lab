import React, { createContext, useState, useContext } from 'react';
import { submissionAPI } from '../api/submissionAPI';

const SubmissionContext = createContext();

export const useSubmission = () => useContext(SubmissionContext);

export const SubmissionProvider = ({ children }) => {
  const [currentSubmission, setCurrentSubmission] = useState(null);
  const [courseSubmissions, setCourseSubmissions] = useState([]);
  const [lessonSubmissions, setLessonSubmissions] = useState([]);

  const fetchSubmission = async (submissionId) => {
    try {
      const response = await submissionAPI.getSubmission(submissionId);
      setCurrentSubmission(response.data);
      return response;
    } catch (error) {
      console.error('Error fetching submission:', error);
      throw error;
    }
  };

  const fetchSubmissionsByCourse = async (courseId) => {
    try {
      const response = await submissionAPI.getSubmissionsByCourse(courseId);
      setCourseSubmissions(response.data);
      return response;
    } catch (error) {
      console.error('Error fetching course submissions:', error);
      throw error;
    }
  };

  const fetchSubmissionsByLesson = async (lessonId) => {
    try {
      const response = await submissionAPI.getSubmissionsByLesson(lessonId);
      setLessonSubmissions(response.data);
      return response;
    } catch (error) {
      console.error('Error fetching lesson submissions:', error);
      throw error;
    }
  };

  const createSubmission = async (submissionData) => {
    try {
      const response = await submissionAPI.createSubmission(submissionData);
      
      // Local state шинэчлэх
      if (submissionData.lesson_id) {
        const newList = [...lessonSubmissions, response.data];
        setLessonSubmissions(newList);
      }
      
      return response;
    } catch (error) {
      console.error('Error creating submission:', error);
      throw error;
    }
  };

  const updateSubmission = async (submissionId, updateData) => {
    try {
      const response = await submissionAPI.updateSubmission(submissionId, updateData);
      
      // Local state шинэчлэх
      if (currentSubmission?.id === parseInt(submissionId)) {
        setCurrentSubmission(response.data);
      }
      
      // List шинэчлэх
      const updatedList = lessonSubmissions.map(sub =>
        sub.id === parseInt(submissionId) ? response.data : sub
      );
      setLessonSubmissions(updatedList);
      
      return response;
    } catch (error) {
      console.error('Error updating submission:', error);
      throw error;
    }
  };

  const gradeSubmission = async (submissionId, gradeData) => {
    try {
      const response = await submissionAPI.gradeSubmission(submissionId, gradeData);
      
      // Local state шинэчлэх
      if (currentSubmission?.id === parseInt(submissionId)) {
        setCurrentSubmission(response.data);
      }
      
      return response;
    } catch (error) {
      console.error('Error grading submission:', error);
      throw error;
    }
  };

  const deleteSubmission = async (submissionId) => {
    try {
      await submissionAPI.deleteSubmission(submissionId);
      
      // Local state-ээс устгах
      setLessonSubmissions(prev => 
        prev.filter(sub => sub.id !== parseInt(submissionId))
      );
      
      if (currentSubmission?.id === parseInt(submissionId)) {
        setCurrentSubmission(null);
      }
      
      return { success: true };
    } catch (error) {
      console.error('Error deleting submission:', error);
      throw error;
    }
  };

  const value = {
    currentSubmission,
    courseSubmissions,
    lessonSubmissions,
    fetchSubmission,
    fetchSubmissionsByCourse,
    fetchSubmissionsByLesson,
    createSubmission,
    updateSubmission,
    gradeSubmission,
    deleteSubmission,
    setCurrentSubmission
  };

  return (
    <SubmissionContext.Provider value={value}>
      {children}
    </SubmissionContext.Provider>
  );
};
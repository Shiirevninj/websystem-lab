import { api } from '../utils/api';

// In-memory storage for development
let submissionsData = [];
let nextId = 1000;

export const submissionAPI = {
  // Get all submissions for a course
  getSubmissionsByCourse: async (courseId) => {
    try {
      const response = await api.getSubmissionGrades(courseId);
      return { data: response.data.items || [], success: true };
    } catch (error) {
      console.error('Error fetching course submissions:', error);
      // Dev горимд mock data буцаах
      if (process.env.NODE_ENV === 'development') {
        await delay();
        return { data: submissionsData.filter(s => s.course_id === parseInt(courseId)), success: true };
      }
      throw error;
    }
  },

  // Get all submissions for a lesson
  getSubmissionsByLesson: async (lessonId) => {
    try {
      const response = await api.getSubmissionsByLesson(lessonId);
      return { data: response.data.items || [], success: true };
    } catch (error) {
      console.error('Error fetching lesson submissions:', error);
      // Dev горимд mock data буцаах
      if (process.env.NODE_ENV === 'development') {
        await delay();
        return { data: submissionsData.filter(s => s.lesson_id === parseInt(lessonId)), success: true };
      }
      throw error;
    }
  },

  // Get submission by ID
  getSubmission: async (submissionId) => {
    try {
      const response = await api.getSubmission(submissionId);
      return { data: response.data, success: true };
    } catch (error) {
      console.error('Error fetching submission:', error);
      throw new Error('Даалгавар олдсонгүй');
    }
  },

  // Create new submission
  createSubmission: async (submissionData) => {
    try {
      const response = await api.createSubmission(
        submissionData.lesson_id,
        {
          content: submissionData.content,
          // file_url зэрэг нэмэлт талбаруудыг content-д JSON болгож оруулж болно
        }
      );
      return { data: response.data, success: true };
    } catch (error) {
      console.error('Error creating submission:', error);
      throw error;
    }
  },

  // Update submission (grade)
  updateSubmission: async (submissionId, updateData) => {
    try {
      const response = await api.updateSubmission(submissionId, {
        grade_point: updateData.grade_point,
        content: updateData.content || undefined
      });
      return { data: response.data, success: true };
    } catch (error) {
      console.error('Error updating submission:', error);
      throw error;
    }
  },

  // Delete submission
  deleteSubmission: async (submissionId) => {
    try {
      await api.deleteSubmission(submissionId);
      return { success: true };
    } catch (error) {
      console.error('Error deleting submission:', error);
      throw new Error('Даалгавар устгахад алдаа гарлаа');
    }
  },

  // Grade submission
  gradeSubmission: async (submissionId, gradeData) => {
    try {
      // Swagger дээр teacher_comment талбар байхгүй, content-д оруулах
      let content = '';
      
      // Эхлээд submission-ыг аваад байгаа контентыг хадгалах
      const currentSubmission = await api.getSubmission(submissionId);
      const existingContent = currentSubmission.data.content || '';
      
      if (gradeData.teacher_comment) {
        content = `${existingContent}\n\n---\nБагшийн сэтгэгдэл: ${gradeData.teacher_comment}`;
      } else {
        content = existingContent;
      }
      
      const response = await api.updateSubmission(submissionId, {
        grade_point: gradeData.grade_point,
        content: content
      });
      
      return { data: response.data, success: true };
    } catch (error) {
      console.error('Error grading submission:', error);
      throw error;
    }
  },

  // Get submissions by user
  getSubmissionsByUser: async (userId) => {
    try {
      // Swagger дээр шууд endpoint байхгүй тул курсээр дамжуулан авах
      const courses = await api.getCourses();
      const allSubmissions = [];
      
      for (const course of courses.data.items || []) {
        const submissions = await api.getSubmissionGrades(course.course_id);
        const userSubmissions = (submissions.data.items || []).filter(
          s => s.user_id === parseInt(userId)
        );
        allSubmissions.push(...userSubmissions);
      }
      
      return { data: allSubmissions, success: true };
    } catch (error) {
      console.error('Error fetching user submissions:', error);
      throw error;
    }
  }
};
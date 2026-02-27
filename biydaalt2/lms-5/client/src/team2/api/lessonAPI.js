import { api } from '../utils/api';

const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

export const lessonAPI = {
  // Get lesson by ID
  getLesson: async (lessonId) => {
    try {
      const response = await api.getLesson(lessonId);
      return { data: response.data, success: true };
    } catch (error) {
      console.error('Error fetching lesson:', error);
      throw new Error(`Сэдэв олдсонгүй (ID: ${lessonId})`);
    }
  },

  // Get lessons by course
  getLessonsByCourse: async (courseId) => {
    try {
      const response = await api.getCourseLessons(courseId);
      return { data: response.data, success: true };
    } catch (error) {
      console.error('Error fetching lessons:', error);
      throw error;
    }
  },

  // Get all lessons (dev only)
  getAllLessons: async () => {
    try {
      // Swagger дээр шууд endpoint байхгүй тул курсээр дамжуулан авах
      const courses = await api.getCourses();
      const allLessons = [];
      
      for (const course of courses.data.items || []) {
        const lessons = await api.getCourseLessons(course.course_id);
        allLessons.push(...(lessons.data || []));
      }
      
      return { data: allLessons, success: true };
    } catch (error) {
      console.error('Error fetching all lessons:', error);
      throw error;
    }
  },
};
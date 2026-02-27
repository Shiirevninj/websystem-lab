import apiClient from './config';

export const courseAPI = {
  // Get course by ID
  getCourse: async (courseId) => {
    try {
      const response = await apiClient.get(`/courses/${courseId}`);
      return { data: response.data, success: true };
    } catch (error) {
      console.error('Error fetching course:', error);
      throw new Error(error.response?.data?.message || 'Хичээл олдсонгүй');
    }
  },

  // Get all courses
  getAllCourses: async () => {
    try {
      const response = await apiClient.get('/users/me/courses');
      return { data: response.data.items, success: true };
    } catch (error) {
      console.error('Error fetching courses:', error);
      throw error;
    }
  },

  // Get course lessons
  getCourseLessons: async (courseId) => {
    try {
      const response = await apiClient.get(`/courses/${courseId}/lessons`);
      return { data: response.data.items, success: true };
    } catch (error) {
      console.error('Error fetching lessons:', error);
      throw error;
    }
  },

  // Get course users
  getCourseUsers: async (courseId) => {
    try {
      const response = await apiClient.get(`/courses/${courseId}/users`);
      return { data: response.data.items, success: true };
    } catch (error) {
      console.error('Error fetching course users:', error);
      throw error;
    }
  },
};
// src/utils/api.js - Submission хэсэг

export const api = {
  // ========== SUBMISSION MANAGEMENT ==========
  
  // 1. Даалгаврын дэлгэрэнгүй мэдээлэл авах
  getSubmission: (submissionId) =>
    apiClient.get(`/submissions/${submissionId}`),
  
  // 2. Даалгаврын мэдээллийг шинэчлэх (үнэлгээ өгөх, контент засах)
  updateSubmission: (submissionId, data) =>
    apiClient.put(`/submissions/${submissionId}`, data),
  
  // 3. Даалгаврыг устгах
  deleteSubmission: (submissionId) =>
    apiClient.delete(`/submissions/${submissionId}`),
  
  // 4. Хичээл дээрх бүх даалгавруудыг авах
  getSubmissionsByLesson: (lessonId) =>
    apiClient.get(`/lessons/${lessonId}/submissions`),
  
  // 5. Шинэ даалгавар илгээх
  createSubmission: (lessonId, data) =>
    apiClient.post(`/lessons/${lessonId}/submissions`, data),
  
  // 6. Нэвтрэх (Token авах)
  login: (email, password) =>
    apiClient.post('/token/email', { email, password }),
  
  logout: () =>
    apiClient.delete('/token'),
  
  // ========== COURSE & LESSON ==========
  getCourse: (courseId) =>
    apiClient.get(`/courses/${courseId}`),
  
  getLesson: (lessonId) =>
    apiClient.get(`/lessons/${lessonId}`),
  
  getCourseLessons: (courseId) =>
    apiClient.get(`/courses/${courseId}/lessons`),
  
  getCurrentUser: () =>
    apiClient.get('/users/me'),
  
  getCourses: () =>
    apiClient.get('/users/me/courses'),
};
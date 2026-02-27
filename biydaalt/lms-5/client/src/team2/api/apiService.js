// api/apiService.js үүсгэх
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_BASE_URL;
let authToken = localStorage.getItem('authToken');

export const apiService = {
  // Нэвтрэлт
  login: async (email, password) => {
    const response = await axios.post(`${API_BASE}/auth/login`, {
      email,
      password
    });
    authToken = response.data.token;
    localStorage.setItem('authToken', authToken);
    return response.data;
  },

  // Курсүүд авах
  getCourses: async () => {
    return axios.get(`${API_BASE}/courses`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
  },

  // Хичээл авах
  getLesson: async (lessonId) => {
    return axios.get(`${API_BASE}/lessons/${lessonId}`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
  },

  // Даалгаврын жагсаалт авах
  getSubmissions: async (lessonId) => {
    return axios.get(`${API_BASE}/lessons/${lessonId}/submissions`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
  },

  // Нэг даалгаврын мэдээлэл авах
  getSubmission: async (submissionId) => {
    return axios.get(`${API_BASE}/submissions/${submissionId}`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
  },

  // Даалгаврын жагсаалт үүсгэх
  createSubmission: async (lessonId, submissionData) => {
    return axios.post(
      `${API_BASE}/lessons/${lessonId}/submissions`,
      submissionData,
      { headers: { Authorization: `Bearer ${authToken}` } }
    );
  },

  // Даалгаврын жагсаалтыг обновлох
  updateSubmission: async (submissionId, submissionData) => {
    return axios.put(
      `${API_BASE}/submissions/${submissionId}`,
      submissionData,
      { headers: { Authorization: `Bearer ${authToken}` } }
    );
  },

  // Даалгаврын жагсаалтыг устгах
  deleteSubmission: async (submissionId) => {
    return axios.delete(
      `${API_BASE}/submissions/${submissionId}`,
      { headers: { Authorization: `Bearer ${authToken}` } }
    );
  },

  // Үнэлгээ өгөх
  gradeSubmission: async (submissionId, gradeData) => {
    return axios.put(
      `${API_BASE}/submissions/${submissionId}/grade`,
      gradeData,
      { headers: { Authorization: `Bearer ${authToken}` } }
    );
  }
};
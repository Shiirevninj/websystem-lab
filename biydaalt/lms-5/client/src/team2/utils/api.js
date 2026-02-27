const API_BASE = "http://localhost:3001"; // JSON Server URL
const MOCK_API = true; // Mock API ашиглах эсэх

// Token хадгалах
let authToken = localStorage.getItem('authToken') || '';
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

export const api = {
  setToken: (token) => {
    authToken = token;
    localStorage.setItem('authToken', token);
  },

  setCurrentUser: (user) => {
    currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
  },

  getCurrentUser: () => currentUser,

  clearAuth: () => {
    authToken = '';
    currentUser = null;
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
  },

  // Нэгдсэн fetch функц
  fetch: async (endpoint, options = {}) => {
    const url = `${API_BASE}${endpoint}`;
    
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (authToken) {
      headers['Authorization'] = `Bearer ${authToken}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (!response.ok) {
        throw new Error(`API алдаа: ${response.status}`);
      }

      // DELETE хүсэлт 204 статустай байвал JSON parse хийхгүй
      if (response.status === 204) {
        return null;
      }

      return await response.json();
    } catch (error) {
      console.error('API дуудалтын алдаа:', error);
      throw error;
    }
  },

  // GET хүсэлт
  get: (endpoint) => api.fetch(endpoint, { method: 'GET' }),

  // POST хүсэлт
  post: (endpoint, data) => 
    api.fetch(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // PUT хүсэлт
  put: (endpoint, data) =>
    api.fetch(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  // DELETE хүсэлт
  delete: (endpoint) => api.fetch(endpoint, { method: 'DELETE' }),

  // PATCH хүсэлт
  patch: (endpoint, data) =>
    api.fetch(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
};

// Mock API хувилбар
export const mockApi = {
  delay: (ms = 500) => new Promise(resolve => setTimeout(resolve, ms)),
  
  // Mock өгөгдөл
  mockData: {
    users: [
      { id: 1, email: "admin@must.edu.mn", role: "admin", name: "Admin User" },
      { id: 2, email: "schoolteacher@must.edu.mn", role: "schoolteacher", name: "Teacher" },
      { id: 3, email: "schoolstudent@must.edu.mn", role: "schoolstudent", name: "Student" },
    ],
    courses: [],
    lessons: [],
    submissions: [],
  },

  get: async (endpoint) => {
    await mockApi.delay();
    // endpoint-оос өгөгдөл буцаах логик
    if (endpoint.includes('/courses/')) {
      const id = endpoint.split('/').pop();
      const course = mockApi.mockData.courses.find(c => c.id == id);
      return course || null;
    }
    return null;
  },

  post: async (endpoint, data) => {
    await mockApi.delay();
    return { ...data, id: Date.now() };
  },
};

// API провайдер сонгох
export default MOCK_API ? mockApi : api;
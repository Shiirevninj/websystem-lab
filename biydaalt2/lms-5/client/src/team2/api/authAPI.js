import apiClient, { setAuthToken } from './config';

export const authAPI = {
  // Email, password-р нэвтрэх
  loginWithEmail: async (email, password) => {
    try {
      const response = await apiClient.post('/token/email', {
        email,
        password,
      });
      
      const { access_token, refresh_token } = response.data;
      localStorage.setItem('access_token', access_token);
      localStorage.setItem('refresh_token', refresh_token);
      setAuthToken(access_token);
      
      return { success: true, token: access_token };
    } catch (error) {
      console.error('Login error:', error);
      throw new Error('Нэвтрэхэд алдаа гарлаа');
    }
  },

  // OTP-р нэвтрэх
  loginWithOTP: async (email, code) => {
    try {
      const response = await apiClient.post('/otp/email/login', {
        email,
        code,
      });
      
      const { access_token, refresh_token } = response.data;
      localStorage.setItem('access_token', access_token);
      localStorage.setItem('refresh_token', refresh_token);
      setAuthToken(access_token);
      
      return { success: true, token: access_token };
    } catch (error) {
      console.error('OTP login error:', error);
      throw new Error('OTP нэвтрэхэд алдаа гарлаа');
    }
  },

  // Гарах
  logout: async () => {
    try {
      await apiClient.delete('/token');
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      setAuthToken(null);
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  },

  // Хэрэглэгчийн мэдээлэл авах
  getCurrentUser: async () => {
    try {
      const response = await apiClient.get('/users/me');
      return { data: response.data, success: true };
    } catch (error) {
      console.error('Get user error:', error);
      throw error;
    }
  },
};
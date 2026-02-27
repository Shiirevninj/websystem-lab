// hooks/useAuth.js - Эрхийг шалгах
export const useAuth = () => {
  const { user } = useContext(AuthContext);
  
  return {
    isTeacher: user?.role === 'schoolteacher',
    isStudent: user?.role === 'schoolstudent',
    isAdmin: user?.role === 'admin',
    canGrade: user?.role === 'schoolteacher',
    canSubmit: user?.role === 'schoolstudent'
  };
};
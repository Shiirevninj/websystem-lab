import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PlaceProvider } from './context/PlaceContext';
import Header from './components/Header';
import Home from './pages/Home';
import Authenticate from './pages/Authenticate';
import PlaceList from './pages/PlaceList';
import PlaceForm from './pages/PlaceForm';
import './App.css';

// Хамгаалалттай Route компонент
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div style={loadingStyle}>Ачааллаж байна...</div>;
  }
  
  return user ? children : <Navigate to="/authenticate" />;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div style={loadingStyle}>Ачааллаж байна...</div>;
  }
  
  return !user ? children : <Navigate to="/places" />;
};

function App() {
  return (
    <AuthProvider>
      <PlaceProvider>
        <Router>
          <div className="App">
            <Header />
            <main>
              <Routes>
                {/* Нүүр хуудас */}
                <Route path="/" element={<Home />} />
                
                {/* Бүртгүүлэх/Нэвтрэх */}
                <Route 
                  path="/authenticate" 
                  element={
                    <PublicRoute>
                      <Authenticate />
                    </PublicRoute>
                  } 
                />
                
                {/* Газуудын жагсаалт */}
                <Route 
                  path="/places" 
                  element={
                    <ProtectedRoute>
                      <PlaceList />
                    </ProtectedRoute>
                  } 
                />
                
                {/* Шинэ газар нэмэх */}
                <Route 
                  path="/places/new" 
                  element={
                    <ProtectedRoute>
                      <PlaceForm />
                    </ProtectedRoute>
                  } 
                />
                
                {/* Газрын мэдээлэл засах */}
                <Route 
                  path="/places/:id" 
                  element={
                    <ProtectedRoute>
                      <PlaceForm />
                    </ProtectedRoute>
                  } 
                />
                
                {/* Буруу замд ороход нүүр хуудас руу шилжих */}
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </main>
          </div>
        </Router>
      </PlaceProvider>
    </AuthProvider>
  );
}

const loadingStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '50vh',
  fontSize: '1.2rem'
};

export default App;
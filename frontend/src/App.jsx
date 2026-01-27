import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import EmailAnalysis from './pages/EmailAnalysis';
import Dashboard from './pages/Dashboard';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import History from './pages/History';

const ProtectedRoute = ({ children, allowedRole }) => {
    const { user, isLoading } = useAuth();
    if (isLoading) return <div className="min-h-screen bg-slate-50" />;
    if (!user) return <Navigate to="/landing" />;

    // Role-based Access Control
    if (allowedRole && user.role !== allowedRole) {
        return user.role === 'admin' ? <Navigate to="/dashboard" /> : <Navigate to="/" />;
    }
    return children;
};

const PublicRoute = ({ children }) => {
    const { user, isLoading } = useAuth();
    if (isLoading) return <div className="min-h-screen bg-slate-50" />;
    if (user) {
        return user.role === 'admin' ? <Navigate to="/dashboard" /> : <Navigate to="/" />;
    }
    return children;
};

function AppContent() {
    const { user } = useAuth();

    return (
        <Router>
            <div className="min-h-screen bg-slate-50/50 text-slate-900 font-sans">
                {user && <Navbar />}
                <Routes>
                    {/* Public Routes */}
                    <Route path="/landing" element={<PublicRoute><Landing /></PublicRoute>} />
                    <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
                    <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

                    {/* User Protected Routes */}
                    <Route path="/" element={
                        <ProtectedRoute allowedRole="user"><Home /></ProtectedRoute>
                    } />
                    <Route path="/email-analysis" element={
                        <ProtectedRoute allowedRole="user"><EmailAnalysis /></ProtectedRoute>
                    } />
                    <Route path="/history" element={
                        <ProtectedRoute allowedRole="user"><History /></ProtectedRoute>
                    } />

                    {/* Admin Protected Route */}
                    <Route path="/dashboard" element={
                        <ProtectedRoute allowedRole="admin"><Dashboard /></ProtectedRoute>
                    } />

                    {/* Default Redirect */}
                    <Route path="*" element={<Navigate to="/landing" />} />
                </Routes>
            </div>
        </Router>
    );
}

function App() {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
}

export default App;

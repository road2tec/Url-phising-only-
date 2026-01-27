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

const ProtectedRoute = ({ children, adminOnly = false, userOnly = false }) => {
    const { user, isLoading } = useAuth();

    if (isLoading) return <div className="min-h-screen bg-slate-50" />;

    if (!user) return <Navigate to="/landing" />;

    // If Admin tries to access User-only content
    if (userOnly && user.role === 'admin') {
        return <Navigate to="/dashboard" />;
    }

    // If User tries to access Admin-only content
    if (adminOnly && user.role !== 'admin') {
        return <Navigate to="/" />;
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

                    {/* User Protected Routes - Admins cannot analyze */}
                    <Route path="/" element={
                        <ProtectedRoute userOnly={true}>
                            <Home />
                        </ProtectedRoute>
                    } />
                    <Route path="/email-analysis" element={
                        <ProtectedRoute userOnly={true}>
                            <EmailAnalysis />
                        </ProtectedRoute>
                    } />

                    {/* Admin Private Routes - Only for Admins */}
                    <Route path="/dashboard" element={
                        <ProtectedRoute adminOnly={true}>
                            <Dashboard />
                        </ProtectedRoute>
                    } />

                    {/* Catch all */}
                    <Route path="*" element={
                        user?.role === 'admin' ? <Navigate to="/dashboard" /> : <Navigate to="/" />
                    } />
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

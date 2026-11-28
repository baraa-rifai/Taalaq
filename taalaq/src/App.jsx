import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useAuth } from "./Hooks/useAuth";

import LandingPage from "./Pages/LandingPage";
import LoginPage from "./Components/Auth/LoginPage";
import RegisterPage from "./Components/Auth/RegisterPage";

import UserLayout from "./Components/Layout/UserLayout";
import HomePage from "./Pages/User/HomePage";
import FeaturedPage from "./Pages/User/FeaturedPage";
import VotePage from "./Pages/User/VotePage";
import FavoritesPage from "./Pages/User/FavoritesPage";
import CommunityPage from "./Pages/User/CommunityPage";
import MyProjectsPage from "./Pages/User/MyProjectsPage";
import CreateProjectPage from "./Pages/User/CreateProjectPage";

import AdminLayout from "./Components/Admin/AdminLayout";
import RequestsPage from "./Components/Admin/Manage/RequestsPage";
import ManageProjectsPage from "./Components/Admin/Manage/ManageProjectsPage";
import AdminFeaturedPage from "./Components/Admin/Manage/AdminFeaturedPage";
import VoteResultsPage from "./Components/Admin/Manage/VoteResultsPage";
import ManageRatingsPage from "./Components/Admin/Manage/ManageRatingsPage";
import ManageUsersPage from "./Components/Admin/Manage/ManageUsersPage";
import MessagesPage from "./Components/Admin/Manage/MessagesPage";

function ProtectedRoute({ children, allowedRole }) {
  const { currentUser } = useAuth();
  if (!currentUser) return <Navigate to="/login" replace />;
  if (allowedRole && currentUser.role !== allowedRole) {
    return <Navigate to={currentUser.role === "admin" ? "/admin/dashboard" : "/home"} replace />;
  }
  return children;
}

function App() {
  return (
    <>
      <Toaster position="top-center" />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          element={
            <ProtectedRoute allowedRole="user">
              <UserLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/home" element={<HomePage />} />
          <Route path="/featured" element={<FeaturedPage />} />
          <Route path="/vote" element={<VotePage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/my-projects" element={<MyProjectsPage />} />
          <Route path="/create-project" element={<CreateProjectPage />} />
        </Route>

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index path="dashboard" element={<RequestsPage />} />
          <Route path="projects" element={<ManageProjectsPage />} />
          <Route path="featured" element={<AdminFeaturedPage />} />
          <Route path="votes" element={<VoteResultsPage />} />
          <Route path="ratings" element={<ManageRatingsPage />} />
          <Route path="users" element={<ManageUsersPage />} />
          <Route path="messages" element={<MessagesPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
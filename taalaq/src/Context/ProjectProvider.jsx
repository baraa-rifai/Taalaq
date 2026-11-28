import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { ProjectContext } from "./ProjectContext";
import { useAuth } from "../Hooks/useAuth";

const initialProjects = [
  {
    id: 101,
    title: "Smart Attendance System",
    description: "An IoT and ESP32 based facial recognition system for university lectures.",
    category: "Hardware",
    image: "",
    fileName: "",
    fileUrl: "",
    authorId: 2,
    authorName: "Baraa Al-Rifai",
    status: "approved",
    ratings: [5, 4, 5],
  },
  {
    id: 102,
    title: "EduTrack Jordan",
    description: "A full-stack MERN platform connecting university students with study summaries.",
    category: "Web",
    image: "",
    fileName: "",
    fileUrl: "",
    authorId: 3,
    authorName: "Ahmad Khalid",
    status: "approved",
    ratings: [4, 4],
  },
  {
    id: 103,
    title: "AI Traffic Optimizer",
    description: "Computer vision model to reduce traffic congestion at Irbid intersections.",
    category: "AI",
    image: "",
    fileName: "",
    fileUrl: "",
    authorId: 3,
    authorName: "Ahmad Khalid",
    status: "pending",
    ratings: [],
  },
];

const initialPosts = [
  { id: 1, author: "Baraa Al-Rifai", content: "Welcome everyone to Taalaq! Excited to see your work.", date: "2026-11-27" },
];

export const ProjectProvider = ({ children }) => {
  const { currentUser } = useAuth();

  const [projects, setProjects] = useState(() => JSON.parse(localStorage.getItem("tq_projects")) || initialProjects);
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem("tq_favorites")) || {});
  const [communityPosts, setCommunityPosts] = useState(() => JSON.parse(localStorage.getItem("tq_posts")) || initialPosts);

  useEffect(() => localStorage.setItem("tq_projects", JSON.stringify(projects)), [projects]);
  useEffect(() => localStorage.setItem("tq_favorites", JSON.stringify(favorites)), [favorites]);
  useEffect(() => localStorage.setItem("tq_posts", JSON.stringify(communityPosts)), [communityPosts]);

  const addProject = (title, description, category, image = "", fileName = "", fileUrl = "") => {
    if (!title.trim() || !description.trim() || !category) {
      toast.error("Please fill all required project fields!");
      return false;
    }
    const cleanTitle = title.trim().toLowerCase();
    const isDuplicate = projects.some((p) => p.title.trim().toLowerCase() === cleanTitle);

    if (isDuplicate) {
      toast.error("Duplicate project title! This project already exists.");
      return false;
    }

    const newProj = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      category,
      image,
      fileName,
      fileUrl,
      authorId: currentUser.id,
      authorName: currentUser.name,
      status: "pending",
      ratings: [],
    };
    setProjects([newProj, ...projects]);
    toast.success("Project submitted! Waiting for Admin approval.");
    return true;
  };

  const updateProject = (id, updatedFields) => {
    setProjects(projects.map((p) => (p.id === id ? { ...p, ...updatedFields } : p)));
    toast.success("Project updated successfully!");
  };

  const rateProject = (projectId, newRating) => {
    if (!newRating) return;
    setProjects(projects.map((p) => (p.id === projectId ? { ...p, ratings: [...p.ratings, newRating] } : p)));
    toast.success(`Rated ${newRating} stars!`);
  };

  const toggleFavorite = (projectId) => {
    const userFavs = favorites[currentUser.id] || [];
    const exists = userFavs.includes(projectId);
    const updated = exists ? userFavs.filter((id) => id !== projectId) : [...userFavs, projectId];
    setFavorites({ ...favorites, [currentUser.id]: updated });
    toast.success(exists ? "Removed from favorites" : "Added to favorites!");
  };

  const updateProjectStatus = (id, status) => {
    setProjects(projects.map((p) => (p.id === id ? { ...p, status } : p)));
    toast.success(`Project ${status}!`);
  };

  const deleteProject = (id) => {
    setProjects(projects.filter((p) => p.id !== id));
    toast.success("Project deleted");
  };

  const updateProjectRatings = (id, newRatings) => {
    setProjects(projects.map((p) => (p.id === id ? { ...p, ratings: newRatings } : p)));
    toast.success("Ratings updated!");
  };

  const resetProjectRatings = (id) => {
    setProjects(projects.map((p) => (p.id === id ? { ...p, ratings: [] } : p)));
    toast.success("Ratings cleared!");
  };

  const addCommunityPost = (content) => {
    if (!content.trim()) return;
    setCommunityPosts([
      { id: Date.now(), author: currentUser.name, content: content.trim(), date: new Date().toISOString().split("T")[0] },
      ...communityPosts,
    ]);
    toast.success("Post shared with community!");
  };

  return (
    <ProjectContext.Provider
      value={{
        projects,
        favorites,
        communityPosts,
        addProject,
        updateProject,
        rateProject,
        toggleFavorite,
        updateProjectStatus,
        deleteProject,
        updateProjectRatings,
        resetProjectRatings,
        addCommunityPost,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { FeaturedContext } from "./FeaturedContext";

export const FeaturedProvider = ({ children }) => {
  const [featuredIds, setFeaturedIds] = useState(
    () => JSON.parse(localStorage.getItem("tq_featured")) || [101]
  );

  useEffect(() => {
    localStorage.setItem("tq_featured", JSON.stringify(featuredIds));
  }, [featuredIds]);

  const toggleFeatured = (projectId) => {
    const exists = featuredIds.includes(projectId);
    const updated = exists
      ? featuredIds.filter((id) => id !== projectId)
      : [...featuredIds, projectId];

    setFeaturedIds(updated);
    toast.success(exists ? "Removed from Featured" : "Marked as Featured!");
  };

  const isProjectFeatured = (projectId) => featuredIds.includes(projectId);

  return (
    <FeaturedContext.Provider value={{ featuredIds, toggleFeatured, isProjectFeatured }}>
      {children}
    </FeaturedContext.Provider>
  );
};
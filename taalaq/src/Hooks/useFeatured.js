import { useContext } from "react";
import { FeaturedContext } from "../Context/FeaturedContext";

export const useFeatured = () => {
  const context = useContext(FeaturedContext);
  if (!context) {
    throw new Error("no featured provider!");
  }
  return context;
};
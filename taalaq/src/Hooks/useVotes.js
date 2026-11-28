import { useContext } from "react";
import { VotesContext } from "../Context/VotesContext";

export const useVotes = () => {
  const context = useContext(VotesContext);
  if (!context) {
    throw new Error("no votes provider!");
  }
  return context;
};
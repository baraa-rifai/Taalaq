import { useContext } from "react";
import { MessagesContext } from "../Context/MessagesContext";

export const useMessages = () => {
  const context = useContext(MessagesContext);
  if (!context) {
    throw new Error("no messages provider!");
  }
  return context;
};
import { useContext } from "react";
import { UsersContext } from "../Context/UsersContext";

export const useUsers = () => {
  const context = useContext(UsersContext);
  if (!context) {
    throw new Error("no users provider!");
  }
  return context;
};
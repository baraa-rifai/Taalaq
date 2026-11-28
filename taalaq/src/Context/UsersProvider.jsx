import { useState } from "react";
import toast from "react-hot-toast";
import { UsersContext } from "./UsersContext";

export const UsersProvider = ({ children }) => {
  const [users, setUsers] = useState(
    () => JSON.parse(localStorage.getItem("users")) || []
  );

  const getAllUsers = () => {
    const saved = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(saved);
  };

  const toggleUserRole = (id) => {
    const current = JSON.parse(localStorage.getItem("users")) || [];
    const updated = current.map((u) => {
      if (u.id !== id) return u;
      const nextRole = u.role === "admin" ? "user" : "admin";
      return { ...u, role: nextRole };
    });
    localStorage.setItem("users", JSON.stringify(updated));
    setUsers(updated);
    toast.success("User role updated!");
  };

  const deleteUser = (id) => {
    const current = JSON.parse(localStorage.getItem("users")) || [];
    const updated = current.filter((u) => u.id !== id);
    localStorage.setItem("users", JSON.stringify(updated));
    setUsers(updated);
    toast.success("User deleted");
  };

  return (
    <UsersContext.Provider value={{ users, getAllUsers, toggleUserRole, deleteUser }}>
      {children}
    </UsersContext.Provider>
  );
};
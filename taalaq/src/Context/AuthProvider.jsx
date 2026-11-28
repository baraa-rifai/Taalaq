import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { AuthContext } from "./AuthContext";

const defaultUsers = [
  { id: 1, name: "Taalaq Admin", email: "admin@taalaq.com", password: "Admin@123", role: "admin" },
  { id: 2, name: "Baraa Al-Rifai", email: "baraa@student.com", password: "User@123", role: "user" },
  { id: 3, name: "Ahmad Khalid", email: "ahmad@student.com", password: "User@123", role: "user" },
];

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [users, setUsers] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("users"));
    if (saved && saved.length > 0) return saved;
    localStorage.setItem("users", JSON.stringify(defaultUsers));
    return defaultUsers;
  });

  const [currentUser, setCurrentUser] = useState(
    () => JSON.parse(localStorage.getItem("currentUser")) || null
  );

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const register = (formData) => {
    const { name, email, password, confirmPassword } = formData;

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      toast.error("Please fill all fields");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Invalid email format");
      return false;
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    if (!passwordRegex.test(password)) {
      toast.error("Password must be 8+ chars with uppercase, lowercase, number & symbol");
      return false;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return false;
    }

    const existingUsers = JSON.parse(localStorage.getItem("users")) || users;
    const isExist = existingUsers.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (isExist) {
      toast.error("User already exists");
      return false;
    }

    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role: "user",
    };

    const updatedUsers = [...existingUsers, newUser];
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    toast.success("Account created! Please login.");
    navigate("/login");
    return true;
  };

  const login = (email, password) => {
    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    const allUsers = JSON.parse(localStorage.getItem("users")) || users;
    const found = allUsers.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );

    if (!found) {
      toast.error("Invalid email or password");
      return;
    }

    setCurrentUser(found);
    localStorage.setItem("currentUser", JSON.stringify(found));
    toast.success(`Welcome back, ${found.name}!`);

    if (found.role === "admin") {
      navigate("/admin/dashboard");
    } else {
      navigate("/home");
    }
  };

  const updateProfile = (newName, newEmail) => {
    if (!newName.trim() || !newEmail.trim()) {
      toast.error("Name and email cannot be empty");
      return false;
    }
    const allUsers = JSON.parse(localStorage.getItem("users")) || users;
    const emailTaken = allUsers.some(
      (u) => u.id !== currentUser.id && u.email.toLowerCase() === newEmail.trim().toLowerCase()
    );
    if (emailTaken) {
      toast.error("This email is already in use");
      return false;
    }

    const updatedUser = { ...currentUser, name: newName.trim(), email: newEmail.trim().toLowerCase() };
    const updatedList = allUsers.map((u) => (u.id === currentUser.id ? updatedUser : u));

    setUsers(updatedList);
    setCurrentUser(updatedUser);
    localStorage.setItem("users", JSON.stringify(updatedList));
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));
    toast.success("Profile updated successfully!");
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
    toast.success("Logged out");
    navigate("/");
  };

  return (
    <AuthContext.Provider value={{ users, currentUser, register, login, updateProfile, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { MessagesContext } from "./MessagesContext";
import { useAuth } from "../Hooks/useAuth";

const initialMessages = [
  {
    id: 1,
    sender: "Ahmad Khalid",
    email: "ahmad@student.com",
    text: "Taalaq helped me showcase my graduation project and get great feedback from peers!",
    status: "approved",
    reply: "",
    repliedAt: "",
    date: "2026-11-27",
  },
  {
    id: 2,
    sender: "Sara Mansour",
    email: "sara@student.com",
    text: "Clean interface and super easy to publish and vote for creative student works.",
    status: "approved",
    reply: "",
    repliedAt: "",
    date: "2026-11-27",
  },
];

export const MessagesProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [messages, setMessages] = useState(
    () => JSON.parse(localStorage.getItem("tq_messages")) || initialMessages
  );

  useEffect(() => {
    localStorage.setItem("tq_messages", JSON.stringify(messages));
  }, [messages]);

  const sendMessageToAdmin = (text) => {
    if (!text || !text.trim()) {
      toast.error("Please write a message first");
      return false;
    }
    if (!currentUser) {
      toast.error("Please login first to send a message");
      return false;
    }

    const newMsg = {
      id: Date.now(),
      sender: currentUser.name,
      email: currentUser.email,
      text: text.trim(),
      status: "pending",
      reply: "",
      repliedAt: "",
      date: new Date().toISOString().split("T")[0],
    };

    setMessages((prev) => [newMsg, ...prev]);
    toast.success("Message sent to Admin!");
    return true;
  };

  const replyToMessage = (id, replyText) => {
    if (!replyText || !replyText.trim()) {
      toast.error("Please type a reply first");
      return false;
    }

    setMessages((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              reply: replyText.trim(),
              repliedAt: new Date().toISOString().split("T")[0],
            }
          : m
      )
    );
    toast.success("Reply sent!");
    return true;
  };

  const updateMessageStatus = (id, status) => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
    toast.success(`Message ${status}!`);
  };

  const deleteMessage = (id) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
    toast.success("Message deleted");
  };

  return (
    <MessagesContext.Provider
      value={{
        messages,
        sendMessageToAdmin,
        replyToMessage,
        updateMessageStatus,
        deleteMessage,
      }}
    >
      {children}
    </MessagesContext.Provider>
  );
};
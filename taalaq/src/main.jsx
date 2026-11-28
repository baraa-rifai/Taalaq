import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { ThemeProvider } from "./Context/ThemeProvider.jsx";
import { AuthProvider } from "./Context/AuthProvider.jsx";
import { UsersProvider } from "./Context/UsersProvider.jsx";
import { ProjectProvider } from "./Context/ProjectProvider.jsx";
import { VotesProvider } from "./Context/VotesProvider.jsx";
import { FeaturedProvider } from "./Context/FeaturedProvider.jsx";
import { MessagesProvider } from "./Context/MessagesProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <UsersProvider>
            <ProjectProvider>
              <VotesProvider>
                <FeaturedProvider>
                  <MessagesProvider>
                    <App />
                  </MessagesProvider>
                </FeaturedProvider>
              </VotesProvider>
            </ProjectProvider>
          </UsersProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
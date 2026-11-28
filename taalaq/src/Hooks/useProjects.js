import { useContext } from "react";
import { ProjectContext } from "../Context/ProjectContext";
export const useProjects = () => {
    const context = useContext(ProjectContext);
    if (!context) {
        throw new Error("no project provider!");
    }
    return context;
};
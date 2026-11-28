import React, { useState } from "react";
import { Box, Grid, Typography, Button } from "@mui/material";
import { Edit as EditIcon } from "@mui/icons-material";
import { useAuth } from "../../Hooks/useAuth";
import { useProjects } from "../../Hooks/useProjects";
import ProjectCard from "../../Components/ProjectCard";
import EditProjectModal from "../../Components/EditProjectModal";

export default function MyProjectsPage() {
  const { currentUser } = useAuth();
  const { projects } = useProjects();
  const [editItem, setEditItem] = useState(null);

  const myProjects = projects.filter((p) => p.authorId === currentUser?.id);

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" mb={3}>
        My Submitted Projects
      </Typography>
      <Grid container spacing={3}>
        {myProjects.map((project) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={project.id}>
            <Box sx={{ display: "flex", flexDirection: "column", height: "100%", gap: 1 }}>
              <Box sx={{ flex: 1 }}>
                <ProjectCard project={project} showStatus />
              </Box>
              <Button variant="outlined" size="small" startIcon={<EditIcon />} onClick={() => setEditItem(project)}>
                Edit Project
              </Button>
            </Box>
          </Grid>
        ))}
        {myProjects.length === 0 && (
          <Typography color="text.secondary" sx={{ p: 3 }}>
            You haven't submitted any projects yet. Click "Create New Project" to start!
          </Typography>
        )}
      </Grid>

      <EditProjectModal project={editItem} onClose={() => setEditItem(null)} />
    </Box>
  );
}
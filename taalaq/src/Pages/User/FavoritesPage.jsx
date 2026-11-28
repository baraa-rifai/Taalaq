import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import { useAuth } from "../../Hooks/useAuth";
import { useProjects } from "../../Hooks/useProjects";
import ProjectCard from "../../Components/ProjectCard";

export default function FavoritesPage() {
  const { currentUser } = useAuth();
  const { projects, favorites } = useProjects();
  const userFavIds = favorites[currentUser?.id] || [];
  const favProjects = projects.filter((p) => p.status === "approved" && userFavIds.includes(p.id));

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" mb={3}>
        My Favorite Projects
      </Typography>
      <Grid container spacing={3}>
        {favProjects.map((project) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={project.id}>
            <ProjectCard project={project} />
          </Grid>
        ))}
        {favProjects.length === 0 && (
          <Typography color="text.secondary" sx={{ p: 3 }}>
            You haven't added any projects to favorites yet.
          </Typography>
        )}
      </Grid>
    </Box>
  );
}
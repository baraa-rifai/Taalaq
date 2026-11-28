import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import { useProjects } from "../../Hooks/useProjects";
import ProjectCard from "../../Components/ProjectCard";

export default function VotePage() {
  const { projects } = useProjects();
  const approved = projects.filter((p) => p.status === "approved");

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" mb={1}>
        Vote for Your Favorite Projects
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Support outstanding projects with your vote (one vote per project).
      </Typography>
      <Grid container spacing={3}>
        {approved.map((project) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={project.id}>
            <ProjectCard project={project} showVoteButton />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
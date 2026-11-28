import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import { useProjects } from "../../Hooks/useProjects";
import { useFeatured } from "../../Hooks/useFeatured";
import ProjectCard from "../../Components/ProjectCard";

export default function FeaturedPage() {
  const { projects } = useProjects();
  const { isProjectFeatured } = useFeatured();
  const featured = projects.filter((p) => p.status === "approved" && isProjectFeatured(p.id));

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" mb={3}>
        Featured Projects 
      </Typography>
      <Grid container spacing={3}>
        {featured.map((project) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={project.id}>
            <ProjectCard project={project} />
          </Grid>
        ))}
        {featured.length === 0 && (
          <Typography color="text.secondary" sx={{ p: 3 }}>
            No featured projects selected yet.
          </Typography>
        )}
      </Grid>
    </Box>
  );
}
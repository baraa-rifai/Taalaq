import React, { useState } from "react";
import { Box, Grid, TextField, MenuItem, Stack, Typography } from "@mui/material";
import { useProjects } from "../../Hooks/useProjects";
import ProjectCard from "../../Components/ProjectCard";

export default function HomePage() {
  const { projects } = useProjects();
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const approvedProjects = projects.filter((p) => p.status === "approved");
  const filtered = approvedProjects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.authorName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "All" || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <Box>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mb={4}>
        <TextField
          label="Search projects or creators..."
          fullWidth
          size="small"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <TextField
          select
          label="Category"
          size="small"
          sx={{ minWidth: 180 }}
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <MenuItem value="All">All Categories</MenuItem>
          <MenuItem value="Web">Web</MenuItem>
          <MenuItem value="Mobile">Mobile</MenuItem>
          <MenuItem value="AI">AI</MenuItem>
          <MenuItem value="Hardware">Hardware</MenuItem>
        </TextField>
      </Stack>

      <Grid container spacing={3}>
        {filtered.map((project) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={project.id}>
            <ProjectCard project={project} />
          </Grid>
        ))}
        {filtered.length === 0 && (
          <Typography color="text.secondary" sx={{ p: 3 }}>
            No approved projects match your search.
          </Typography>
        )}
      </Grid>
    </Box>
  );
}
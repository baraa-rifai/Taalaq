import React from "react";
import {
  Box, Typography, TableContainer, Paper, Table, TableHead, TableRow,
  TableCell, TableBody, Chip, Switch
} from "@mui/material";
import { useProjects } from "../../../Hooks/useProjects";
import { useFeatured } from "../../../Hooks/useFeatured";

export default function AdminFeaturedPage() {
  const { projects } = useProjects();
  const { isProjectFeatured, toggleFeatured } = useFeatured();
  const approvedProjects = projects.filter((p) => p.status === "approved");

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" mb={3}>
        Manage Featured Projects
      </Typography>
      <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
        <Table>
          <TableHead sx={{ backgroundColor: "#e2e8f0" }}>
            <TableRow>
              <TableCell><strong>Project Title</strong></TableCell>
              <TableCell><strong>Creator</strong></TableCell>
              <TableCell><strong>Featured Status</strong></TableCell>
              <TableCell align="right"><strong>Toggle Featured</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {approvedProjects.map((p) => {
              const featured = isProjectFeatured(p.id);
              return (
                <TableRow key={p.id}>
                  <TableCell>{p.title}</TableCell>
                  <TableCell>{p.authorName}</TableCell>
                  <TableCell>
                    <Chip
                      label={featured ? "Featured" : "Standard"}
                      color={featured ? "warning" : "default"}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Switch checked={featured} onChange={() => toggleFeatured(p.id)} color="warning" />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
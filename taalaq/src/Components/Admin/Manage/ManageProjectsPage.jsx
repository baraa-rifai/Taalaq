import React from "react";
import {
  Box, Typography, TableContainer, Paper, Table, TableHead, TableRow,
  TableCell, TableBody, Chip, Button
} from "@mui/material";
import { Delete as DeleteIcon } from "@mui/icons-material";
import { useProjects } from "../../../Hooks/useProjects";

export default function ManageProjectsPage() {
  const { projects, deleteProject } = useProjects();

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" mb={3}>
        Manage All Projects ({projects.length})
      </Typography>
      <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
        <Table>
          <TableHead sx={{ backgroundColor: "#e2e8f0" }}>
            <TableRow>
              <TableCell><strong>Title</strong></TableCell>
              <TableCell><strong>Author</strong></TableCell>
              <TableCell><strong>Category</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell align="right"><strong>Delete</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {projects.map((p) => (
              <TableRow key={p.id}>
                <TableCell>{p.title}</TableCell>
                <TableCell>{p.authorName}</TableCell>
                <TableCell>{p.category}</TableCell>
                <TableCell>
                  <Chip
                    label={p.status}
                    size="small"
                    color={p.status === "approved" ? "success" : p.status === "rejected" ? "error" : "warning"}
                  />
                </TableCell>
                <TableCell align="right">
                  <Button color="error" size="small" startIcon={<DeleteIcon />} onClick={() => deleteProject(p.id)}>
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
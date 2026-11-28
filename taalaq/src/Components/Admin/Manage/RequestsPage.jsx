import React from "react";
import {
  Box, Typography, TableContainer, Paper, Table, TableHead, TableRow,
  TableCell, TableBody, Chip, Stack, Button
} from "@mui/material";
import { CheckCircle as CheckCircleIcon } from "@mui/icons-material";
import { Cancel as CancelIcon } from "@mui/icons-material";
import { useProjects } from "../../../Hooks/useProjects";

export default function RequestsPage() {
  const { projects, updateProjectStatus } = useProjects();
  const pendingProjects = projects.filter((p) => p.status === "pending");

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" mb={3}>
        Pending Project Requests ({pendingProjects.length})
      </Typography>
      <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
        <Table>
          <TableHead sx={{ backgroundColor: "#e2e8f0" }}>
            <TableRow>
              <TableCell><strong>Title</strong></TableCell>
              <TableCell><strong>Category</strong></TableCell>
              <TableCell><strong>Student</strong></TableCell>
              <TableCell><strong>Description</strong></TableCell>
              <TableCell align="right"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {pendingProjects.map((p) => (
              <TableRow key={p.id}>
                <TableCell>{p.title}</TableCell>
                <TableCell><Chip label={p.category} size="small" /></TableCell>
                <TableCell>{p.authorName}</TableCell>
                <TableCell sx={{ maxWidth: 300 }}>{p.description}</TableCell>
                <TableCell align="right">
                  <Stack direction="row" spacing={1} justifyContent="flex-end">
                    <Button
                      variant="contained"
                      color="success"
                      size="small"
                      startIcon={<CheckCircleIcon />}
                      onClick={() => updateProjectStatus(p.id, "approved")}
                    >
                      Approve
                    </Button>
                    <Button
                      variant="outlined"
                      color="error"
                      size="small"
                      startIcon={<CancelIcon />}
                      onClick={() => updateProjectStatus(p.id, "rejected")}
                    >
                      Reject
                    </Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
            {pendingProjects.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                  No pending requests right now.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
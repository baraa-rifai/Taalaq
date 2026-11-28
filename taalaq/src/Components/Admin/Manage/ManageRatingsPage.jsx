import React, { useState } from "react";
import {
  Box, Typography, TableContainer, Paper, Table, TableHead, TableRow,
  TableCell, TableBody, Stack, Rating, Button, Chip, Dialog, DialogTitle,
  DialogContent, DialogActions, Divider
} from "@mui/material";
import { Edit as EditIcon, Star as StarIcon } from "@mui/icons-material";
import { useProjects } from "../../../Hooks/useProjects";

export default function ManageRatingsPage() {
  const { projects, updateProjectRatings, resetProjectRatings } = useProjects();
  const approvedProjects = projects.filter((p) => p.status === "approved");

  const [selectedProject, setSelectedProject] = useState(null);
  const [newStarValue, setNewStarValue] = useState(5);
  const [overrideStarValue, setOverrideStarValue] = useState(5);

  const currentProject = approvedProjects.find((p) => p.id === selectedProject?.id);

  const handleOpenEdit = (project) => {
    setSelectedProject(project);
    const avg =
      project.ratings.length > 0
        ? Number((project.ratings.reduce((a, b) => a + b, 0) / project.ratings.length).toFixed(1))
        : 5;
    setOverrideStarValue(avg);
    setNewStarValue(5);
  };

  const handleAddRating = () => {
    if (!currentProject || !newStarValue) return;
    updateProjectRatings(currentProject.id, [...currentProject.ratings, newStarValue]);
  };

  const handleRemoveSingleRating = (indexToRemove) => {
    if (!currentProject) return;
    const updated = currentProject.ratings.filter((_, idx) => idx !== indexToRemove);
    updateProjectRatings(currentProject.id, updated);
  };

  const handleSetDirectRating = () => {
    if (!currentProject || !overrideStarValue) return;
    updateProjectRatings(currentProject.id, [overrideStarValue]);
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" mb={3}>
        Manage Project Ratings
      </Typography>
      <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Project</strong></TableCell>
              <TableCell><strong>Average Rating</strong></TableCell>
              <TableCell><strong>Individual Ratings</strong></TableCell>
              <TableCell><strong>Total Reviews</strong></TableCell>
              <TableCell align="right"><strong>Action</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {approvedProjects.map((p) => {
              const avg =
                p.ratings.length > 0
                  ? Number((p.ratings.reduce((a, b) => a + b, 0) / p.ratings.length).toFixed(1))
                  : 0;
              return (
                <TableRow key={p.id}>
                  <TableCell>{p.title}</TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Rating value={avg} precision={0.5} readOnly size="small" />
                      <Typography variant="body2">({avg})</Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                      {p.ratings.length > 0 ? (
                        p.ratings.map((r, idx) => (
                          <Chip
                            key={idx}
                            label={`${r} ★`}
                            size="small"
                            onDelete={() =>
                              updateProjectRatings(
                                p.id,
                                p.ratings.filter((_, i) => i !== idx)
                              )
                            }
                          />
                        ))
                      ) : (
                        <Typography variant="caption" color="text.secondary">
                          No ratings
                        </Typography>
                      )}
                    </Stack>
                  </TableCell>
                  <TableCell>{p.ratings.length}</TableCell>
                  <TableCell align="right">
                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                      <Button
                        variant="outlined"
                        color="primary"
                        size="small"
                        startIcon={<EditIcon />}
                        onClick={() => handleOpenEdit(p)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="outlined"
                        color="warning"
                        size="small"
                        onClick={() => resetProjectRatings(p.id)}
                      >
                        Reset
                      </Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={Boolean(currentProject)} onClose={() => setSelectedProject(null)} fullWidth maxWidth="xs">
        <DialogTitle>Edit Ratings — {currentProject?.title}</DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ mt: 1 }}>
            <Box>
              <Typography variant="subtitle2" gutterBottom>
                Set Direct Rating (Overrides All)
              </Typography>
              <Stack direction="row" spacing={2} alignItems="center">
                <Rating
                  value={overrideStarValue}
                  precision={0.5}
                  onChange={(_, val) => val && setOverrideStarValue(val)}
                />
                <Button variant="contained" size="small" onClick={handleSetDirectRating}>
                  Set
                </Button>
              </Stack>
            </Box>

            <Divider />

            <Box>
              <Typography variant="subtitle2" gutterBottom>
                Add a Rating
              </Typography>
              <Stack direction="row" spacing={2} alignItems="center">
                <Rating
                  value={newStarValue}
                  precision={0.5}
                  onChange={(_, val) => val && setNewStarValue(val)}
                />
                <Button variant="outlined" size="small" onClick={handleAddRating}>
                  Add
                </Button>
              </Stack>
            </Box>

            <Divider />

            <Box>
              <Typography variant="subtitle2" gutterBottom>
                Current Individual Ratings ({currentProject?.ratings.length || 0})
              </Typography>
              <Stack direction="row" spacing={0.8} flexWrap="wrap" useFlexGap>
                {currentProject?.ratings.length > 0 ? (
                  currentProject.ratings.map((r, idx) => (
                    <Chip
                      key={idx}
                      icon={<StarIcon fontSize="small" />}
                      label={r}
                      onDelete={() => handleRemoveSingleRating(idx)}
                    />
                  ))
                ) : (
                  <Typography variant="caption" color="text.secondary">
                    No ratings yet.
                  </Typography>
                )}
              </Stack>
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setSelectedProject(null)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
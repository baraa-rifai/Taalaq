import React, { useState, useEffect } from "react";
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Stack, TextField, MenuItem, Button
} from "@mui/material";
import { useProjects } from "../Hooks/useProjects";

export default function EditProjectModal({ project, onClose }) {
  const { updateProject } = useProjects();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Web");

  useEffect(() => {
    if (project) {
      setTitle(project.title);
      setDescription(project.description);
      setCategory(project.category);
    }
  }, [project]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    updateProject(project.id, { title: title.trim(), description: description.trim(), category });
    onClose();
  };

  return (
    <Dialog open={Boolean(project)} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit Project Details</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Stack spacing={2.5} sx={{ mt: 1 }}>
            <TextField label="Project Title" fullWidth value={title} onChange={(e) => setTitle(e.target.value)} />
            <TextField select label="Category" fullWidth value={category} onChange={(e) => setCategory(e.target.value)}>
              <MenuItem value="Web">Web Development</MenuItem>
              <MenuItem value="Mobile">Mobile App</MenuItem>
              <MenuItem value="AI">Artificial Intelligence</MenuItem>
              <MenuItem value="Hardware">Hardware & IoT</MenuItem>
            </TextField>
            <TextField label="Short Description" multiline rows={3} fullWidth value={description} onChange={(e) => setDescription(e.target.value)} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">Update Project</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
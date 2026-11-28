import React, { useState } from "react";
import {
  Container, Paper, Stack, Typography, Divider, TextField, MenuItem, Button, Box, Chip
} from "@mui/material";
import { Add as AddCircleOutlineIcon, Image as ImageIcon, AttachFile as AttachFileIcon } from "@mui/icons-material";
import { useProjects } from "../../Hooks/useProjects";
import { useNavigate } from "react-router-dom";

export default function CreateProjectPage() {
  const navigate = useNavigate();
  const { addProject } = useProjects();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Web");
  const [imagePreview, setImagePreview] = useState("");
  const [fileName, setFileName] = useState("");
  const [fileUrl, setFileUrl] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxWidth = 450;
        const scale = maxWidth / img.width;
        canvas.width = maxWidth;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressedBase64 = canvas.toDataURL("image/jpeg", 0.7);
        setImagePreview(compressedBase64);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setFileName(file.name);
    setFileUrl(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = addProject(title, description, category, imagePreview, fileName, fileUrl);
    if (ok) {
      navigate("/my-projects");
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Stack direction="row" alignItems="center" spacing={1} mb={2}>
          <AddCircleOutlineIcon color="primary" fontSize="large" />
          <Typography variant="h5" fontWeight="bold">
            Create New Project
          </Typography>
        </Stack>
        <Divider sx={{ mb: 3 }} />

        <form onSubmit={handleSubmit}>
          <Stack spacing={2.5}>
            <TextField
              label="Project Title"
              fullWidth
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              helperText="Project title must be unique across Taalaq"
            />
            <TextField select label="Category" fullWidth value={category} onChange={(e) => setCategory(e.target.value)}>
              <MenuItem value="Web">Web Development</MenuItem>
              <MenuItem value="Mobile">Mobile App</MenuItem>
              <MenuItem value="AI">Artificial Intelligence</MenuItem>
              <MenuItem value="Hardware">Hardware & IoT</MenuItem>
            </TextField>
            <TextField
              label="Short Description"
              multiline
              rows={3}
              fullWidth
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Button variant="outlined" component="label" fullWidth startIcon={<ImageIcon />}>
                Upload Cover Image
                <input type="file" hidden accept="image/*" onChange={handleImageChange} />
              </Button>

              <Button variant="outlined" color="secondary" component="label" fullWidth startIcon={<AttachFileIcon />}>
                Attach Project File
                <input type="file" hidden accept=".pdf,.zip,.rar,.doc,.docx,.ppt,.pptx" onChange={handleFileChange} />
              </Button>
            </Stack>

            {imagePreview && (
              <Box sx={{ textAlign: "center" }}>
                <img
                  src={imagePreview}
                  alt="Preview"
                  style={{ width: "100%", maxHeight: 180, objectFit: "cover", borderRadius: 10 }}
                />
              </Box>
            )}

            {fileName && (
              <Chip
                icon={<AttachFileIcon />}
                label={`Attached: ${fileName}`}
                onDelete={() => {
                  setFileName("");
                  setFileUrl("");
                }}
                color="secondary"
                variant="outlined"
              />
            )}

            <Button type="submit" variant="contained" size="large" fullWidth>
              Submit Project for Approval
            </Button>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
}
import React from "react";
import { Box, Container, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box component="footer" sx={{ backgroundColor: "#0f172a", color: "#94a3b8", py: 3, textAlign: "center" }}>
      <Container maxWidth="lg">
        <Typography variant="body2">
          © {new Date().getFullYear()} Taalaq Student Showcase Platform.
        </Typography>
      </Container>
    </Box>
  );
}
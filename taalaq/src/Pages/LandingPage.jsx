import React from "react";
import {
  Box, Button, Container, Typography, Stack, AppBar, Toolbar, Grid, Paper, IconButton
} from "@mui/material";
import { DarkMode as DarkModeIcon } from "@mui/icons-material";
import { LightMode as LightModeIcon } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useMessages } from "../Hooks/useMessages";
import { useThemeMode } from "../Hooks/useThemeMode";
import Footer from "../Components/Layout/Footer";

export default function LandingPage() {
  const navigate = useNavigate();
  const { messages } = useMessages();
  const { mode, toggleTheme } = useThemeMode();

  const approvedReviews = messages.filter((m) => m.status === "approved");

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Box sx={{ background: "linear-gradient(135deg, #0f172a 0%, #2354db 100%)", color: "#fff", pb: 8 }}>
        <AppBar position="static" elevation={0} sx={{ background: "transparent", py: 1 }}>
          <Container maxWidth="lg">
            <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
              <Stack direction="row" alignItems="center" spacing={1}>
  <Box
    component="img"
    src="/taalaqlogo.png"
    alt="Taalaq Logo"
    sx={{ width: 44,
      height: 44,
      borderRadius: "50%",
      objectFit: "cover",
      flexShrink: 0, }}
  />
  <Typography variant="h5" fontWeight="bold">Taalaq</Typography>
</Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <IconButton onClick={toggleTheme} sx={{ color: "#facc15" }}>
                  {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
                </IconButton>
                <Button variant="outlined" sx={{ color: "#fff", borderColor: "rgba(255,255,255,0.4)" }} onClick={() => navigate("/login")}>
                  Login
                </Button>
              </Stack>
            </Toolbar>
          </Container>
        </AppBar>

        <Container maxWidth="md" sx={{ textAlign: "center", pt: 6, pb: 3 }}>
          <Typography variant="h2" fontWeight="800" gutterBottom sx={{ fontSize: { xs: "2.3rem", md: "3.5rem" } }}>
            Welcome to Taalaq
          </Typography>
          <Typography variant="h6" sx={{ color: "#cbd5e1", maxWidth: 600, mx: "auto", mb: 4, fontWeight: 400 }}>
            Your favorite place to publish your creative work, showcase your projects, and shine among peers.
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center">
            <Button variant="contained" size="large" onClick={() => navigate("/register")} sx={{ px: 4, fontWeight: "bold", backgroundColor: "#38bdf8", color: "#0f172a" }}>
              Join Us
            </Button>
            <Button variant="outlined" size="large" onClick={() => navigate("/login")} sx={{ px: 4, fontWeight: "bold", color: "#fff", borderColor: "#fff" }}>
              Continue Your Journey
            </Button>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6, flex: 1 }}>
        <Grid container spacing={3} mb={6}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper sx={{ p: 3, height: "100%", borderRadius: 3 }}>
              <Typography variant="h6" fontWeight="bold" color="primary" gutterBottom>About Taalaq</Typography>
              <Typography variant="body2" color="text.secondary">
                An interactive student portfolio platform to upload projects, attach files, receive ratings, and compete for community votes.
              </Typography>
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper sx={{ p: 3, height: "100%", borderRadius: 3 }}>
              <Typography variant="h6" fontWeight="bold" color="primary" gutterBottom>Key Features</Typography>
              <Typography variant="body2" color="text.secondary">
                • Upload Project Images & Files • Fair Voting & Star Ratings • Admin Moderation & Featured Showcase
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        <Typography variant="h5" fontWeight="bold" mb={2.5}>Student Feedback & Reviews</Typography>
        <Grid container spacing={2.5}>
          {approvedReviews.map((r) => (
            <Grid size={{ xs: 12, md: 6 }} key={r.id}>
              <Paper sx={{ p: 2.5, borderRadius: 3 }}>
                <Typography variant="body2" fontStyle="italic" mb={1}>"{r.text}"</Typography>
                <Typography variant="caption" fontWeight="bold" color="primary">— {r.sender}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Footer />
    </Box>
  );
}
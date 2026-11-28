import React, { useState } from "react";
import {
  AppBar, Toolbar, Typography, Button, Container, Stack, IconButton, Box,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField
} from "@mui/material";
import { Logout as LogoutIcon } from "@mui/icons-material";
import { Edit as EditIcon } from "@mui/icons-material";
import { DarkMode as DarkModeIcon } from "@mui/icons-material";
import { LightMode as LightModeIcon } from "@mui/icons-material";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../Hooks/useAuth";
import { useThemeMode } from "../../Hooks/useThemeMode";

export default function Header() {
  const { currentUser, updateProfile, logout } = useAuth();
  const { mode, toggleTheme } = useThemeMode();

  const [openProfile, setOpenProfile] = useState(false);
  const [name, setName] = useState(currentUser?.name || "");
  const [email, setEmail] = useState(currentUser?.email || "");

  const handleOpenProfile = () => {
    setName(currentUser?.name || "");
    setEmail(currentUser?.email || "");
    setOpenProfile(true);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const ok = updateProfile(name, email);
    if (ok) setOpenProfile(false);
  };

  const navItems = [
    { path: "/home", label: "Home" },
    { path: "/featured", label: "Featured" },
    { path: "/vote", label: "Vote" },
    { path: "/favorites", label: "Favorites" },
    { path: "/community", label: "My Community" },
    { path: "/my-projects", label: "My Projects" },
    { path: "/create-project", label: "Create New Project" },
  ];

  return (
    <>
      <AppBar position="sticky" sx={{ backgroundColor: "#0f172a" }}>
        <Container maxWidth="xl">
          <Toolbar sx={{ flexWrap: "wrap", justifyContent: "space-between", py: 1, gap: 1 }}>
            <Stack direction="row" alignItems="center" spacing={1.2}>
              <Box
                component="img"
                src="/taalaqlogo.png"
                alt="Taalaq Logo"
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  objectFit: "cover",
                  flexShrink: 0,
                }}
              />
              <Typography variant="h6" fontWeight="bold">
                Taalaq
              </Typography>
            </Stack>

            <Stack direction="row" spacing={0.5} flexWrap="wrap">
              {navItems.map((item) => (
                <Button
                  key={item.path}
                  component={NavLink}
                  to={item.path}
                  sx={{
                    color: "#e2e8f0",
                    borderRadius: 0,
                    "&.active": {
                      color: "#38bdf8",
                      fontWeight: "bold",
                      borderBottom: "2px solid #38bdf8",
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Stack>

            <Stack direction="row" spacing={1} alignItems="center">
              <IconButton onClick={toggleTheme} sx={{ color: "#facc15" }}>
                {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
              </IconButton>

              <Button
                size="small"
                startIcon={<EditIcon fontSize="small" />}
                onClick={handleOpenProfile}
                sx={{ color: "#38bdf8", textTransform: "none" }}
              >
                {currentUser?.name}
              </Button>

              <Button variant="outlined" color="error" size="small" startIcon={<LogoutIcon />} onClick={logout}>
                Logout
              </Button>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      <Dialog open={openProfile} onClose={() => setOpenProfile(false)} fullWidth maxWidth="xs">
        <DialogTitle>Edit Profile Information</DialogTitle>
        <form onSubmit={handleSaveProfile}>
          <DialogContent>
            <Stack spacing={2.5} sx={{ mt: 1 }}>
              <TextField label="Full Name" fullWidth value={name} onChange={(e) => setName(e.target.value)} />
              <TextField label="Email Address" type="email" fullWidth value={email} onChange={(e) => setEmail(e.target.value)} />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setOpenProfile(false)}>Cancel</Button>
            <Button type="submit" variant="contained">Save Changes</Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
}
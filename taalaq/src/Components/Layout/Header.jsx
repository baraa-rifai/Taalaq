import React, { useState } from "react";
import {
  AppBar, Toolbar, Typography, Button, Container, Stack, IconButton, Box,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField, Menu, MenuItem
} from "@mui/material";
import {
  Logout as LogoutIcon,
  Edit as EditIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
  Menu as MenuIcon
} from "@mui/icons-material";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../Hooks/useAuth";
import { useThemeMode } from "../../Hooks/useThemeMode";

export default function Header() {
  const { currentUser, updateProfile, logout } = useAuth();
  const { mode, toggleTheme } = useThemeMode();

  const [openProfile, setOpenProfile] = useState(false);
  const [name, setName] = useState(currentUser?.name || "");
  const [email, setEmail] = useState(currentUser?.email || "");
  const [anchorEl, setAnchorEl] = useState(null);

  const handleOpenMenu = (e) => setAnchorEl(e.currentTarget);
  const handleCloseMenu = () => setAnchorEl(null);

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
      <AppBar position="sticky" sx={{ backgroundColor: "#0f172a", width: "100%" }}>
        <Container maxWidth="xl" disableGutters sx={{ px: { xs: 1.5, sm: 2.5, md: 3 } }}>
          <Toolbar
            disableGutters
            sx={{
              flexWrap: { xs: "nowrap", md: "wrap" },
              justifyContent: "space-between",
              alignItems: "center",
              minHeight: { xs: 56, sm: 64 },
              py: { md: 0.75 },
              gap: { xs: 0.75, md: 1 },
            }}
          >
            <Stack direction="row" alignItems="center" spacing={1} sx={{ flexShrink: 0 }}>
              <IconButton
                color="inherit"
                onClick={handleOpenMenu}
                sx={{ display: { xs: "inline-flex", md: "none" }, p: 0.75 }}
              >
                <MenuIcon />
              </IconButton>

              <Box
                component="img"
                src="/taalaqlogo.png"
                alt="Taalaq Logo"
                sx={{
                  width: { xs: 36, sm: 44 },
                  height: { xs: 36, sm: 44 },
                  borderRadius: "50%",
                  objectFit: "cover",
                  flexShrink: 0,
                }}
              />
              <Typography
                variant="h6"
                fontWeight="bold"
                sx={{ fontSize: { xs: "1rem", sm: "1.15rem", lg: "1.25rem" } }}
              >
                Taalaq
              </Typography>
            </Stack>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleCloseMenu}
              sx={{ display: { xs: "block", md: "none" } }}
            >
              {navItems.map((item) => (
                <MenuItem
                  key={item.path}
                  component={NavLink}
                  to={item.path}
                  onClick={handleCloseMenu}
                  sx={{
                    "&.active": {
                      color: "#0284c7",
                      fontWeight: "bold",
                    },
                  }}
                >
                  {item.label}
                </MenuItem>
              ))}
            </Menu>

            <Stack
              direction="row"
              spacing={{ md: 0.25, lg: 0.5 }}
              flexWrap="wrap"
              justifyContent="center"
              sx={{ display: { xs: "none", md: "flex" } }}
            >
              {navItems.map((item) => (
                <Button
                  key={item.path}
                  component={NavLink}
                  to={item.path}
                  sx={{
                    color: "#e2e8f0",
                    borderRadius: 0,
                    px: { md: 0.9, lg: 1.5 },
                    fontSize: { md: "0.78rem", lg: "0.875rem" },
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

            <Stack direction="row" spacing={{ xs: 0.5, sm: 1 }} alignItems="center" sx={{ flexShrink: 0 }}>
              <IconButton onClick={toggleTheme} sx={{ color: "#facc15", p: { xs: 0.6, sm: 1 } }}>
                {mode === "light" ? <DarkModeIcon fontSize="small" /> : <LightModeIcon fontSize="small" />}
              </IconButton>

              <Button
                size="small"
                startIcon={<EditIcon fontSize="small" />}
                onClick={handleOpenProfile}
                sx={{
                  color: "#38bdf8",
                  textTransform: "none",
                  minWidth: "auto",
                  px: { xs: 0.75, md: 1, lg: 1.5 },
                  fontSize: { xs: "0.75rem", md: "0.78rem", lg: "0.875rem" },
                }}
              >
                {currentUser?.name}
              </Button>

              <Button
                variant="outlined"
                color="error"
                size="small"
                startIcon={<LogoutIcon fontSize="small" />}
                onClick={logout}
                sx={{
                  minWidth: "auto",
                  px: { xs: 0.75, md: 1, lg: 1.5 },
                  fontSize: { xs: "0.75rem", md: "0.78rem", lg: "0.875rem" },
                }}
              >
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

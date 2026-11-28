import React, { useState } from "react";
import {
  Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText,
  Typography, Divider, Stack, Badge, Box, IconButton, Tooltip
} from "@mui/material";
import { PendingActions as PendingActionsIcon } from "@mui/icons-material";
import { FolderSpecial as FolderSpecialIcon } from "@mui/icons-material";
import { Star as StarIcon } from "@mui/icons-material";
import { HowToVote as HowToVoteIcon } from "@mui/icons-material";
import { Grade as GradeIcon } from "@mui/icons-material";
import { People as PeopleIcon } from "@mui/icons-material";
import { Mail as MailIcon } from "@mui/icons-material";
import { Logout as LogoutIcon } from "@mui/icons-material";
import { DarkMode as DarkModeIcon } from "@mui/icons-material";
import { LightMode as LightModeIcon } from "@mui/icons-material";
import { ChevronLeft as ChevronLeftIcon, ChevronRight as ChevronRightIcon } from "@mui/icons-material";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../../Hooks/useAuth";
import { useProjects } from "../../../Hooks/useProjects";
import { useMessages } from "../../../Hooks/useMessages";
import { useThemeMode } from "../../../Hooks/useThemeMode";

const expandedWidth = 250;
const collapsedWidth = 76;

export default function AdminSidebar({ mobileOpen, onClose }) {
  const { logout } = useAuth();
  const { projects } = useProjects();
  const { messages } = useMessages();
  const { mode, toggleTheme } = useThemeMode();

  const [collapsed, setCollapsed] = useState(false);

  const pendingCount = projects.filter((p) => p.status === "pending").length;
  const pendingMsgs = messages.filter((m) => m.status === "pending").length;
  const currentWidth = collapsed ? collapsedWidth : expandedWidth;

  const menuItems = [
    {
      path: "/admin/dashboard",
      label: "Requests",
      icon: (
        <Badge badgeContent={pendingCount} color="warning">
          <PendingActionsIcon />
        </Badge>
      ),
    },
    { path: "/admin/projects", label: "Manage Projects", icon: <FolderSpecialIcon /> },
    { path: "/admin/featured", label: "Featured", icon: <StarIcon /> },
    { path: "/admin/votes", label: "Vote Results", icon: <HowToVoteIcon /> },
    { path: "/admin/ratings", label: "Manage Ratings", icon: <GradeIcon /> },
    { path: "/admin/users", label: "Manage Users", icon: <PeopleIcon /> },
    {
      path: "/admin/messages",
      label: "Messages",
      icon: (
        <Badge badgeContent={pendingMsgs} color="info">
          <MailIcon />
        </Badge>
      ),
    },
  ];

  const drawerContent = (isMobile = false) => {
    const isMini = !isMobile && collapsed;

    return (
      <Box sx={{ display: "flex", flexDirection: "column", height: "100%", overflowX: "hidden" }}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent={isMini ? "center" : "space-between"}
          sx={{ p: isMini ? 2 : 3, minHeight: 84 }}
        >
          <Stack direction="row" alignItems="center" spacing={1.2} sx={{ minWidth: 0 }}>
            <Box
              component="img"
              src="/taalaqlogo.png"
              alt="Taalaq Logo"
              sx={{
                width: isMini ? 38 : 44,
                height: isMini ? 38 : 44,
                borderRadius: "50%",
                objectFit: "cover",
                flexShrink: 0,
              }}
            />
            {!isMini && (
              <Box sx={{ whiteSpace: "nowrap" }}>
                <Typography variant="h6" fontWeight="bold" lineHeight={1.2}>
                  Taalaq
                </Typography>
                <Typography variant="caption" sx={{ color: "#94a3b8" }}>
                  Admin Control Panel
                </Typography>
              </Box>
            )}
          </Stack>

          {!isMini && (
            <Stack direction="row" alignItems="center" spacing={0.5}>
              <IconButton onClick={toggleTheme} sx={{ color: "#facc15" }} size="small">
                {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
              </IconButton>
              {!isMobile && (
                <Tooltip title="Collapse sidebar">
                  <IconButton
                    onClick={() => setCollapsed(true)}
                    sx={{ color: "#cbd5e1" }}
                    size="small"
                  >
                    <ChevronLeftIcon />
                  </IconButton>
                </Tooltip>
              )}
            </Stack>
          )}
        </Stack>

        {isMini && (
          <Stack alignItems="center" spacing={0.5} pb={1.5}>
            <Tooltip title="Expand sidebar" placement="right">
              <IconButton
                onClick={() => setCollapsed(false)}
                sx={{
                  color: "#38bdf8",
                  backgroundColor: "rgba(56, 189, 248, 0.1)",
                  "&:hover": { backgroundColor: "rgba(56, 189, 248, 0.2)" },
                }}
                size="small"
              >
                <ChevronRightIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title={mode === "light" ? "Dark mode" : "Light mode"} placement="right">
              <IconButton onClick={toggleTheme} sx={{ color: "#facc15" }} size="small">
                {mode === "light" ? <DarkModeIcon fontSize="small" /> : <LightModeIcon fontSize="small" />}
              </IconButton>
            </Tooltip>
          </Stack>
        )}

        <Divider sx={{ borderColor: "rgba(255,255,255,0.1)" }} />

        <List sx={{ flex: 1, pt: 2 }}>
          {menuItems.map((item) => (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <Tooltip title={isMini ? item.label : ""} placement="right" arrow>
                <ListItemButton
                  component={NavLink}
                  to={item.path}
                  onClick={onClose}
                  sx={{
                    mx: 1,
                    px: isMini ? 1.5 : 2,
                    justifyContent: isMini ? "center" : "flex-start",
                    borderRadius: 2,
                    color: "#cbd5e1",
                    "&.active": {
                      backgroundColor: "rgba(56, 189, 248, 0.15)",
                      color: "#38bdf8",
                    },
                    "&:hover": { backgroundColor: "rgba(255,255,255,0.08)" },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      color: "inherit",
                      minWidth: isMini ? 0 : 40,
                      justifyContent: "center",
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  {!isMini && (
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{ noWrap: true }}
                    />
                  )}
                </ListItemButton>
              </Tooltip>
            </ListItem>
          ))}
        </List>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.1)" }} />

        <List>
          <ListItem disablePadding>
            <Tooltip title={isMini ? "Logout" : ""} placement="right" arrow>
              <ListItemButton
                onClick={logout}
                sx={{
                  mx: 1,
                  my: 1,
                  px: isMini ? 1.5 : 2,
                  justifyContent: isMini ? "center" : "flex-start",
                  borderRadius: 2,
                  color: "#f87171",
                }}
              >
                <ListItemIcon
                  sx={{
                    color: "#f87171",
                    minWidth: isMini ? 0 : 40,
                    justifyContent: "center",
                  }}
                >
                  <LogoutIcon />
                </ListItemIcon>
                {!isMini && <ListItemText primary="Logout" primaryTypographyProps={{ noWrap: true }} />}
              </ListItemButton>
            </Tooltip>
          </ListItem>
        </List>
      </Box>
    );
  };

  return (
    <Box
      component="nav"
      sx={{
        width: { md: currentWidth },
        flexShrink: { md: 0 },
        transition: "width 0.25s ease",
      }}
    >
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: expandedWidth,
            backgroundColor: "#0f172a",
            color: "#fff",
          },
        }}
      >
        {drawerContent(true)}
      </Drawer>

      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": {
            width: currentWidth,
            backgroundColor: "#0f172a",
            color: "#fff",
            transition: "width 0.25s ease",
            overflowX: "hidden",
          },
        }}
        open
      >
        {drawerContent(false)}
      </Drawer>
    </Box>
  );
}
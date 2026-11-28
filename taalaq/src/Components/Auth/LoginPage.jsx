import React, { useState } from "react";
import { Box, Button, Container, Paper, TextField, Typography, Link, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Hooks/useAuth";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)",
        display: "flex",
        alignItems: "center",
        py: 4,
      }}
    >
      <Container maxWidth="xs">
        <Paper elevation={6} sx={{ p: 4, borderRadius: 3 }}>
          <Stack alignItems="center" spacing={1} mb={3}>
            <Box
              component="img"
              src="/taalaqlogo.png"
              alt="Taalaq Logo"
              sx={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                objectFit: "cover",
                flexShrink: 0,
              }}
            />
            <Typography variant="h5" fontWeight="bold">
              Welcome Back
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Sign in to continue your journey on Taalaq
            </Typography>
          </Stack>

          <form onSubmit={handleSubmit}>
            <Stack spacing={2.2}>
              <TextField
                label="Email Address"
                type="email"
                fullWidth
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <TextField
                label="Password"
                type="password"
                fullWidth
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Button type="submit" variant="contained" size="large" fullWidth sx={{ py: 1.3, fontWeight: "bold" }}>
                Login
              </Button>
            </Stack>
          </form>

          <Typography variant="body2" align="center" sx={{ mt: 3 }}>
            New to Taalaq?{" "}
            <Link component="button" variant="body2" fontWeight="bold" onClick={() => navigate("/register")}>
              Join Us
            </Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
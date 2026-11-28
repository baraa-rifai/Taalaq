import React, { useState } from "react";
import { Box, Button, Container, Paper, TextField, Typography, Link, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Hooks/useAuth";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    register(formData);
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
              Join Taalaq
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Create your account to start publishing
            </Typography>
          </Stack>

          <form onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                label="Full Name"
                name="name"
                fullWidth
                value={formData.name}
                onChange={handleChange}
              />
              <TextField
                label="Email Address"
                name="email"
                type="email"
                fullWidth
                value={formData.email}
                onChange={handleChange}
              />
              <TextField
                label="Password"
                name="password"
                type="password"
                helperText="Min 8 chars, uppercase, lowercase, number & symbol"
                fullWidth
                value={formData.password}
                onChange={handleChange}
              />
              <TextField
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                fullWidth
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              <Button type="submit" variant="contained" size="large" fullWidth sx={{ py: 1.3, fontWeight: "bold" }}>
                Create Account
              </Button>
            </Stack>
          </form>

          <Typography variant="body2" align="center" sx={{ mt: 3 }}>
            Already have an account?{" "}
            <Link component="button" variant="body2" fontWeight="bold" onClick={() => navigate("/login")}>
              Continue Your Journey
            </Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
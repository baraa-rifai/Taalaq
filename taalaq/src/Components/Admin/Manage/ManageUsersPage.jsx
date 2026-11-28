import React, { useEffect } from "react";
import {
  Box, Typography, TableContainer, Paper, Table, TableHead, TableRow,
  TableCell, TableBody, Chip, Button, Stack
} from "@mui/material";
import { SwapHoriz as SwapHorizIcon } from "@mui/icons-material";
import { useUsers } from "../../../Hooks/useUsers";
import { useAuth } from "../../../Hooks/useAuth";

export default function ManageUsersPage() {
  const { users, getAllUsers, toggleUserRole, deleteUser } = useUsers();
  const { currentUser } = useAuth();

  useEffect(() => {
    getAllUsers();
  }, []);

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" mb={3}>
        Manage Users ({users.length})
      </Typography>
      <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Name</strong></TableCell>
              <TableCell><strong>Email</strong></TableCell>
              <TableCell><strong>Role</strong></TableCell>
              <TableCell align="right"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((u) => (
              <TableRow key={u.id}>
                <TableCell>{u.name}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>
                  <Chip label={u.role} size="small" color={u.role === "admin" ? "secondary" : "default"} />
                </TableCell>
                <TableCell align="right">
                  {u.id !== currentUser?.id && (
                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<SwapHorizIcon />}
                        onClick={() => toggleUserRole(u.id)}
                      >
                        Make {u.role === "admin" ? "User" : "Admin"}
                      </Button>
                      <Button color="error" size="small" onClick={() => deleteUser(u.id)}>
                        Remove
                      </Button>
                    </Stack>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
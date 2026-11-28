import React, { useState } from "react";
import {
  Box,
  Typography,
  Stack,
  Paper,
  Button,
  Chip,
  TextField,
} from "@mui/material";
import {
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Delete as DeleteIcon,
  Reply as ReplyIcon,
} from "@mui/icons-material";
import { useMessages } from "../../../Hooks/useMessages";

export default function MessagesPage() {
  const { messages, replyToMessage, updateMessageStatus, deleteMessage } = useMessages();
  const [replies, setReplies] = useState({});

  const handleReplyChange = (id, value) => {
    setReplies((prev) => ({ ...prev, [id]: value }));
  };

  const handleSendReply = (id) => {
    const text = replies[id] || "";
    const ok = replyToMessage(id, text);
    if (ok) {
      setReplies((prev) => ({ ...prev, [id]: "" }));
    }
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" mb={3}>
        User Messages & Reviews ({messages.length})
      </Typography>
      <Stack spacing={2}>
        {messages.map((m) => (
          <Paper key={m.id} sx={{ p: 3, borderRadius: 3 }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              flexWrap="wrap"
              gap={1}
              mb={1}
            >
              <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                <Typography variant="subtitle1" fontWeight="bold">
                  {m.sender} ({m.email})
                </Typography>
                <Chip
                  label={m.status || "pending"}
                  size="small"
                  color={
                    m.status === "approved"
                      ? "success"
                      : m.status === "rejected"
                      ? "error"
                      : "warning"
                  }
                />
              </Stack>
              <Typography variant="caption" color="text.secondary">
                {m.date}
              </Typography>
            </Stack>

            <Typography variant="body2" sx={{ mb: 2 }}>
              {m.text}
            </Typography>

            {m.reply && (
              <Box
                sx={{
                  p: 1.5,
                  mb: 2,
                  borderRadius: 2,
                  bgcolor: "action.hover",
                }}
              >
                <Typography variant="caption" fontWeight="bold" color="primary">
                  Admin Reply ({m.repliedAt || "Replied"}):
                </Typography>
                <Typography variant="body2">{m.reply}</Typography>
              </Box>
            )}

            <Stack direction={{ xs: "column", sm: "row" }} spacing={1} mb={2}>
              <TextField
                size="small"
                fullWidth
                placeholder="Write a reply to this user..."
                value={replies[m.id] || ""}
                onChange={(e) => handleReplyChange(m.id, e.target.value)}
              />
              <Button
                variant="contained"
                size="small"
                startIcon={<ReplyIcon />}
                onClick={() => handleSendReply(m.id)}
              >
                Reply
              </Button>
            </Stack>

            <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
              <Button
                variant="contained"
                color="success"
                size="small"
                startIcon={<CheckCircleIcon />}
                onClick={() => updateMessageStatus(m.id, "approved")}
              >
                Approve Review
              </Button>
              <Button
                variant="outlined"
                color="warning"
                size="small"
                startIcon={<CancelIcon />}
                onClick={() => updateMessageStatus(m.id, "rejected")}
              >
                Reject
              </Button>
              <Button
                color="error"
                size="small"
                startIcon={<DeleteIcon />}
                onClick={() => deleteMessage(m.id)}
              >
                Delete
              </Button>
            </Stack>
          </Paper>
        ))}
        {messages.length === 0 && (
          <Typography color="text.secondary">No messages received yet.</Typography>
        )}
      </Stack>
    </Box>
  );
}
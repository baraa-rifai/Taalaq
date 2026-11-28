import React, { useState } from "react";
import {
  Box,
  Grid,
  Typography,
  Paper,
  TextField,
  Button,
  Stack,
  Avatar,
  Chip,
  Divider,
} from "@mui/material";
import { Send as SendIcon } from "@mui/icons-material";
import { useProjects } from "../../Hooks/useProjects";
import { useMessages } from "../../Hooks/useMessages";
import { useAuth } from "../../Hooks/useAuth";

export default function CommunityPage() {
  const { communityPosts, addCommunityPost } = useProjects();
  const { messages, sendMessageToAdmin } = useMessages();
  const { currentUser } = useAuth();

  const [postContent, setPostContent] = useState("");
  const [adminMsg, setAdminMsg] = useState("");

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!postContent.trim()) return;
    addCommunityPost(postContent);
    setPostContent("");
  };

  const handleAdminMsgSubmit = (e) => {
    e.preventDefault();
    const sent = sendMessageToAdmin(adminMsg);
    if (sent) {
      setAdminMsg("");
    }
  };

  const myMessages = currentUser
    ? messages.filter((m) => m.email?.toLowerCase() === currentUser.email?.toLowerCase())
    : [];

  return (
    <Grid container spacing={4}>
      <Grid size={{ xs: 12, md: 7 }}>
        <Typography variant="h5" fontWeight="bold" mb={2}>
          Taalaq Community Feed
        </Typography>
        <Paper sx={{ p: 2.5, mb: 3, borderRadius: 3 }}>
          <form onSubmit={handlePostSubmit}>
            <TextField
              label="Share an idea, update, or question with peers..."
              multiline
              rows={2}
              fullWidth
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
            />
            <Button type="submit" variant="contained" sx={{ mt: 1.5 }} endIcon={<SendIcon />}>
              Post
            </Button>
          </form>
        </Paper>

        <Stack spacing={2}>
          {communityPosts.map((post) => (
            <Paper key={post.id} sx={{ p: 2.5, borderRadius: 3 }}>
              <Stack direction="row" spacing={1.5} alignItems="center" mb={1}>
                <Avatar sx={{ bgcolor: "#1e3a8a", width: 32, height: 32 }}>
                  {post.author?.[0] || "U"}
                </Avatar>
                <Box>
                  <Typography variant="subtitle2" fontWeight="bold">
                    {post.author}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {post.date}
                  </Typography>
                </Box>
              </Stack>
              <Typography variant="body2">{post.content}</Typography>
            </Paper>
          ))}
        </Stack>
      </Grid>

      <Grid size={{ xs: 12, md: 5 }}>
        <Typography variant="h5" fontWeight="bold" mb={2}>
          Contact Admin
        </Typography>
        <Paper sx={{ p: 3, borderRadius: 3 }}>
          <Typography variant="body2" color="text.secondary" mb={2}>
            Have feedback or a request for the platform supervisor? Send a direct message.
          </Typography>
          <form onSubmit={handleAdminMsgSubmit}>
            <TextField
              label="Write your message to Admin..."
              multiline
              rows={4}
              fullWidth
              value={adminMsg}
              onChange={(e) => setAdminMsg(e.target.value)}
            />
            <Button
              type="submit"
              variant="contained"
              color="secondary"
              fullWidth
              sx={{ mt: 2 }}
              endIcon={<SendIcon />}
            >
              Send Message
            </Button>
          </form>

          {myMessages.length > 0 && (
            <>
              <Divider sx={{ my: 2.5 }} />
              <Typography variant="subtitle2" fontWeight="bold" mb={1.5}>
                Your Sent Messages ({myMessages.length})
              </Typography>
              <Stack spacing={1.5}>
                {myMessages.map((msg) => (
                  <Box
                    key={msg.id}
                    sx={{ p: 1.5, borderRadius: 2, bgcolor: "action.hover" }}
                  >
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      mb={0.5}
                    >
                      <Chip
                        label={msg.status || "pending"}
                        size="small"
                        color={
                          msg.status === "approved"
                            ? "success"
                            : msg.status === "rejected"
                            ? "error"
                            : "warning"
                        }
                      />
                      <Typography variant="caption" color="text.secondary">
                        {msg.date}
                      </Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ mb: msg.reply ? 1 : 0 }}>
                      {msg.text}
                    </Typography>
                    {msg.reply && (
                      <Box
                        sx={{
                          p: 1,
                          borderRadius: 1.5,
                          bgcolor: "background.paper",
                          borderLeft: "3px solid",
                          borderColor: "primary.main",
                        }}
                      >
                        <Typography variant="caption" fontWeight="bold" color="primary">
                          Admin Reply:
                        </Typography>
                        <Typography variant="body2">{msg.reply}</Typography>
                      </Box>
                    )}
                  </Box>
                ))}
              </Stack>
            </>
          )}
        </Paper>
      </Grid>
    </Grid>
  );
}
import React from "react";
import { Box, Typography, Stack, Paper, Chip, LinearProgress } from "@mui/material";
import { useProjects } from "../../../Hooks/useProjects";
import { useVotes } from "../../../Hooks/useVotes";

export default function VoteResultsPage() {
  const { projects } = useProjects();
  const { getProjectVotes } = useVotes();

  const approvedProjects = projects.filter((p) => p.status === "approved");
  const sortedByVotes = [...approvedProjects].sort(
    (a, b) => getProjectVotes(b.id).length - getProjectVotes(a.id).length
  );
  const maxVotes =
    sortedByVotes.length > 0
      ? Math.max(...sortedByVotes.map((p) => getProjectVotes(p.id).length), 1)
      : 1;

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" mb={3}>
        Voting Results Leaderboard
      </Typography>
      <Stack spacing={2.5}>
        {sortedByVotes.map((p, index) => {
          const count = getProjectVotes(p.id).length;
          return (
            <Paper key={p.id} sx={{ p: 3, borderRadius: 3 }}>
              <Stack direction="row" justifyContent="space-between" mb={1}>
                <Typography variant="h6" fontWeight="bold">
                  #{index + 1} — {p.title} ({p.authorName})
                </Typography>
                <Chip label={`${count} Votes`} color="primary" />
              </Stack>
              <LinearProgress
                variant="determinate"
                value={(count / maxVotes) * 100}
                sx={{ height: 10, borderRadius: 5 }}
              />
            </Paper>
          );
        })}
      </Stack>
    </Box>
  );
}